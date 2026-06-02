import React, { useState, useEffect } from 'react'

export default function AuditDashboard() {
  const [logs, setLogs] = useState([])
  const [filterType, setFilterType] = useState('All')
  const [filterPaper, setFilterPaper] = useState('')
  const [stats, setStats] = useState({
    totalPapers: 0,
    totalReviews: 0,
    totalUsers: 0,
    accessEvents: 0
  })

  useEffect(() => {
    loadAuditData()
  }, [])

  const loadAuditData = () => {
    // TODO: Fetch from blockchain using getAccessLogs()
    setLogs([
      { id: 1, timestamp: '2026-06-02 14:32:15', action: 'Paper Submitted', paperId: 'PAPER_001', user: '0x123...789', details: 'Paper "ML Advances" submitted' },
      { id: 2, timestamp: '2026-06-02 15:10:42', action: 'Reviewer Assigned', paperId: 'PAPER_001', user: '0xABC...DEF', details: 'Dr. Alice assigned with token ANON_REV_001' },
      { id: 3, timestamp: '2026-06-02 16:45:20', action: 'Review Submitted', paperId: 'PAPER_001', user: '0xABC...DEF', details: 'Review submitted with score 8/10' },
      { id: 4, timestamp: '2026-06-02 17:20:33', action: 'Access Logged', paperId: 'PAPER_001', user: '0x456...012', details: 'Paper viewed by editor' },
      { id: 5, timestamp: '2026-06-01 09:15:20', action: 'Paper Submitted', paperId: 'PAPER_002', user: '0xGHI...JKL', details: 'Paper "Quantum Study" submitted' },
      { id: 6, timestamp: '2026-06-01 11:30:45', action: 'Stage Updated', paperId: 'PAPER_002', user: '0xABC...DEF', details: 'Status changed to Under Review' }
    ])

    setStats({
      totalPapers: 12,
      totalReviews: 24,
      totalUsers: 18,
      accessEvents: 156
    })
  }

  const filteredLogs = logs.filter(log => {
    const typeMatch = filterType === 'All' || log.action === filterType
    const paperMatch = !filterPaper || log.paperId.includes(filterPaper.toUpperCase())
    return typeMatch && paperMatch
  })

  const actionColors = {
    'Paper Submitted': 'bg-blue-100 text-blue-800',
    'Reviewer Assigned': 'bg-purple-100 text-purple-800',
    'Review Submitted': 'bg-green-100 text-green-800',
    'Access Logged': 'bg-gray-100 text-gray-800',
    'Stage Updated': 'bg-yellow-100 text-yellow-800'
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Audit Dashboard</h1>
          <p className="text-gray-600 mt-1">System access logs and activity tracking</p>
        </div>
      </div>

      {/* Statistics */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm font-semibold">Total Papers</p>
            <p className="text-3xl font-bold text-indigo-600">{stats.totalPapers}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm font-semibold">Total Reviews</p>
            <p className="text-3xl font-bold text-green-600">{stats.totalReviews}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm font-semibold">Active Users</p>
            <p className="text-3xl font-bold text-blue-600">{stats.totalUsers}</p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <p className="text-gray-600 text-sm font-semibold">Access Events</p>
            <p className="text-3xl font-bold text-orange-600">{stats.accessEvents}</p>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Filters</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Action Type</label>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              >
                <option>All</option>
                <option>Paper Submitted</option>
                <option>Reviewer Assigned</option>
                <option>Review Submitted</option>
                <option>Access Logged</option>
                <option>Stage Updated</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-700 font-semibold mb-2">Paper ID</label>
              <input
                type="text"
                value={filterPaper}
                onChange={(e) => setFilterPaper(e.target.value)}
                placeholder="Search by paper ID..."
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* Audit Logs Table */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Timestamp</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Action</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Paper ID</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">User</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700">Details</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredLogs.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-8 text-center text-gray-500">
                      No logs found matching your filters
                    </td>
                  </tr>
                ) : (
                  filteredLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4 text-sm text-gray-900 font-mono">{log.timestamp}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${actionColors[log.action] || 'bg-gray-100 text-gray-800'}`}>
                          {log.action}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-mono">{log.paperId}</td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-mono">{log.user}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{log.details}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}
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
