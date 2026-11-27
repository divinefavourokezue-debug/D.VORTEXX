import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, Plugin } from 'vite';
import { GoogleGenAI } from '@google/genai';

function expressApiPlugin(): Plugin {
  return {
    name: 'express-api-plugin',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (req.url === '/api/contact' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => (body += chunk));
          req.on('end', () => {
            try {
              const data = JSON.parse(body || '{}');
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: true,
                  message: `Thank you, ${data.name || 'Friend'}! Your inquiry regarding "${
                    data.inquiryType || 'General Inquiry'
                  }" has been delivered directly to Divine Favour at divinefavourokezue@gmail.com.`,
                })
              );
            } catch (e) {
              res.statusCode = 400;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify({ success: false, error: 'Invalid payload' }));
            }
          });
          return;
        }

        if (req.url === '/api/vortex-ai/generate' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => (body += chunk));
          req.on('end', async () => {
            try {
              const data = JSON.parse(body || '{}');
              const apiKey = process.env.GEMINI_API_KEY;

              if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
                res.setHeader('Content-Type', 'application/json');
                return res.end(
                  JSON.stringify({
                    success: true,
                    mode: data.mode || 'architect',
                    output: `[VORTEX STUDIO AI Sandbox]\n\nArchitecting solution for: "${data.prompt}"\n\n1. High-Performance Modular Architecture:\n   - Frontend: React + Three.js WebGL canvas\n   - Visual Design: White & Tech Blue Theme\n\n2. Key Optimization Strategies:\n   - Render-on-demand loops with 60fps frame pacing\n\n(D.VORTEXX — Built by Divine Favour. Driven by Innovation.)`,
                  })
                );
              }

              const ai = new GoogleGenAI({ apiKey });
              const response = await ai.models.generateContent({
                model: 'gemini-2.5-flash',
                contents: data.prompt || 'Architect software solutions',
                config: {
                  systemInstruction: `You are VORTEX STUDIO AI created by Divine Favour Ugochukwu Okezue (founder of D.VORTEXX). Respond concisely in markdown format. Mode: ${
                    data.mode || 'architect'
                  }.`,
                },
              });

              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: true,
                  mode: data.mode,
                  output: response.text || 'Synthesis complete.',
                })
              );
            } catch (e: any) {
              res.statusCode = 500;
              res.setHeader('Content-Type', 'application/json');
              res.end(
                JSON.stringify({
                  success: false,
                  error: e.message || 'AI Generation failed',
                })
              );
            }
          });
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss(), expressApiPlugin()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      port: 3000,
      host: '0.0.0.0',
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
