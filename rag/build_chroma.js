const fs = require('fs');
const path = require('path');

// Simple script to build Chroma vectorstore from text files
// In a production environment, this would use actual ChromaDB and embeddings

class ChromaBuilder {
  constructor(dataDir = './data', outputDir = './chroma_db') {
    this.dataDir = path.resolve(dataDir);
    this.outputDir = path.resolve(outputDir);
  }

  async build() {
    console.log('Building Chroma vectorstore...');

    // Ensure output directory exists
    if (!fs.existsSync(this.outputDir)) {
      fs.mkdirSync(this.outputDir, { recursive: true });
    }

    // Read all text files from data directory
    const files = fs.readdirSync(this.dataDir).filter(f => f.endsWith('.txt'));

    const documents = [];
    const metadata = [];

    for (const file of files) {
      const filePath = path.join(this.dataDir, file);
      const content = fs.readFileSync(filePath, 'utf-8');

      documents.push(content);
      metadata.push({
        source: file,
        filename: file,
        type: 'knowledge_base'
      });

      console.log(`Processed: ${file}`);
    }

    // Generate simple embeddings (placeholder)
    const embeddings = await this.generateEmbeddings(documents);

    // Save to JSON file (simulating ChromaDB)
    const chromaData = {
      collection_name: 'visiomind_docs',
      documents,
      embeddings,
      metadata,
      created_at: new Date().toISOString()
    };

    const outputPath = path.join(this.outputDir, 'collection.json');
    fs.writeFileSync(outputPath, JSON.stringify(chromaData, null, 2));

    console.log(`Chroma vectorstore built successfully!`);
    console.log(`Saved to: ${outputPath}`);
    console.log(`Processed ${documents.length} documents`);
  }

  async generateEmbeddings(texts) {
    // Placeholder embedding generation using all-MiniLM-L6-v2 dimensions
    // In production, use actual sentence-transformers or similar
    const embeddings = [];

    for (let i = 0; i < texts.length; i++) {
      const text = texts[i];
      const hash = this.simpleHash(text);
      const embedding = Array.from({ length: 384 }, (_, j) =>
        Math.sin(hash + j * 0.1) * Math.cos(i + j * 0.05) * 0.1
      );
      embeddings.push(embedding);
    }

    return embeddings;
  }

  simpleHash(text) {
    let hash = 0;
    for (let i = 0; i < text.length; i++) {
      const char = text.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash; // Convert to 32-bit integer
    }
    return hash;
  }
}

// Sample knowledge files
const sampleData = [
  {
    filename: 'ai_concepts.txt',
    content: `Artificial Intelligence Concepts

Machine Learning: A subset of AI that enables systems to learn and improve from experience without being explicitly programmed.

Deep Learning: A subset of machine learning that uses neural networks with multiple layers to process data.

Natural Language Processing: The ability of computers to understand, interpret, and generate human language.

Computer Vision: Technology that enables computers to interpret and understand visual information from the world.

Key AI Applications:
- Image recognition and classification
- Speech recognition and synthesis
- Text analysis and generation
- Recommendation systems
- Autonomous vehicles`
  },
  {
    filename: 'image_processing.txt',
    content: `Image Processing Techniques

OCR (Optical Character Recognition): Technology that converts images of text into machine-readable text.

Image Classification: Assigning labels to images based on their content.

Object Detection: Identifying and locating objects within images.

Image Segmentation: Dividing an image into meaningful parts or regions.

Feature Extraction: Identifying distinctive features in images for analysis.

Common Use Cases:
- Document digitization
- Medical image analysis
- Quality control in manufacturing
- Facial recognition
- Autonomous navigation`
  },
  {
    filename: 'rag_systems.txt',
    content: `Retrieval-Augmented Generation (RAG)

RAG combines retrieval-based methods with generative models to provide more accurate and contextually relevant responses.

How RAG Works:
1. Query processing and understanding
2. Document retrieval from knowledge base
3. Context integration with generative model
4. Response generation with retrieved information

Benefits:
- Improved accuracy with factual information
- Reduced hallucinations in responses
- Ability to handle domain-specific knowledge
- Better explainability of answers

Vector Databases: Specialized databases for storing and searching vector embeddings efficiently.

Popular Vector Databases:
- ChromaDB
- Pinecone
- Weaviate
- FAISS`
  }
];

// Create sample data files
function createSampleData() {
  const dataDir = path.join(__dirname, 'data');

  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  for (const item of sampleData) {
    const filePath = path.join(dataDir, item.filename);
    fs.writeFileSync(filePath, item.content);
    console.log(`Created sample file: ${item.filename}`);
  }
}

// Run the build process
async function main() {
  try {
    console.log('Creating sample knowledge base...');
    createSampleData();

    console.log('Building Chroma vectorstore...');
    const builder = new ChromaBuilder();
    await builder.build();

    console.log('Build completed successfully!');
  } catch (error) {
    console.error('Build failed:', error);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = ChromaBuilder;
