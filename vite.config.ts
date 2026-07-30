import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // .loca.lt permite o túnel público temporário (localtunnel) usado para
  // compartilhar previews do site. Remova se não for mais necessário.
  preview: {
    allowedHosts: [".loca.lt", ".trycloudflare.com"],
  },
})
