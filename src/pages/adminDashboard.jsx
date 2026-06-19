import React from 'react'
import { useNavigate } from 'react-router-dom'

function AdminDashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')

  const handleLogout = () => {
    localStorage.removeItem('user')
    navigate('/login')
  }

  return (
    <div style={{ maxWidth: 660, margin: '0 auto', padding: 24 }}>
      <h1>Admin Dashboard</h1>
      <p>Welcome, {user?.name || 'Admin'}.</p>
      <p>Your role is: {user?.role || 'admin'}</p>
      <button onClick={handleLogout}>Logout</button>
    </div>
  )
}

export default AdminDashboard
