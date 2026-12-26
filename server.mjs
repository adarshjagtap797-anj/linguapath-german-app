
import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174']
}));

app.use(express.json({ limit: '20kb' }));

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post('/api/chat', async (req, res) => {
  try {
    const message = req.body.message;

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Please enter a message.' });
    }

    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    const response = await ai.models.generateContentStream({
      model: 'gemini-3.5-flash-lite',
      contents: message,
      config: {
        maxOutputTokens: 300,
        systemInstruction: `You are LinguaPath German Academy's friendly German tutor.
Teach German from A1 to B2.
Understand Marathi, English and German.
Explain grammar in simple Marathi.
Correct German sentences and explain mistakes.
Give German examples, Marathi meanings and pronunciation.
Keep answers clear, short and student-friendly.`
      }
    });

    for await (const chunk of response) {
      if (chunk.text) {
        res.write(chunk.text);
      }
    }

    res.end();

  } catch (error) {
    console.error('Gemini error:', error.message);

    if (!res.headersSent) {
      res.status(500).json({
        error: 'AI response failed. Please try again.'
      });
    } else {
      res.end('\nAI response failed. Please try again.');
    }
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`German AI server running at http://localhost:${PORT}`);
});
