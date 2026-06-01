import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import RoleGuard from '../components/RoleGuard';

const AuditDashboard = () => {
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // TODO: Fetch audit logs from contract
    setLoading(false);
  }, []);

  return (
    <RoleGuard requiredRole="auditor">
      <Navbar />
      <div className="container mx-auto p-6">
        <h1 className="text-4xl font-bold mb-6">Audit Dashboard</h1>
        
        <div className="mb-6">
          <h2 className="text-2xl font-semibold">System Audit Logs</h2>
        </div>

        {loading ? (
          <div>Loading audit logs...</div>
        ) : (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-200">
                <tr>
                  <th className="px-4 py-2 text-left">Timestamp</th>
                  <th className="px-4 py-2 text-left">Event</th>
                  <th className="px-4 py-2 text-left">User</th>
                  <th className="px-4 py-2 text-left">Details</th>
                </tr>
              </thead>
              <tbody>
                {auditLogs.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="px-4 py-2 text-center text-gray-600">
                      No audit logs available.
                    </td>
                  </tr>
                ) : (
                  auditLogs.map((log, index) => (
                    <tr key={index} className="border-t hover:bg-gray-50">
                      <td className="px-4 py-2">{log.timestamp}</td>
                      <td className="px-4 py-2">{log.event}</td>
                      <td className="px-4 py-2">{log.user}</td>
                      <td className="px-4 py-2">{log.details}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </RoleGuard>
  );
};

export default AuditDashboard;
