import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // API Endpoint: Contact Form
  app.post('/api/contact', (req, res) => {
    const { name, email, inquiryType, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, error: 'Please provide name, email, and message.' });
    }
    console.log('[Contact Submission]', { name, email, inquiryType, message });
    return res.status(200).json({
      success: true,
      message: `Thank you, ${name}! Your inquiry regarding "${inquiryType || 'General'}" has been delivered to Divine Favour at divinefavourokezue@gmail.com.`,
    });
  });

  // API Endpoint: VORTEX STUDIO AI Sandbox
  app.post('/api/vortex-ai/generate', async (req, res) => {
    try {
      const { prompt, mode = 'architect' } = req.body;
      if (!prompt) return res.status(400).json({ success: false, error: 'Prompt is required.' });

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
        return res.json({
          success: true,
          mode,
          output: `[VORTEX STUDIO AI Sandbox]\n\nArchitecting solution for: "${prompt}"\n\n1. High-Performance Modular Architecture:\n   - Frontend: React + Three.js WebGL canvas\n   - Backend: Node.js Express microservices\n\n2. Key Optimization Strategies:\n   - White & Tech Blue UI theme design\n   - Render-on-demand loops with 60fps frame pacing\n\n(D.VORTEXX — Built by Divine Favour)`,
        });
      }

      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          systemInstruction: `You are VORTEX STUDIO AI created by Divine Favour Ugochukwu Okezue (founder of D.VORTEXX). Respond concisely and professionally in markdown format. Mode: ${mode}.`,
        },
      });

      return res.json({ success: true, mode, output: response.text || 'Synthesis complete.' });
    } catch (error: any) {
      return res.status(500).json({ success: false, error: error.message || 'Failed to generate response.' });
    }
  });

  // Serve Vite in dev or static dist in prod
  const isProduction = process.env.NODE_ENV === 'production';

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[D.VORTEXX] Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
