import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { readFileSync } from 'node:fs';

const pkg = JSON.parse(readFileSync(new URL('./package.json', import.meta.url), 'utf8'));

export default defineConfig({
  plugins: [react()],
  // The running bundle knows its own version, and where to look for newer ones (see src/logic/otaUpdate.ts).
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
    __OTA_REPO__: JSON.stringify(pkg.ota?.repo ?? ''),
  },
  test: { environment: 'node' },
} as any);
