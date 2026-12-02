import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.strikerstring.faraidcalculator',
  appName: 'Faraid Calculator',
  webDir: 'dist',
  server: {
    androidScheme: 'https',
  },
};

export default config;
