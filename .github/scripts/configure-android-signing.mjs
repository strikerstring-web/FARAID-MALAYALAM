import { readFileSync, writeFileSync } from 'node:fs';

const gradlePath = 'android/app/build.gradle';
let gradle = readFileSync(gradlePath, 'utf8');

if (!gradle.includes('signingConfigs {')) {
  gradle = gradle.replace(
    /android\s*\{/,
    `android {
    signingConfigs {
        release {
            storeFile file(System.getenv('ANDROID_KEYSTORE_PATH'))
            storePassword System.getenv('ANDROID_KEYSTORE_PASSWORD')
            keyAlias System.getenv('ANDROID_KEY_ALIAS')
            keyPassword System.getenv('ANDROID_KEY_PASSWORD')
        }
    }
`
  );
}

if (!/buildTypes\s*\{\s*release\s*\{[\s\S]*?signingConfig\s+signingConfigs\.release/.test(gradle)) {
  gradle = gradle.replace(
    /buildTypes\s*\{\s*release\s*\{/,
    (match) => `${match}\n            signingConfig signingConfigs.release`
  );
}

if (!gradle.includes('signingConfig signingConfigs.release')) {
  throw new Error('Could not safely configure Android release signing.');
}

writeFileSync(gradlePath, gradle);
console.log('Android release signing configured from environment variables.');
