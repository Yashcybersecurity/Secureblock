import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import RoleGuard from '../components/RoleGuard';

const AuthorDashboard = () => {
  const [papers, setPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch papers from contract
    setLoading(false);
  }, []);

  return (
    <RoleGuard requiredRole="author">
      <Navbar />
      <div className="container mx-auto p-6">
        <h1 className="text-4xl font-bold mb-6">Author Dashboard</h1>
        
        <div className="mb-6">
          <button className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600">
            Submit New Paper
          </button>
        </div>

        {loading ? (
          <div>Loading papers...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {papers.length === 0 ? (
              <p>No papers submitted yet.</p>
            ) : (
              papers.map((paper) => (
                <div key={paper.id} className="bg-white p-4 rounded-lg shadow">
                  <h2 className="text-xl font-semibold">{paper.title}</h2>
                  <p className="text-gray-600">Status: {paper.status}</p>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </RoleGuard>
  );
};

export default AuthorDashboard;
