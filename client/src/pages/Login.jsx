import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [account, setAccount] = useState(null)
  const [role, setRole] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const connectWallet = async () => {
    try {
      setLoading(true)
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' })
      setAccount(accounts[0])
    } catch (error) {
      console.error('Wallet connection failed:', error)
      alert('Failed to connect wallet')
    } finally {
      setLoading(false)
    }
  }

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole)
  }

  const handleLogin = () => {
    if (!account) {
      alert('Please connect your wallet first')
      return
    }
    if (!role) {
      alert('Please select a role')
      return
    }
    
    localStorage.setItem('userAccount', account)
    localStorage.setItem('userRole', role)
    
    const routes = {
      'Author': '/author',
      'Reviewer': '/reviewer',
      'Editor': '/editor',
      'Auditor': '/auditor'
    }
    navigate(routes[role])
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md p-8">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">ZPK Review</h1>
          <p className="text-gray-600">Anonymous Peer Review System</p>
        </div>

        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            Step 1: Connect Wallet
          </label>
          {account ? (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <p className="text-green-800 font-mono text-sm truncate">
                {account.slice(0, 6)}...{account.slice(-4)}
              </p>
              <p className="text-green-600 text-xs mt-1">✓ Connected</p>
            </div>
          ) : (
            <button
              onClick={connectWallet}
              disabled={loading}
              className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
            >
              {loading ? 'Connecting...' : 'Connect MetaMask'}
            </button>
          )}
        </div>

        <div className="mb-8">
          <label className="block text-sm font-semibold text-gray-700 mb-4">
            Step 2: Select Your Role
          </label>
          <div className="grid grid-cols-2 gap-3">
            {['Author', 'Reviewer', 'Editor', 'Auditor'].map((r) => (
              <button
                key={r}
                onClick={() => handleRoleSelect(r)}
                className={`p-4 rounded-lg border-2 transition font-semibold ${
                  role === r
                    ? 'border-indigo-600 bg-indigo-50 text-indigo-700'
                    : 'border-gray-200 bg-gray-50 text-gray-700 hover:border-indigo-300'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleLogin}
          disabled={!account || !role || loading}
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50"
        >
          Enter Dashboard
        </button>

        <div className="mt-8 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-800">
            <strong>New user?</strong> You'll be registered in the system upon first login.
          </p>
        </div>
      </div>
    </div>
  )
}
