import React from 'react';

const Home = ({ onGetStarted }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Visio<span className="text-blue-600">Mind</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            AI-powered image analysis and intelligent chat. Upload any image and let our advanced
            AI extract text, classify content, and provide contextual insights through conversation.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-3xl mb-4">📷</div>
              <h3 className="text-lg font-semibold mb-2">Image Upload</h3>
              <p className="text-gray-600">Upload images in various formats for instant analysis</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-3xl mb-4">🤖</div>
              <h3 className="text-lg font-semibold mb-2">AI Analysis</h3>
              <p className="text-gray-600">OCR, classification, and intelligent insights</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="text-blue-600 text-3xl mb-4">💬</div>
              <h3 className="text-lg font-semibold mb-2">Interactive Chat</h3>
              <p className="text-gray-600">Ask questions and get contextual responses</p>
            </div>
          </div>

          <button
            onClick={onGetStarted}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg text-lg font-semibold shadow-lg transform hover:scale-105 transition duration-200"
          >
            Get Started
          </button>

          <div className="mt-12 text-gray-500">
            <p className="text-sm">
              Powered by advanced AI technologies including OCR, RAG, and LLM
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
