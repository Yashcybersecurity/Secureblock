import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import ConnectWallet from './components/ConnectWallet';
import RoleGuard from './components/RoleGuard';
import Login from './pages/Login';
import AuthorDashboard from './pages/AuthorDashboard';
import ReviewerDashboard from './pages/ReviewerDashboard';
import EditorDashboard from './pages/EditorDashboard';
import AuditDashboard from './pages/AuditDashboard';
import BACReport from './pages/BACReport';
import PaperView from './pages/PaperView';
import './App.css';

function App() {
  const [account, setAccount] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // Check if wallet is connected
    const checkWallet = async () => {
      if (window.ethereum) {
        try {
          const accounts = await window.ethereum.request({ method: 'eth_accounts' });
          if (accounts.length > 0) {
            setAccount(accounts[0]);
          }
        } catch (error) {
          console.error('Error checking wallet:', error);
        }
      }
    };

    checkWallet();
  }, []);

  return (
    <Router>
      <div className="App">
        <Navbar account={account} />
        <main className="main-content">
          <Routes>
            <Route path="/login" element={<Login setAccount={setAccount} setUserRole={setUserRole} />} />
            <Route path="/connect" element={<ConnectWallet setAccount={setAccount} />} />
            
            {/* Protected Routes */}
            <Route
              path="/author"
              element={
                <RoleGuard requiredRole="Author" userRole={userRole} account={account}>
                  <AuthorDashboard account={account} />
                </RoleGuard>
              }
            />
            <Route
              path="/reviewer"
              element={
                <RoleGuard requiredRole="Reviewer" userRole={userRole} account={account}>
                  <ReviewerDashboard account={account} />
                </RoleGuard>
              }
            />
            <Route
              path="/editor"
              element={
                <RoleGuard requiredRole="Editor" userRole={userRole} account={account}>
                  <EditorDashboard account={account} />
                </RoleGuard>
              }
            />
            <Route
              path="/audit"
              element={
                <RoleGuard requiredRole="Auditor" userRole={userRole} account={account}>
                  <AuditDashboard account={account} />
                </RoleGuard>
              }
            />
            <Route path="/paper/:paperId" element={<PaperView account={account} />} />
            <Route path="/report/:paperId" element={<BACReport account={account} />} />
            
            <Route path="/" element={<Navigate to="/login" />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
