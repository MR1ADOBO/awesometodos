import { defineConfig } from 'vite'; // <--- THIS IS THE MISSING LINE
import react from '@vitejs/plugin-react-swc'; // or @vitejs/plugin-react

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
});