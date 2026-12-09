import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [react()],
  optimizeDeps: {
    // The Rhino viewer is loaded on demand, so prepare its dependencies at startup.
    include: [
      'three',
      'three/addons/loaders/3DMLoader.js',
      'three/addons/controls/TrackballControls.js',
      'three/addons/environments/RoomEnvironment.js',
    ],
  },
})
