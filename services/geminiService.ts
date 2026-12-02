import type { Heir } from '../types';

export interface GeminiCalculationResult {
  shares: Array<{
    label: string;
    fraction: string;
    percentage: string;
  }>;
  complex: boolean;
  warnings: string[];
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const endpoint = `${apiBaseUrl}/api/gemini-calculation`;

/**
 * Calls the same-origin/server-side Gemini endpoint.
 * No Gemini credential is included in the browser or Android bundle.
 */
export const getGeminiCalculation = async (
  heirs: Heir[],
  deceasedGender: 'Male' | 'Female'
): Promise<GeminiCalculationResult> => {
  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ heirs, deceasedGender }),
  });

  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(
      typeof payload.error === 'string'
        ? payload.error
        : `Gemini service request failed (HTTP ${response.status}).`
    );
  }

  return payload as GeminiCalculationResult;
};

export const testConnection = async (): Promise<boolean> => {
  try {
    const response = await fetch(endpoint, { method: 'GET' });
    return response.ok;
  } catch {
    return false;
  }
};
