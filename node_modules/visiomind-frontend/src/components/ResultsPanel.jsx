import React from 'react';

const ResultsPanel = ({ results, image }) => {
  if (!results) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-500">No results to display</p>
      </div>
    );
  }

  const { ocr, classification, analysis, ragContext } = results;

  return (
    <div className="space-y-6">
      {/* Original Image */}
      {image && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4">Original Image</h3>
          <img
            src={image}
            alt="Analyzed"
            className="w-full rounded-lg shadow-sm"
          />
        </div>
      )}

      {/* OCR Results */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <span className="mr-2">📝</span>
          Extracted Text (OCR)
        </h3>
        <div className="bg-gray-50 p-4 rounded-md">
          {ocr ? (
            <pre className="whitespace-pre-wrap text-gray-800 font-mono text-sm">
              {ocr}
            </pre>
          ) : (
            <p className="text-gray-500 italic">No text detected in image</p>
          )}
        </div>
      </div>

      {/* Classification */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <span className="mr-2">🏷️</span>
          Content Classification
        </h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-medium">Category:</span>
            <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
              {classification?.category || 'Unknown'}
            </span>
          </div>

          {classification?.confidence && (
            <div className="flex items-center justify-between">
              <span className="font-medium">Confidence:</span>
              <span className="text-gray-600">
                {(classification.confidence * 100).toFixed(1)}%
              </span>
            </div>
          )}

          {classification?.keywords && classification.keywords.length > 0 && (
            <div>
              <span className="font-medium block mb-2">Keywords:</span>
              <div className="flex flex-wrap gap-2">
                {classification.keywords.map((keyword, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-sm"
                  >
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* RAG Context */}
      {ragContext && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <span className="mr-2">📚</span>
            Knowledge Base Context
          </h3>
          <div className="bg-green-50 p-4 rounded-md">
            <pre className="whitespace-pre-wrap text-gray-800 text-sm">
              {ragContext}
            </pre>
          </div>
        </div>
      )}

      {/* AI Analysis */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center">
          <span className="mr-2">🤖</span>
          AI Analysis
        </h3>
        <div className="space-y-4">
          {analysis?.summary && (
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Summary:</h4>
              <p className="text-gray-700 leading-relaxed">{analysis.summary}</p>
            </div>
          )}

          {analysis?.keyInsights && analysis.keyInsights.length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Key Insights:</h4>
              <ul className="list-disc list-inside space-y-1">
                {analysis.keyInsights.map((insight, index) => (
                  <li key={index} className="text-gray-700">{insight}</li>
                ))}
              </ul>
            </div>
          )}

          {analysis?.recommendations && analysis.recommendations.length > 0 && (
            <div>
              <h4 className="font-medium text-gray-900 mb-2">Recommendations:</h4>
              <ul className="list-disc list-inside space-y-1">
                {analysis.recommendations.map((rec, index) => (
                  <li key={index} className="text-gray-700">{rec}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ResultsPanel;
