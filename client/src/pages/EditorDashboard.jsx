import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import RoleGuard from '../components/RoleGuard';

const EditorDashboard = () => {
  const [submissions, setSubmissions] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch submissions from contract
    setLoading(false);
  }, []);

  return (
    <RoleGuard requiredRole="editor">
      <Navbar />
      <div className="container mx-auto p-6">
        <h1 className="text-4xl font-bold mb-6">Editor Dashboard</h1>
        
        <div className="mb-6">
          <h2 className="text-2xl font-semibold">Pending Reviews</h2>
        </div>

        {loading ? (
          <div>Loading submissions...</div>
        ) : (
          <div className="space-y-4">
            {submissions.length === 0 ? (
              <p>No pending submissions.</p>
            ) : (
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
    </RoleGuard>
  );
};

export default EditorDashboard;
