import React, { useState } from 'react';
import Home from './pages/Home';
import ImageUploader from './components/ImageUploader';
import ResultsPanel from './components/ResultsPanel';
import ChatBox from './components/ChatBox';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [analysisResults, setAnalysisResults] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);

  const handleImageUpload = (results, image) => {
    setAnalysisResults(results);
    setUploadedImage(image);
    setCurrentPage('results');
  };

  const handleNewAnalysis = () => {
    setAnalysisResults(null);
    setUploadedImage(null);
    setCurrentPage('upload');
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onGetStarted={() => setCurrentPage('upload')} />;
      case 'upload':
        return <ImageUploader onAnalysisComplete={handleImageUpload} />;
      case 'results':
        return (
          <div className="min-h-screen bg-gray-50">
            <div className="container mx-auto px-4 py-8">
              <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Analysis Results</h1>
                <button
                  onClick={handleNewAnalysis}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium"
                >
                  New Analysis
                </button>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <ResultsPanel results={analysisResults} image={uploadedImage} />
                <ChatBox results={analysisResults} />
              </div>
            </div>
          </div>
        );
      default:
        return <Home onGetStarted={() => setCurrentPage('upload')} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
    </div>
  );
}

export default App;
