import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
// Add other framework plugins if needed, e.g., 
import react from '@vitejs/plugin-react';
import path from "path"

export default defineConfig({
  plugins: [
    tailwindcss(),
    react(), // Include other plugins here
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
