import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // proxy: {
    //   "/api": {
    //     target: "http://localhost:6000", // Change this to your backend server URL
    //     changeOrigin: true,
    //     secure: false, // Set to true if using HTTPS
    //     rewrite: (path) => path.replace(/^\/api/, ""), // Removes '/api' prefix before forwarding
    //   },
    // },
  }

});
