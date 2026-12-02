import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.yoav.openingdojo',
  appName: "Perezy's Gambit",
  webDir: 'dist',
  plugins: {
    // Send fetch() through Android's HTTP stack so chess.com requests aren't subject to browser CORS rules.
    CapacitorHttp: { enabled: true },
    // Daily review reminder: a white pawn in the status bar (res/drawable/ic_stat_dojo.xml), tinted pink.
    // Over-the-air web updates; our own code (src/logic/otaUpdate.ts) decides when to download and switch.
    CapacitorUpdater: { autoUpdate: false, appReadyTimeout: 10000, resetWhenUpdate: true },
    LocalNotifications: { smallIcon: 'ic_stat_dojo', iconColor: '#ec4899' },
  },
};

export default config;
