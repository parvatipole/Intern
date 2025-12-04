class ClassifyAgent {
  constructor() {
    // Simple classification rules based on keywords
    this.categories = {
      document: ['invoice', 'receipt', 'contract', 'agreement', 'form', 'application', 'certificate'],
      technical: ['code', 'programming', 'algorithm', 'database', 'api', 'function', 'class'],
      educational: ['lesson', 'course', 'study', 'exam', 'assignment', 'tutorial'],
      business: ['meeting', 'agenda', 'presentation', 'report', 'strategy', 'plan'],
      personal: ['note', 'reminder', 'list', 'diary', 'journal', 'photo']
    };
  }

  async classifyContent(text) {
    if (!text || text.trim().length === 0) {
      return { category: 'unknown', confidence: 0, keywords: [] };
    }

    const lowerText = text.toLowerCase();
    let bestMatch = 'unknown';
    let maxScore = 0;
    let matchedKeywords = [];

    // Score each category based on keyword matches
    for (const [category, keywords] of Object.entries(this.categories)) {
      let score = 0;
      const categoryKeywords = [];

      for (const keyword of keywords) {
        const regex = new RegExp(`\\b${keyword}\\b`, 'gi');
        const matches = lowerText.match(regex);
        if (matches) {
          score += matches.length;
          categoryKeywords.push(keyword);
        }
      }

      if (score > maxScore) {
        maxScore = score;
        bestMatch = category;
        matchedKeywords = categoryKeywords;
      }
    }

    // Calculate confidence based on score and text length
    const confidence = Math.min(maxScore * 10 / text.split(' ').length, 1);

    return {
      category: bestMatch,
      confidence: Math.round(confidence * 100) / 100,
      keywords: matchedKeywords
    };
  }
}

module.exports = new ClassifyAgent();
