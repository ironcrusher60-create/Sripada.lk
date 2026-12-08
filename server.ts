import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = 3000;

const SINHALA_WELCOME_SCRIPT = `ශ්‍රී ලංකාවේ අසිරිමත් කඳු මුදුනක…
සොබාදහමේ නිහඬ සුන්දරත්වය මැද…
අසීමිත භක්තියෙන් සහ ගෞරවයෙන් පිරුණු
පූජනීය වන්දනා ගමනක්…

ඔබ සාදරයෙන් පිළිගනිමු…
ශ්‍රී පාදස්ථානයට.`;

const ENGLISH_WELCOME_SCRIPT = `High atop Sri Lanka's sacred mountain peak…
Amidst the silent majesty of nature…
A timeless pilgrimage filled with boundless devotion and reverence…

Welcome…
To the sacred summit of Sri Pada.`;

// Dedicated v1beta client for Gemini 3.8 TTS
const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// In-memory cache so repeat listens do not re-hit quota
const narrationCache = new Map<string, string>();

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'sri-pada-journey' });
  });

  app.post('/api/welcome-narration', async (req, res) => {
    const lang = req.body?.lang === 'en' ? 'en' : 'si';

    if (narrationCache.has(lang)) {
      return res.json({
        audioBase64: narrationCache.get(lang),
        mimeType: 'audio/wav',
        cached: true,
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(503).json({
        error: 'GEMINI_API_KEY is not configured on the server.',
      });
    }

    const scriptText =
      lang === 'si' ? SINHALA_WELCOME_SCRIPT : ENGLISH_WELCOME_SCRIPT;
    const styleInstruction =
      lang === 'si'
        ? 'Calm, peaceful, respectful, warm, natural Sri Lankan Sinhala documentary narrator speaking reverently at a measured pace for a sacred pilgrimage.'
        : 'Calm, peaceful, respectful, warm documentary narrator speaking reverently at a measured pace for a sacred mountain pilgrimage.';

    try {
      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-lite-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: scriptText,
                speechMetadata: {
                  style: styleInstruction,
                },
              },
            ],
          },
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: {
                voiceName: lang === 'si' ? 'Charon' : 'Charon',
              },
            },
          },
        },
      });

      const base64Audio =
        response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;

      if (!base64Audio) {
        return res.status(502).json({
          error: 'No audio data returned by narration service.',
        });
      }

      narrationCache.set(lang, base64Audio);
      return res.json({
        audioBase64: base64Audio,
        mimeType: 'audio/wav',
        cached: false,
      });
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Failed to generate narration.';
      return res.status(500).json({ error: message });
    }
  });

  app.post('/api/contact', (req, res) => {
    const { name, email, topic, message } = req.body ?? {};
    if (
      typeof name !== 'string' ||
      name.trim().length < 2 ||
      typeof email !== 'string' ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof message !== 'string' ||
      message.trim().length < 10
    ) {
      return res.status(400).json({
        error: 'Please provide a valid name, email address, and message.',
      });
    }

    return res.json({
      ok: true,
      referenceId: `SPJ-${Date.now().toString(36).toUpperCase()}`,
      topic: typeof topic === 'string' ? topic : 'General Inquiry',
      receivedAt: new Date().toISOString(),
    });
  });

  app.get('/sitemap.xml', (req, res) => {
    const baseUrl =
      process.env.APP_URL && process.env.APP_URL !== 'MY_APP_URL'
        ? process.env.APP_URL
        : `${req.protocol}://${req.get('host')}`;
    const sections = [
      '',
      '#about',
      '#routes',
      '#guide',
      '#gallery',
      '#videos',
      '#map',
      '#contact',
    ];
    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sections
  .map(
    (hash) => `  <url>
    <loc>${baseUrl}/${hash}</loc>
    <changefreq>monthly</changefreq>
  </url>`
  )
  .join('\n')}
</urlset>`;
    res.type('application/xml').send(xml);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Sri Pada Journey server running on http://localhost:${PORT}`);
  });
}

startServer();
