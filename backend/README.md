# VisioMind Backend

Node.js Express server handling AI-powered image analysis with OCR, classification, RAG, and LLM integration.

## Features

- **OCR Processing**: Text extraction using Tesseract.js
- **Content Classification**: Rule-based categorization
- **RAG System**: Context retrieval from knowledge base
- **LLM Integration**: AI analysis with configurable providers
- **File Upload**: Secure image handling with multer

## Installation

```bash
npm install
```

## Configuration

Create a `.env` file based on `../env.example`:

```env
PORT=3001
OPENAI_API_KEY=your_key_here
GEMINI_API_KEY=your_key_here
LLM_MODEL=gpt-3.5-turbo
CHROMA_DIR=./chroma_db
```

## Running

```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### POST `/api/analyze`
- **Input**: Multipart form data with `image` file and optional `query`
- **Output**: JSON with OCR, classification, analysis, and RAG context

### GET `/api/health`
- **Output**: Server health status

## Agent Architecture

### OCRAgent
- Processes images to extract text
- Uses Tesseract.js OCR engine
- Returns cleaned text or fallback message

### ClassifyAgent
- Categorizes content based on keywords
- Returns category, confidence, and matched keywords

### RAGAgent
- Retrieves relevant context from knowledge base
- Uses Chroma vectorstore (currently simulated)
- Supports semantic search with embeddings

### LLMAgent
- Generates AI analysis using configured LLM
- Supports OpenAI and Gemini APIs
- Provides structured responses with insights and recommendations

## Extending

Replace placeholder implementations with production services:

- Use cloud OCR APIs (Google Vision, AWS Textract)
- Implement ML classification models
- Connect to production vector databases
- Add actual LLM API integrations
