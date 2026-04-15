import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './components/Login'
import Dashboard from './components/Dashboard'
import Purchases from './components/Purchases'
import Transfers from './components/Transfers'
import Assignments from './components/Assignments'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route path="/dashboard" element={
          <ProtectedRoute><Dashboard /></ProtectedRoute>
        } />

        <Route path="/purchases" element={
          <ProtectedRoute><Purchases /></ProtectedRoute>
        } />

        <Route path="/transfers" element={
          <ProtectedRoute><Transfers /></ProtectedRoute>
        } />

        <Route path="/assignments" element={
          <ProtectedRoute><Assignments /></ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App