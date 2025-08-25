import 'reflect-metadata';
import express from 'express';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import { analyzeResume } from './llm';
import { saveAnalysis, AppDataSource } from './db';

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(express.json());

app.post('/upload', upload.single('resume'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'No file uploaded' });
  try {
    const dataBuffer = req.file.buffer;
    if (!dataBuffer) throw new Error('File buffer is missing');
    const pdfData = await pdfParse(dataBuffer);
    const analysis = await analyzeResume(pdfData.text);
    // Extract the main text from the Gemini SDK response
    const mainText = analysis?.candidates?.[0]?.content?.parts?.[0]?.text || null;
    await saveAnalysis(analysis);
    // Clean up uploaded file if it exists on disk (for disk storage)
    if (req.file.path) {
      const fs = require('fs');
      fs.unlink(req.file.path, (err: any) => {
        if (err) console.error('Failed to delete uploaded file:', err);
      });
    }
    res.json({ analysis: mainText });
  } catch (err) {
    console.error('Resume upload error:', err);
    res.status(500).json({ error: 'Failed to process resume', details: err instanceof Error ? err.message : err });
  }
});

app.get('/', (_req, res) => {
  res.send('AI Resume Analyzer API');
});

const PORT = process.env.PORT || 3000;

AppDataSource.initialize()
  .then(() => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Failed to initialize database', err);
    process.exit(1);
  });
