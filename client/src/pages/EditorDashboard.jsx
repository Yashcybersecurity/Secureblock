import React, { useState, useEffect } from 'react'

export default function EditorDashboard() {
  const [papers, setPapers] = useState([])
  const [selectedPaper, setSelectedPaper] = useState(null)
  const [reviewers, setReviewers] = useState([])
  const [selectedReviewers, setSelectedReviewers] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadPapersAndReviewers()
  }, [])

  const loadPapersAndReviewers = () => {
    // TODO: Fetch from blockchain
    setPapers([
      { 
        id: 1, 
        title: 'ML Model Optimization',
        author: '0xABC...123',
        status: 'Submitted',
        submittedDate: '2026-06-01',
        assignedReviewers: 0
      },
      { 
        id: 2, 
        title: 'Quantum Computing Advances',
        author: '0xDEF...456',
        status: 'Under Review',
        submittedDate: '2026-05-28',
        assignedReviewers: 2
      },
      { 
        id: 3, 
        title: 'Climate Data Analysis',
        author: '0xGHI...789',
        status: 'Rebuttal',
        submittedDate: '2026-05-20',
        assignedReviewers: 3
      }
    ])

    setReviewers([
      { id: 1, name: 'Dr. Alice Johnson', expertise: 'Machine Learning' },
      { id: 2, name: 'Dr. Bob Smith', expertise: 'Quantum Computing' },
      { id: 3, name: 'Dr. Carol Williams', expertise: 'Data Science' },
      { id: 4, name: 'Dr. David Brown', expertise: 'AI & Ethics' },
      { id: 5, name: 'Dr. Emma Davis', expertise: 'Climate Science' }
    ])
  }

  const handleAssignReviewers = async () => {
    if (!selectedPaper || selectedReviewers.length === 0) {
      alert('Please select paper and at least one reviewer')
      return
    }

    setLoading(true)
    try {
      // TODO: Call smart contract assignReviewer()
      const updated = papers.map(p =>
        p.id === selectedPaper.id 
          ? { ...p, assignedReviewers: p.assignedReviewers + selectedReviewers.length, status: 'Under Review' }
          : p
      )
      setPapers(updated)
      setSelectedReviewers([])
      alert('Reviewers assigned successfully!')
    } catch (error) {
      alert('Error assigning reviewers: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  const toggleReviewer = (id) => {
    setSelectedReviewers(prev =>
      prev.includes(id) ? prev.filter(r => r !== id) : [...prev, id]
    )
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'Submitted': return 'bg-blue-100 text-blue-800'
      case 'Under Review': return 'bg-yellow-100 text-yellow-800'
      case 'Rebuttal': return 'bg-orange-100 text-orange-800'
      case 'Decision': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Editor Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage submissions and assign reviewers</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Papers List */}
          <div className="lg:col-span-1">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Submissions</h2>
            <div className="space-y-3">
              {papers.map((paper) => (
                <div
                  key={paper.id}
                  onClick={() => setSelectedPaper(paper)}
                  className={`p-4 rounded-lg cursor-pointer transition ${
                    selectedPaper?.id === paper.id
                      ? 'bg-indigo-100 border-2 border-indigo-600'
                      : 'bg-white border border-gray-200 hover:border-indigo-400'
                  }`}
                >
                  <h3 className="font-semibold text-gray-900 text-sm">{paper.title}</h3>
                  <span className={`inline-block mt-2 px-2 py-1 rounded text-xs font-semibold ${getStatusColor(paper.status)}`}>
                    {paper.status}
                  </span>
                  <p className="text-xs text-gray-500 mt-2">Reviewers: {paper.assignedReviewers}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Paper Details & Reviewer Assignment */}
          <div className="lg:col-span-2">
            {selectedPaper ? (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">{selectedPaper.title}</h2>
                
                <div className="mb-6 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2"><strong>Author:</strong> {selectedPaper.author}</p>
                  <p className="text-sm text-gray-600 mb-2"><strong>Submitted:</strong> {selectedPaper.submittedDate}</p>
                  <p className="text-sm text-gray-600"><strong>Status:</strong> <span className={`px-2 py-1 rounded text-xs font-semibold ${getStatusColor(selectedPaper.status)}`}>{selectedPaper.status}</span></p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Assign Reviewers</h3>
                  <div className="grid grid-cols-1 gap-3 max-h-64 overflow-y-auto">
                    {reviewers.map((reviewer) => (
                      <label
                        key={reviewer.id}
                        className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition"
                      >
                        <input
                          type="checkbox"
                          checked={selectedReviewers.includes(reviewer.id)}
                          onChange={() => toggleReviewer(reviewer.id)}
                          className="w-4 h-4 text-indigo-600 rounded"
                        />
                        <span className="ml-3">
                          <p className="font-semibold text-gray-900">{reviewer.name}</p>
                          <p className="text-sm text-gray-600">{reviewer.expertise}</p>
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex gap-4">
                  <button
                    onClick={() => setSelectedPaper(null)}
                    className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg transition font-semibold"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleAssignReviewers}
                    disabled={loading || selectedReviewers.length === 0}
                    className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition disabled:opacity-50 font-semibold"
                  >
                    {loading ? 'Assigning...' : `Assign ${selectedReviewers.length} Reviewer(s)`}
                  </button>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <p className="text-gray-500 text-lg">Select a paper to manage reviews</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
              submissions.map((submission) => (
                <div key={submission.id} className="bg-white p-4 rounded-lg shadow">
                  <h2 className="text-xl font-semibold">{submission.title}</h2>
                  <p className="text-gray-600">Reviews: {submission.reviewCount}</p>
                  <button className="mt-4 bg-purple-500 text-white px-4 py-2 rounded hover:bg-purple-600">
                    Make Decision
                  </button>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
