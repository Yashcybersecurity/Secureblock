import React, { useState, useEffect } from 'react'

export default function BACReport() {
  const [report, setReport] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedPaper, setSelectedPaper] = useState('')

  const papers = [
    { id: 'PAPER_001', title: 'ML Advances' },
    { id: 'PAPER_002', title: 'Quantum Study' },
    { id: 'PAPER_003', title: 'Climate Analysis' }
  ]

  useEffect(() => {
    loadReport()
  }, [selectedPaper])

  const loadReport = () => {
    setTimeout(() => {
      setReport({
        paperId: selectedPaper || 'PAPER_001',
        title: papers[0].title,
        biasScore: 6.2,
        accessControlScore: 9.1,
        findings: {
          bias: [
            { severity: 'Medium', issue: 'Language bias detected in methodology section', count: 3 },
            { severity: 'Low', issue: 'Potential selection bias in data collection', count: 1 }
          ],
          access: [
            { type: 'Author Access', count: 8, lastAccess: '2026-06-02 15:30:00' },
            { type: 'Reviewer Access', count: 15, lastAccess: '2026-06-02 14:20:00' },
            { type: 'Editor Access', count: 4, lastAccess: '2026-06-02 09:10:00' }
          ]
        },
        recommendations: [
          'Review methodology section for neutral language',
          'Document data collection process more explicitly',
          'Consider reviewer diversity for balanced perspectives'
        ]
      })
      setLoading(false)
    }, 500)
  }

  if (!selectedPaper && papers.length > 0) {
    setSelectedPaper(papers[0].id)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Bias & Access Control Report</h1>
          <p className="text-gray-600 mt-1">BAC analysis for research papers</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Paper Selection */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <label className="block text-gray-700 font-semibold mb-2">Select Paper</label>
          <select
            value={selectedPaper}
            onChange={(e) => setSelectedPaper(e.target.value)}
            className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
          >
            {papers.map(paper => (
              <option key={paper.id} value={paper.id}>
                {paper.title} ({paper.id})
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-600">Analyzing report...</p>
          </div>
        ) : report ? (
          <>
            {/* Scores */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Bias Score */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Bias Detection Score</h2>
                <div className="flex items-center justify-center mb-4">
                  <div className="w-32 h-32 rounded-full border-8 border-orange-300 flex items-center justify-center">
                    <span className="text-4xl font-bold text-orange-600">{report.biasScore}</span>
                  </div>
                </div>
                <p className="text-center text-gray-600">Out of 10 (Lower is better)</p>
              </div>

              {/* Access Control Score */}
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-lg font-bold text-gray-900 mb-4">Access Control Score</h2>
                <div className="flex items-center justify-center mb-4">
                  <div className="w-32 h-32 rounded-full border-8 border-green-300 flex items-center justify-center">
                    <span className="text-4xl font-bold text-green-600">{report.accessControlScore}</span>
                  </div>
                </div>
                <p className="text-center text-gray-600">Out of 10 (Higher is better)</p>
              </div>
            </div>

            {/* Bias Findings */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Bias Findings</h2>
              {report.findings.bias.length === 0 ? (
                <p className="text-gray-600">No bias detected</p>
              ) : (
                <div className="space-y-3">
                  {report.findings.bias.map((finding, i) => (
                    <div key={i} className={`p-4 rounded-lg border-l-4 ${
                      finding.severity === 'High' ? 'border-red-500 bg-red-50' :
                      finding.severity === 'Medium' ? 'border-orange-500 bg-orange-50' :
                      'border-yellow-500 bg-yellow-50'
                    }`}>
                      <p className="font-semibold text-gray-900">{finding.issue}</p>
                      <p className={`text-sm font-bold ${
                        finding.severity === 'High' ? 'text-red-700' :
                        finding.severity === 'Medium' ? 'text-orange-700' :
                        'text-yellow-700'
                      }`}>
                        {finding.severity} Severity • Found {finding.count} instance{finding.count > 1 ? 's' : ''}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Access Control Log */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Access Control Log</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100 border-b border-gray-200">
                    <tr>
                      <th className="px-4 py-2 text-left text-gray-700 font-semibold">Access Type</th>
                      <th className="px-4 py-2 text-left text-gray-700 font-semibold">Count</th>
                      <th className="px-4 py-2 text-left text-gray-700 font-semibold">Last Access</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {report.findings.access.map((access, i) => (
                      <tr key={i} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-gray-900 font-semibold">{access.type}</td>
                        <td className="px-4 py-3 text-gray-600">{access.count}</td>
                        <td className="px-4 py-3 text-gray-600 font-mono">{access.lastAccess}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Recommendations */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Recommendations</h2>
              <ul className="space-y-2">
                {report.recommendations.map((rec, i) => (
                  <li key={i} className="flex items-start">
                    <span className="flex-shrink-0 h-6 w-6 text-indigo-600 mr-3 font-bold">✓</span>
                    <span className="text-gray-700">{rec}</span>
                  </li>
                ))}
              </ul>
            </div>
          </>
        ) : null}
      </div>
    </div>
  )
}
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
