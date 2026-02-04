import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Login from './pages/Login'
import Register from './pages/Register'
import FoodMenu from './pages/FoodMenu'
import Orders from './pages/Orders'
import Profile from './pages/Profile'
import Cart from './pages/Cart'
import AdminDashboard from './pages/AdminDashboard'
import Navigation from './components/Navigation'
import { CartProvider } from './context/CartContext'
import './App.css'

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('access_token')
    const storedUser = localStorage.getItem('user')
    
    if (token && storedUser) {
      setIsAuthenticated(true)
      const userData = JSON.parse(storedUser)
      setUser(userData)
    }
    setLoading(false)
  }, [])

  const handleLogin = (token, user) => {
    localStorage.setItem('access_token', token)
    localStorage.setItem('user', JSON.stringify(user))
    setIsAuthenticated(true)
    setUser(user)
  }

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('user')
    setIsAuthenticated(false)
    setUser(null)
  }

  if (loading) {
    return <div className="flex items-center justify-center h-screen bg-facebook-light">
      <div className="text-2xl font-bold text-facebook-blue">Loading...</div>
    </div>
  }

  // Check if user is admin (role_id = 1)
  const isAdmin = user?.role_id === 1

  return (
    <CartProvider>
      <Router>
        <div className="min-h-screen bg-facebook-light">
          {isAuthenticated && <Navigation user={user} onLogout={handleLogout} />}
          
          <Routes>
            {!isAuthenticated ? (
              <>
                <Route path="/login" element={<Login onLogin={handleLogin} />} />
                <Route path="/register" element={<Register onLogin={handleLogin} />} />
                <Route path="*" element={<Navigate to="/login" />} />
              </>
            ) : (
              <>
                {isAdmin ? (
                  <>
                    <Route path="/admin" element={<AdminDashboard user={user} />} />
                    <Route path="/orders" element={<Orders user={user} />} />
                    <Route path="/profile" element={<Profile user={user} />} />
                    <Route path="*" element={<Navigate to="/admin" />} />
                  </>
                ) : (
                  <>
                    <Route path="/menu" element={<FoodMenu user={user} />} />
                    <Route path="/orders" element={<Orders user={user} />} />
                    <Route path="/profile" element={<Profile user={user} />} />
                    <Route path="/cart" element={<Cart user={user} />} />
                    <Route path="*" element={<Navigate to="/menu" />} />
                  </>
                )}
              </>
            )}
          </Routes>
        </div>
      </Router>
    </CartProvider>
  )
}

export default App
