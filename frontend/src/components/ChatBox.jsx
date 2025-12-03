import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const ChatBox = ({ results }) => {
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Initialize with analysis summary
  useEffect(() => {
    if (results?.analysis?.summary) {
      setMessages([
        {
          id: 1,
          type: 'system',
          content: `Analysis complete! ${results.analysis.summary}`,
          timestamp: new Date()
        }
      ]);
    }
  }, [results]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!inputMessage.trim() || isLoading) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsLoading(true);

    try {
      // In a real implementation, you'd send the message to your backend
      // For now, we'll simulate a response
      const response = await simulateChatResponse(inputMessage, results);

      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: response,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: 'Sorry, I encountered an error while processing your message.',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const simulateChatResponse = async (message, results) => {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const lowerMessage = message.toLowerCase();

    // Simple rule-based responses based on the analysis results
    if (lowerMessage.includes('summary') || lowerMessage.includes('summarize')) {
      return results?.analysis?.summary || 'I don\'t have a summary available.';
    }

    if (lowerMessage.includes('text') || lowerMessage.includes('ocr')) {
      return results?.ocr ? `The extracted text is: "${results.ocr}"` : 'No text was extracted from the image.';
    }

    if (lowerMessage.includes('classify') || lowerMessage.includes('category')) {
      return results?.classification
        ? `This content is classified as: ${results.classification.category} (confidence: ${(results.classification.confidence * 100).toFixed(1)}%)`
        : 'No classification information available.';
    }

    if (lowerMessage.includes('recommend') || lowerMessage.includes('suggest')) {
      return results?.analysis?.recommendations?.length > 0
        ? `Here are some recommendations:\n${results.analysis.recommendations.map(rec => `• ${rec}`).join('\n')}`
        : 'No specific recommendations available.';
    }

    // Default response
    return `Based on the analysis, I can help you with questions about the content. You can ask me about the text, classification, or get recommendations. What would you like to know?`;
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-md h-[600px] flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold flex items-center">
          <span className="mr-2">💬</span>
          Chat Assistant
        </h3>
        <p className="text-sm text-gray-600">Ask questions about your analysis</p>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.type === 'user'
                  ? 'bg-blue-600 text-white'
                  : message.type === 'system'
                  ? 'bg-green-100 text-green-800'
                  : 'bg-gray-100 text-gray-800'
              }`}
            >
              <p className="whitespace-pre-wrap text-sm">{message.content}</p>
              <p className="text-xs opacity-70 mt-1">
                {message.timestamp.toLocaleTimeString([], {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 px-4 py-2 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-gray-600"></div>
                <span className="text-sm text-gray-600">Thinking...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-4 border-t border-gray-200">
        <div className="flex space-x-2">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask a question about the analysis..."
            className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            disabled={isLoading}
          />
          <button
            onClick={sendMessage}
            disabled={isLoading || !inputMessage.trim()}
            className={`px-4 py-2 rounded-md font-medium ${
              isLoading || !inputMessage.trim()
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 text-white'
            } transition duration-200`}
          >
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatBox;
