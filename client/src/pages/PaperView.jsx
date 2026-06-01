import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';

const PaperView = ({ paperId }) => {
  const [paper, setPaper] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPaper = async () => {
      try {
        // TODO: Fetch paper details and reviews from contract
        setLoading(false);
      } catch (error) {
        console.error('Error fetching paper:', error);
        setLoading(false);
      }
    };
    
    fetchPaper();
  }, [paperId]);

  return (
    <>
      <Navbar />
      <div className="container mx-auto p-6">
        {loading ? (
          <div>Loading paper...</div>
        ) : (
          <div className="space-y-6">
            {paper && (
              <>
                <div className="bg-white p-6 rounded-lg shadow">
                  <h1 className="text-4xl font-bold mb-4">{paper.title}</h1>
                  <p className="text-gray-600 mb-2"><strong>Authors:</strong> {paper.authors}</p>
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
