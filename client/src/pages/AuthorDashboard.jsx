import React, { useState, useEffect } from 'react'

export default function AuthorDashboard() {
  const [papers, setPapers] = useState([])
  const [showModal, setShowModal] = useState(false)
  const [title, setTitle] = useState('')
  const [contentHash, setContentHash] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadPapers()
  }, [])

  const loadPapers = () => {
    // TODO: Fetch from blockchain
    setPapers([
      { id: 1, title: 'Sample Paper 1', status: 'Submitted', date: '2026-06-01', reviews: 0 },
      { id: 2, title: 'Sample Paper 2', status: 'Under Review', date: '2026-05-28', reviews: 2 }
    ])
  }

  const handleSubmitPaper = async (e) => {
    e.preventDefault()
    if (!title || !contentHash) {
      alert('Please fill all fields')
      return
    }

    setLoading(true)
    try {
      // TODO: Call smart contract submitPaper()
      const newPaper = {
        id: papers.length + 1,
        title,
        status: 'Submitted',
        date: new Date().toISOString().split('T')[0],
        reviews: 0
      }
      setPapers([...papers, newPaper])
      setShowModal(false)
      setTitle('')
      setContentHash('')
      alert('Paper submitted successfully!')
    } catch (error) {
      alert('Error submitting paper: ' + error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Author Dashboard</h1>
          <p className="text-gray-600 mt-1">Manage your research papers and submissions</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Action Bar */}
        <div className="mb-8">
          <button
            onClick={() => setShowModal(true)}
            className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition"
          >
            + Submit New Paper
          </button>
        </div>

        {/* Papers Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {papers.length === 0 ? (
            <div className="col-span-full text-center py-12">
              <p className="text-gray-500 text-lg">No papers submitted yet.</p>
            </div>
          ) : (
            papers.map((paper) => (
              <div key={paper.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">{paper.title}</h3>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>
                    <span className="font-medium">Status:</span>
                    <span className={`ml-2 px-3 py-1 rounded-full text-white font-semibold ${
                      paper.status === 'Submitted' ? 'bg-blue-500' :
                      paper.status === 'Under Review' ? 'bg-yellow-500' :
                      'bg-green-500'
                    }`}>
                      {paper.status}
                    </span>
                  </p>
                  <p><span className="font-medium">Submitted:</span> {paper.date}</p>
                  <p><span className="font-medium">Reviews:</span> {paper.reviews}</p>
                </div>
                <button className="mt-4 w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-2 rounded transition">
                  View Details
                </button>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Submit Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold mb-4">Submit New Paper</h2>
            <form onSubmit={handleSubmitPaper}>
              <div className="mb-4">
                <label className="block text-gray-700 font-semibold mb-2">Paper Title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  placeholder="Enter paper title"
                />
              </div>
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Content Hash (IPFS)</label>
                <input
                  type="text"
                  value={contentHash}
                  onChange={(e) => setContentHash(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  placeholder="Qm..."
                />
              </div>
              <div className="flex gap-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white py-2 rounded-lg transition disabled:opacity-50"
                >
                  {loading ? 'Submitting...' : 'Submit'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}
