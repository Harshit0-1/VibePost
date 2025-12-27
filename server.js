import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { app as pipeline } from './src/graph/contentGraph.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const frontendPath = path.join(__dirname, 'frontend/dist');
app.use(express.static(frontendPath));

app.post('/api/generate', async (req, res) => {
  try {
    const { topic, goal, audience, tone, brandVoice } = req.body;

    if (!topic) {
      return res.status(400).json({ error: 'Topic is required' });
    }

    console.log(`[INFO] Generating content for topic: ${topic}`);

    const initialState = {
      topic,
      goal: goal || 'educate',
      audience: audience || 'general',
      tone: tone || 'professional',
      brandVoice: brandVoice || 'neutral',
      retryCount: 0
    };

    if (!pipeline || typeof pipeline.invoke !== 'function') {
      throw new Error('Pipeline is not properly initialized or missing invoke method');
    }

    const result = await pipeline.invoke(initialState);

    res.json(result);
  } catch (error) {
    console.error('[ERROR] Content generation failed:', error);
    res.status(500).json({
      error: 'Failed to generate content',
      details: error.message
    });
  }
});


app.get(/^\/.*$/, (req, res) => {
  res.sendFile(path.join(__dirname, 'frontend/dist/index.html'), (err) => {
    if (err) {
      console.error('Failed to serve index.html:', err);
      res.status(500).send('Internal Server Error');
    }
  });
});


app.listen(PORT, () => {
  console.log(`[INFO] Server running at http://localhost:${PORT}`);
});