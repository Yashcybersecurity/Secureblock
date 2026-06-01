import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import RoleGuard from '../components/RoleGuard';

const ReviewerDashboard = () => {
  const [assignedPapers, setAssignedPapers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch assigned papers from contract
    setLoading(false);
  }, []);

  return (
    <RoleGuard requiredRole="reviewer">
      <Navbar />
      <div className="container mx-auto p-6">
        <h1 className="text-4xl font-bold mb-6">Reviewer Dashboard</h1>
        
        <div className="mb-6">
          <h2 className="text-2xl font-semibold">Assigned Papers</h2>
        </div>

        {loading ? (
          <div>Loading assigned papers...</div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {assignedPapers.length === 0 ? (
              <p>No papers assigned for review.</p>
            ) : (
              assignedPapers.map((paper) => (
                <div key={paper.id} className="bg-white p-4 rounded-lg shadow">
                  <h2 className="text-xl font-semibold">{paper.title}</h2>
                  <p className="text-gray-600">Deadline: {paper.deadline}</p>
                  <button className="mt-4 bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                    Review Paper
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

export default ReviewerDashboard;
