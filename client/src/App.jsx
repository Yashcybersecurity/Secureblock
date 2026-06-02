import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './pages/Login'
import AuthorDashboard from './pages/AuthorDashboard'
import ReviewerDashboard from './pages/ReviewerDashboard'
import EditorDashboard from './pages/EditorDashboard'
import AuditDashboard from './pages/AuditDashboard'
import BACReport from './pages/BACReport'
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/author" element={<AuthorDashboard />} />
        <Route path="/reviewer" element={<ReviewerDashboard />} />
        <Route path="/editor" element={<EditorDashboard />} />
        <Route path="/auditor" element={<AuditDashboard />} />
        <Route path="/bac" element={<BACReport />} />
      </Routes>
    </BrowserRouter>
  )
}
export default App
