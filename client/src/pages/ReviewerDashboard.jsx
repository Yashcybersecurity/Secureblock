import React, { useState, useEffect } from 'react'

export default function ReviewerDashboard() {
  const [papers, setPapers] = useState([])
  const [selectedPaper, setSelectedPaper] = useState(null)
  const [reviewScore, setReviewScore] = useState(5)
  const [reviewContent, setReviewContent] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadAssignedPapers()
  }, [])

  const loadAssignedPapers = () => {
    // TODO: Fetch from blockchain using contract
    setPapers([
      { 
        id: 1, 
        title: 'Deep Learning Architecture Analysis',
        author: '0x123...789',
        deadline: '2026-06-15',
        status: 'Pending Review',
        pseudoToken: 'ANON_REV_001'
      },
      { 
        id: 2, 
        title: 'Blockchain Scalability Solutions',
        author: '0x456...012',
        deadline: '2026-06-10',
        status: 'Pending Review',
        pseudoToken: 'ANON_REV_002'
      }
    ])
  }

  const handleSubmitReview = async (e) => {
    e.preventDefault()
    if (!reviewContent.trim()) {
      alert('Please enter your review')
      return
    }

    setLoading(true)
    try {
      // TODO: Call smart contract submitReview()
      const updated = papers.map(p =>
        p.id === selectedPaper.id ? { ...p, status: 'Reviewed' } : p
      )
      setPapers(updated)
      setSelectedPaper(null)
      setReviewContent('')
      setReviewScore(5)
      alert('Review submitted successfully!')
    } catch (error) {
      alert('Error submitting review: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Reviewer Dashboard</h1>
          <p className="text-gray-600 mt-1">Review assigned papers anonymously</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Papers List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Assigned Papers Column */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Assigned Papers ({papers.length})</h2>
            <div className="space-y-3">
              {papers.length === 0 ? (
                <p className="text-gray-500">No papers assigned.</p>
              ) : (
                papers.map((paper) => (
                  <div
                    key={paper.id}
                    onClick={() => setSelectedPaper(paper)}
                    className={`p-4 rounded-lg cursor-pointer transition ${
                      selectedPaper?.id === paper.id
                        ? 'bg-indigo-100 border-2 border-indigo-600'
                        : 'bg-white border border-gray-200 hover:border-indigo-400'
                    }`}
                  >
                    <h3 className="font-semibold text-gray-900">{paper.title}</h3>
                    <p className="text-xs text-gray-600 mt-1">{paper.pseudoToken}</p>
                    <span className={`inline-block mt-2 px-2 py-1 rounded text-xs font-semibold ${
                      paper.status === 'Reviewed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                      {paper.status}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Review Form Column */}
          <div className="lg:col-span-2">
            {selectedPaper ? (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{selectedPaper.title}</h2>
                <div className="mb-6 space-y-2 text-sm text-gray-600">
                  <p><strong>Anonymized Author:</strong> {selectedPaper.author}</p>
                  <p><strong>Pseudonym Token:</strong> <code className="bg-gray-100 px-2 py-1 rounded">{selectedPaper.pseudoToken}</code></p>
                  <p><strong>Review Deadline:</strong> {selectedPaper.deadline}</p>
                </div>

                <form onSubmit={handleSubmitReview}>
                  <div className="mb-6">
                    <label className="block text-gray-700 font-semibold mb-3">Score (1-10)</label>
                    <div className="flex items-center gap-4">
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={reviewScore}
                        onChange={(e) => setReviewScore(parseInt(e.target.value))}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none"
                      />
                      <span className="text-2xl font-bold text-indigo-600 min-w-12 text-center">{reviewScore}</span>
                    </div>
                  </div>

                  <div className="mb-6">
                    <label className="block text-gray-700 font-semibold mb-2">Review Content</label>
                    <textarea
                      value={reviewContent}
                      onChange={(e) => setReviewContent(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                      placeholder="Enter your detailed review..."
                      rows="6"
                    ></textarea>
                  </div>

                  <div className="flex gap-4">
                    <button
                      type="button"
                      onClick={() => setSelectedPaper(null)}
                      className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg transition font-semibold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={loading || !selectedPaper.status === 'Reviewed'}
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition disabled:opacity-50 font-semibold"
                    >
                      {loading ? 'Submitting...' : 'Submit Review'}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-500 text-lg">Select a paper to begin reviewing</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
