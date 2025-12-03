# VisioMind

AI-powered image analysis and intelligent chat application. Upload images, extract text with OCR, classify content, and engage in contextual conversations powered by RAG (Retrieval-Augmented Generation).

## Features

- **Image Upload & Analysis**: Support for various image formats with drag-and-drop interface
- **OCR Processing**: Extract text from images using Tesseract OCR
- **Content Classification**: Automatic categorization with confidence scores
- **RAG System**: Context-aware responses using Chroma vector database
- **Interactive Chat**: Ask questions about analyzed content
- **Modern UI**: Built with React and Tailwind CSS

## Project Structure

```
visiomind/
├── backend/                 # Node.js Express server
│   ├── agents/             # AI agent modules
│   │   ├── ocrAgent.js     # OCR processing
│   │   ├── classifyAgent.js # Content classification
│   │   ├── ragAgent.js     # RAG retrieval
│   │   └── llmAgent.js     # LLM analysis
│   ├── package.json
│   └── server.js
├── frontend/               # React Vite application
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   └── App.jsx
│   └── package.json
├── rag/                   # RAG system
│   ├── data/              # Knowledge base files
│   └── build_chroma.js    # Vector database builder
├── env.example            # Environment variables template
└── README.md
```

## Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone and setup:**
   ```bash
   git clone <repository-url>
   cd visiomind
   ```

2. **Setup backend:**
   ```bash
   cd backend
   npm install
   cp ../env.example .env
   # Edit .env with your API keys
   ```

3. **Setup RAG system:**
   ```bash
   cd ../rag
   node build_chroma.js
   ```

4. **Setup frontend:**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start backend:**
   ```bash
   cd backend
   npm run dev
   ```

2. **Start frontend (in new terminal):**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Open browser:**
   Navigate to `http://localhost:5173`

## Configuration

### Environment Variables

Copy `env.example` to `.env` in the backend directory and configure:

```env
# Required: At least one LLM API key
OPENAI_API_KEY=your_openai_api_key_here
GEMINI_API_KEY=your_gemini_api_key_here

# Optional: Customize settings
PORT=3001
LLM_MODEL=gpt-3.5-turbo
CHROMA_DIR=./chroma_db
```

### API Keys

- **OpenAI**: Get from [OpenAI Platform](https://platform.openai.com/api-keys)
- **Gemini**: Get from [Google AI Studio](https://makersuite.google.com/app/apikey)

## API Endpoints

### POST `/api/analyze`
Analyze an uploaded image.

**Request:**
- `Content-Type: multipart/form-data`
- `image`: Image file (JPG, PNG, GIF)
- `query` (optional): Question about the image

**Response:**
```json
{
  "ocr": "Extracted text from image",
  "classification": {
    "category": "document",
    "confidence": 0.85,
    "keywords": ["invoice", "receipt"]
  },
  "analysis": {
    "summary": "AI-generated analysis...",
    "keyInsights": ["Insight 1", "Insight 2"],
    "recommendations": ["Recommendation 1"]
  },
  "ragContext": "Retrieved context from knowledge base"
}
```

### GET `/api/health`
Health check endpoint.

## Development

### Adding Knowledge Base Content

Add `.txt` files to `rag/data/` and rebuild the vector database:

```bash
cd rag
node build_chroma.js
```

### Extending Agents

Each agent in `backend/agents/` can be extended:

- **ocrAgent.js**: Replace Tesseract with cloud OCR services
- **classifyAgent.js**: Add ML model for better classification
- **ragAgent.js**: Integrate with production vector databases
- **llmAgent.js**: Add actual API calls to LLM providers

## Deployment

### Backend Deployment

```bash
cd backend
npm run build  # if needed
npm start
```

### Frontend Deployment

```bash
cd frontend
npm run build
# Deploy dist/ folder to your web server
```

### Docker (Optional)

```dockerfile
# Example Dockerfile for backend
FROM node:18-alpine
WORKDIR /app
COPY backend/package*.json ./
RUN npm ci --only=production
COPY backend/ .
EXPOSE 3001
CMD ["npm", "start"]
```

## Technologies Used

- **Frontend**: React 18, Vite, Tailwind CSS
- **Backend**: Node.js, Express.js
- **AI/ML**:
  - OCR: Tesseract.js
  - Embeddings: Hugging Face Transformers (placeholder)
  - Vector DB: Chroma (placeholder implementation)
  - LLM: OpenAI GPT / Google Gemini (configurable)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - see LICENSE file for details.
