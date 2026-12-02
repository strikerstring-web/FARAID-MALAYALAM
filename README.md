
## Android release (Capacitor)

The Android project is generated from the existing Vite build in GitHub Actions; Android Studio is not required on the developer's computer.

1. Add a public GitHub Actions repository variable named `VITE_API_BASE_URL` containing the public HTTPS origin that serves this project's Vercel `/api/gemini-calculation` function. Do not use a Vercel deployment protected by SSO for a public store app.
2. In Vercel Project Settings → Environment Variables, configure these **server-only** Production variables:
   - `GEMINI_API_KEY`
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
   - `APP_ALLOWED_ORIGINS` (comma-separated exact web and Capacitor origins, including `https://localhost` and `capacitor://localhost` where applicable)
3. Create a persistent Android release keystore and add these GitHub Actions repository secrets:
   - `ANDROID_KEYSTORE_BASE64` (base64-encoded keystore file)
   - `ANDROID_KEYSTORE_PASSWORD`
   - `ANDROID_KEY_ALIAS`
   - `ANDROID_KEY_PASSWORD`
   Keep a secure offline backup of the keystore and passwords. The same signing key is required for future updates.
4. Run the **Android build (APK + AAB)** workflow from Actions. Without signing secrets, the workflow still produces a debug APK and an unsigned AAB for technical testing only. With all signing secrets configured, it also produces a signed release APK and AAB suitable for store review.
5. Download the artifacts from the successful workflow run and test the APK on a physical Android device before submitting the signed AAB/APK to an app store.

The native application package identifier is currently `com.strikerstring.faraidcalculator`. Confirm this identifier before the first public release; changing it later creates a different Android app.

### Gemini API security

The browser and Android app call the Vercel `/api/gemini-calculation` endpoint. The Gemini key is read only by the server from `GEMINI_API_KEY`; it is never injected into Vite or shipped in the app. The endpoint validates input, restricts allowed origins, and applies an Upstash Redis sliding-window limit (8 requests per client IP per 10 minutes). The Gemini feature remains unavailable until the Vercel server-only variables above are configured.

Never name a server secret with the `VITE_` prefix. If a Gemini key was previously configured in Vercel while the old Vite `define` setting was active, rotate that key in Google AI Studio and replace the Vercel server-side value.

For production, ensure the Vercel app/API has a public HTTPS domain and is not protected by deployment SSO. A public mobile app cannot complete an interactive Vercel login to call its API.
