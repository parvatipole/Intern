const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const ocrAgent = require('./agents/ocrAgent');
const classifyAgent = require('./agents/classifyAgent');
const ragAgent = require('./agents/ragAgent');
const llmAgent = require('./agents/llmAgent');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});
const upload = multer({ storage });

// Ensure uploads directory exists
const fs = require('fs');
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Routes
app.post('/api/analyze', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file provided' });
    }

    const imagePath = req.file.path;
    const userQuery = req.body.query || '';

    // Step 1: OCR processing
    const ocrResult = await ocrAgent.processImage(imagePath);

    // Step 2: Classification
    const classification = await classifyAgent.classifyContent(ocrResult);

    // Step 3: RAG retrieval (if query provided)
    let ragContext = '';
    if (userQuery) {
      ragContext = await ragAgent.retrieveContext(userQuery);
    }

    // Step 4: LLM analysis
    const analysis = await llmAgent.analyzeContent({
      ocrText: ocrResult,
      classification,
      ragContext,
      userQuery
    });

    // Clean up uploaded file
    fs.unlinkSync(imagePath);

    res.json({
      ocr: ocrResult,
      classification,
      analysis,
      ragContext: ragContext ? ragContext : null
    });

  } catch (error) {
    console.error('Analysis error:', error);
    res.status(500).json({ error: 'Analysis failed', details: error.message });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'VisioMind backend is running' });
});

app.listen(PORT, () => {
  console.log(`VisioMind backend server running on port ${PORT}`);
});
