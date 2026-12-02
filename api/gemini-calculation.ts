import { GoogleGenAI, Type } from '@google/genai';
import { Ratelimit } from '@upstash/ratelimit';
import { Redis } from '@upstash/redis';
import { HEIR_METADATA, type Heir } from '../types';

type RequestLike = {
  method?: string;
  body?: unknown;
  headers: Record<string, string | string[] | undefined>;
  socket?: { remoteAddress?: string };
};

type ResponseLike = {
  status: (code: number) => ResponseLike;
  setHeader: (name: string, value: string) => void;
  json: (body: unknown) => void;
  end: () => void;
};

type GeminiCalculationResult = {
  shares: Array<{ label: string; fraction: string; percentage: string }>;
  complex: boolean;
  warnings: string[];
};

const allowedOrigins = () =>
  (process.env.APP_ALLOWED_ORIGINS ||
    'capacitor://localhost,https://localhost,http://localhost,http://localhost:3000,https://faraidcalculator.vercel.app')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean);

const sendError = (res: ResponseLike, status: number, error: string) =>
  res.status(status).json({ error });

export default async function handler(req: RequestLike, res: ResponseLike) {
  const originHeader = req.headers.origin;
  const origin = Array.isArray(originHeader) ? originHeader[0] : originHeader;
  const origins = allowedOrigins();

  res.setHeader('Vary', 'Origin');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (origin && !origins.includes(origin)) {
    return sendError(res, 403, 'This app origin is not allowed.');
  }
  if (origin) res.setHeader('Access-Control-Allow-Origin', origin);

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method === 'GET') {
    const ready = Boolean(
      process.env.GEMINI_API_KEY &&
      process.env.UPSTASH_REDIS_REST_URL &&
      process.env.UPSTASH_REDIS_REST_TOKEN
    );
    if (!ready) return sendError(res, 503, 'Gemini service is not configured yet.');
    res.status(200).json({ ok: true });
    return;
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST, OPTIONS');
    return sendError(res, 405, 'Method not allowed.');
  }

  const apiKey = process.env.GEMINI_API_KEY;
  const redisUrl = process.env.UPSTASH_REDIS_REST_URL;
  const redisToken = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!apiKey || !redisUrl || !redisToken) {
    return sendError(res, 503, 'Gemini service is not configured yet.');
  }

  try {
    const body =
      typeof req.body === 'string'
        ? JSON.parse(req.body)
        : req.body as { heirs?: unknown; deceasedGender?: unknown } | undefined;

    if (!body || JSON.stringify(body).length > 10_000) {
      return sendError(res, 413, 'Request is empty or too large.');
    }

    const { heirs, deceasedGender } = body as {
      heirs?: unknown;
      deceasedGender?: unknown;
    };

    if (
      deceasedGender !== 'Male' &&
      deceasedGender !== 'Female'
    ) {
      return sendError(res, 400, 'A valid deceased gender is required.');
    }

    if (!Array.isArray(heirs) || heirs.length < 1 || heirs.length > 29) {
      return sendError(res, 400, 'Provide between 1 and 29 heir categories.');
    }

    const validHeirs = heirs.every((heir) => {
      if (!heir || typeof heir !== 'object') return false;
      const candidate = heir as { type?: unknown; count?: unknown };
      if (typeof candidate.type !== 'string' || !(candidate.type in HEIR_METADATA)) return false;
      if (!Number.isInteger(candidate.count) || (candidate.count as number) < 1) return false;
      const maximum = HEIR_METADATA[candidate.type].max ?? 100;
      return (candidate.count as number) <= maximum;
    });

    if (!validHeirs) {
      return sendError(res, 400, 'One or more heir entries are invalid.');
    }

    const forwardedFor = req.headers['x-forwarded-for'];
    const forwardedIp = Array.isArray(forwardedFor)
      ? forwardedFor[0]
      : forwardedFor?.split(',')[0]?.trim();
    const clientIp = forwardedIp || req.socket?.remoteAddress || 'unknown';

    const redis = new Redis({ url: redisUrl, token: redisToken });
    const limiter = new Ratelimit({
      redis,
      limiter: Ratelimit.slidingWindow(8, '10 m'),
      prefix: 'faraid:gemini',
    });
    const rate = await limiter.limit(clientIp);
    if (!rate.success) {
      res.setHeader('Retry-After', String(Math.max(1, Math.ceil((rate.reset - Date.now()) / 1000))));
      return sendError(res, 429, 'Too many AI requests. Please try again later.');
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `Calculate Islamic inheritance (Faraid) shares for a deceased ${deceasedGender}.
Heirs and counts: ${(heirs as Heir[]).map((heir) => `${heir.count} ${heir.type}`).join(', ')}.
Apply the Shafi'i school of jurisprudence. Identify fixed shares (Zawil Furud), residuaries (Asaba), and any relevant conditions. Return labels in Malayalam.
This is an educational aid; include warnings where facts or jurisprudential details need review.
Return only JSON matching the supplied response schema.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-pro-preview',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            shares: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  label: { type: Type.STRING },
                  fraction: { type: Type.STRING },
                  percentage: { type: Type.STRING },
                },
                required: ['label', 'fraction', 'percentage'],
              },
            },
            complex: { type: Type.BOOLEAN },
            warnings: { type: Type.ARRAY, items: { type: Type.STRING } },
          },
          required: ['shares', 'complex', 'warnings'],
        },
      },
    });

    if (!response.text) return sendError(res, 502, 'Gemini returned an empty response.');
    const result = JSON.parse(response.text.trim()) as GeminiCalculationResult;
    const validResult =
      result &&
      Array.isArray(result.shares) &&
      result.shares.length <= 29 &&
      typeof result.complex === 'boolean' &&
      Array.isArray(result.warnings) &&
      result.shares.every(
        (share) =>
          share &&
          typeof share.label === 'string' &&
          typeof share.fraction === 'string' &&
          typeof share.percentage === 'string'
      ) &&
      result.warnings.every((warning) => typeof warning === 'string');

    if (!validResult) return sendError(res, 502, 'Gemini returned an invalid result.');
    res.status(200).json(result);
  } catch {
    // Do not return provider errors, request headers, or credentials to the client.
    return sendError(res, 500, 'Gemini calculation failed. Please try again later.');
  }
}
