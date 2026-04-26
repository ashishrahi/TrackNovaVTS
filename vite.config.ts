import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('@mui') || id.includes('@emotion')) return 'vendor-mui';
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) return 'vendor-react';
            if (id.includes('recharts') || id.includes('chart') || id.includes('apexcharts')) return 'vendor-charts';
            if (id.includes('@syncfusion') || id.includes('primereact') || id.includes('rsuite')) return 'vendor-grids';
          }
        },
      },
    },
    chunkSizeWarningLimit: 1200,
  },
  server: {
    port: 3000,
    // proxy: {
    //   "/api": {
    //     target: "http://localhost:5000", 
    //     changeOrigin: true,
    //     secure: false, 
    //     rewrite: (path) => path.replace(/^\/api/, ""),
    //   },
    // }  
  }

});
