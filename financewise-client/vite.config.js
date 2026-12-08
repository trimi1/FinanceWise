import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs';
import dotenv from 'dotenv';

// Load environment variables from `.env`
dotenv.config();

const envArgs = process.env;
const hostname = envArgs.VITE_ENV === "PRODUCTION" ? '0.0.0.0' : 'localhost';
const publicKeyPath =  envArgs.VITE_ENV === "PRODUCTION" ? 'certs/fullchain.pem' : 'certs/localhost.pem';
const privateKeyPath =  envArgs.VITE_ENV === "PRODUCTION" ? 'certs/privkey.pem' : 'certs/localhost-key.pem';

export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',
  },
  server: {
    host: hostname,
    https: {
      key: fs.readFileSync(privateKeyPath),
      cert: fs.readFileSync(publicKeyPath)
    }, 
    port: 3536
  }
})
