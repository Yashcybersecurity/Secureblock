import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import { bacDetector } from '../utils/bacDetector';

const BACReport = ({ paperId }) => {
  const [bacAnalysis, setBacAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const analyzeBias = async () => {
      try {
        // TODO: Fetch paper content and run analysis
        const analysis = bacDetector.analyze({});
        setBacAnalysis(analysis);
      } catch (error) {
        console.error('Error analyzing BAC:', error);
      } finally {
        setLoading(false);
      }
    };
    
    analyzeBias();
  }, [paperId]);

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-6">
        <h1 className="text-4xl font-bold mb-6">Blockchain Access Control Report</h1>
        
        {loading ? (
          <div>Analyzing paper for bias...</div>
        ) : (
          <div className="space-y-6">
            {bacAnalysis && (
              <>
                <div className="bg-white p-4 rounded-lg shadow">
                  <h2 className="text-2xl font-semibold mb-4">Analysis Results</h2>
                  <div className="space-y-2">
                    <p><strong>Risk Score:</strong> {bacAnalysis.riskScore}/100</p>
                    <p><strong>Bias Indicators:</strong> {bacAnalysis.biasCount}</p>
                    <p><strong>Recommendations:</strong> {bacAnalysis.recommendations}</p>
                  </div>
                </div>
                
                <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                  <h3 className="text-lg font-semibold mb-2">Detected Issues</h3>
                  <ul className="list-disc list-inside space-y-1">
                    {bacAnalysis.issues && bacAnalysis.issues.map((issue, idx) => (
                      <li key={idx}>{issue}</li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default BACReport;
