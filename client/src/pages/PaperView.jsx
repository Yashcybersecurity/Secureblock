import React, { useState, useEffect } from 'react'

export default function PaperView() {
  const [paper, setPaper] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [expandedReview, setExpandedReview] = useState(null)

  useEffect(() => {
    loadPaperData()
  }, [])

  const loadPaperData = () => {
    // TODO: Fetch from blockchain
    setPaper({
      id: 'PAPER_001',
      title: 'Deep Learning Architectures for Natural Language Processing',
      author: 'Dr. James Smith',
      contentHash: 'QmXjdw3j2k1jd...',
      submittedDate: '2026-06-01',
      status: 'Under Review',
      abstract: 'This paper presents a comprehensive analysis of modern deep learning architectures applied to NLP tasks. We evaluate various transformer-based models and their performance on standard benchmarks.',
      keywords: ['Deep Learning', 'NLP', 'Transformers', 'Neural Networks']
    })

    setReviews([
      {
        id: 1,
        score: 8,
        token: 'ANON_REV_001',
        submittedDate: '2026-06-02',
        content: 'This is a well-structured paper with clear methodology and comprehensive experiments. The results are significant and the writing is clear. However, the authors could provide more discussion on computational efficiency.'
      },
      {
        id: 2,
        score: 7,
        token: 'ANON_REV_002',
        submittedDate: '2026-06-02',
        content: 'Good contribution to the field. The experimental setup is sound. Minor issues: some notation is inconsistent, and the related work section could be more comprehensive.'
      }
    ])

    setLoading(false)
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <p className="text-gray-600">Loading paper...</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <a href="#" className="text-indigo-600 hover:text-indigo-700 text-sm mb-4 block">← Back</a>
          <h1 className="text-3xl font-bold text-gray-900">{paper?.title}</h1>
          <p className="text-gray-600 mt-2">{paper?.author}</p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Paper Info */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div>
              <p className="text-gray-600 text-sm">Submitted</p>
              <p className="font-semibold text-gray-900">{paper?.submittedDate}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Status</p>
              <span className="inline-block mt-1 px-3 py-1 bg-yellow-100 text-yellow-800 rounded-full text-sm font-semibold">
                {paper?.status}
              </span>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Content Hash</p>
              <p className="font-mono text-xs text-gray-900">{paper?.contentHash}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm">Reviews</p>
              <p className="font-semibold text-gray-900">{reviews.length}</p>
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h2 className="text-lg font-bold text-gray-900 mb-3">Abstract</h2>
            <p className="text-gray-700 leading-relaxed">{paper?.abstract}</p>
          </div>

          <div className="mt-6 border-t border-gray-200 pt-6">
            <h3 className="font-semibold text-gray-900 mb-3">Keywords</h3>
            <div className="flex flex-wrap gap-2">
              {paper?.keywords.map((keyword, i) => (
                <span key={i} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm">
                  {keyword}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Anonymized Reviews ({reviews.length})</h2>
          
          {reviews.length === 0 ? (
            <p className="text-gray-600">No reviews submitted yet.</p>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div key={review.id} className="border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition">
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className="font-mono text-sm text-gray-600">{review.token}</p>
                      <p className="text-xs text-gray-500">{review.submittedDate}</p>
                    </div>
                    <div className="text-2xl font-bold text-indigo-600">{review.score}/10</div>
                  </div>
                  
                  <button
                    onClick={() => setExpandedReview(expandedReview === review.id ? null : review.id)}
                    className="text-indigo-600 hover:text-indigo-700 text-sm font-semibold"
                  >
                    {expandedReview === review.id ? '▼ Hide' : '▶ Show'} Full Review
                  </button>
                  
                  {expandedReview === review.id && (
                    <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                      <p className="text-gray-700 text-sm leading-relaxed">{review.content}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
                  <p className="text-gray-600 mb-4"><strong>Submitted:</strong> {paper.submissionDate}</p>
                  <div className="prose max-w-none">
                    {paper.abstract && (
                      <>
                        <h2 className="text-2xl font-semibold mt-6 mb-2">Abstract</h2>
                        <p>{paper.abstract}</p>
                      </>
                    )}
                  </div>
                </div>

                <div className="bg-white p-6 rounded-lg shadow">
                  <h2 className="text-2xl font-semibold mb-4">Reviews ({reviews.length})</h2>
                  {reviews.length === 0 ? (
                    <p className="text-gray-600">No reviews yet.</p>
                  ) : (
                    <div className="space-y-4">
                      {reviews.map((review, idx) => (
                        <div key={idx} className="border-l-4 border-blue-500 pl-4">
                          <p className="text-gray-600">Review {idx + 1}</p>
                          <p className="mt-2">{review.content}</p>
                          <p className="mt-2 text-sm text-gray-500">Score: {review.score}/10</p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default PaperView;
