import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
export default defineConfig(({ mode }) => ({
  // GitHub Pages serves this project from /MedBridgeapp/; keep local Vite at /
  base: mode === 'github' ? '/MedBridgeapp/' : '/',
  plugins: [react()],
}));

