import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Saca la caché de Vite de la carpeta del proyecto para que OneDrive no la bloquee
  cacheDir: 'C:/Windows/Temp/vite-cache-fittrack',
})