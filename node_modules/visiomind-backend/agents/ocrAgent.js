const { createWorker } = require('tesseract.js');

class OCRAgent {
  constructor() {
    this.worker = null;
  }

  async initialize() {
    if (!this.worker) {
      this.worker = await createWorker();
      await this.worker.loadLanguage('eng');
      await this.worker.initialize('eng');
    }
  }

  async processImage(imagePath) {
    try {
      await this.initialize();

      const { data: { text } } = await this.worker.recognize(imagePath);

      // Clean up the text
      const cleanedText = text
        .replace(/\n+/g, ' ')  // Replace multiple newlines with single space
        .replace(/\s+/g, ' ')  // Replace multiple spaces with single space
        .trim();

      return cleanedText || 'No text detected in image';

    } catch (error) {
      console.error('OCR processing error:', error);

      // Fallback: return a placeholder message
      return 'OCR processing failed. Using fallback mode.';
    }
  }

  async cleanup() {
    if (this.worker) {
      await this.worker.terminate();
      this.worker = null;
    }
  }
}

module.exports = new OCRAgent();
