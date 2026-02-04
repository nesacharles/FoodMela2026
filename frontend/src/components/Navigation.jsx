import { Link, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import { useCart } from '../context/CartContext'

export default function Navigation({ user, onLogout }) {
  const navigate = useNavigate()
  const [showMenu, setShowMenu] = useState(false)
  const { getTotalItems } = useCart()
  const isAdmin = user?.role_id === 1
  const cartCount = getTotalItems()

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-md border-b-4 border-facebook-blue sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <Link to={isAdmin ? "/admin" : "/menu"} className="flex items-center gap-2">
            <span className="text-3xl">🍽️</span>
            <span className="text-xl font-bold text-facebook-blue hidden sm:inline">Food Mela 2026</span>
            {isAdmin && <span className="text-sm bg-red-500 text-white px-2 py-1 rounded ml-2">ADMIN</span>}
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {isAdmin ? (
              <>
                <Link
                  to="/admin"
                  className="text-gray-700 hover:text-facebook-blue font-semibold transition"
                >
                  📊 Dashboard
                </Link>
                <Link
                  to="/orders"
                  className="text-gray-700 hover:text-facebook-blue font-semibold transition"
                >
                  📦 Orders
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/menu"
                  className="text-gray-700 hover:text-facebook-blue font-semibold transition"
                >
                  🍽️ Menu
                </Link>
                <Link
                  to="/orders"
                  className="text-gray-700 hover:text-facebook-blue font-semibold transition"
                >
                  📦 Orders
                </Link>
                <Link
                  to="/cart"
                  className="relative text-gray-700 hover:text-facebook-blue font-semibold transition"
                >
                  🛒 Cart
                  {cartCount > 0 && (
                    <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </>
            )}
            <Link
              to="/profile"
              className="text-gray-700 hover:text-facebook-blue font-semibold transition"
            >
              👤 Profile
            </Link>
            <button
              onClick={handleLogout}
              className="bg-facebook-blue hover:bg-facebook-blue-dark text-white font-bold py-2 px-4 rounded-lg transition"
            >
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-facebook-blue"
            onClick={() => setShowMenu(!showMenu)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {showMenu && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            {isAdmin ? (
              <>
                <Link
                  to="/admin"
                  className="block py-2 text-gray-700 hover:text-facebook-blue font-semibold"
                  onClick={() => setShowMenu(false)}
                >
                  📊 Dashboard
                </Link>
                <Link
                  to="/orders"
                  className="block py-2 text-gray-700 hover:text-facebook-blue font-semibold"
                  onClick={() => setShowMenu(false)}
                >
                  📦 Orders
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/menu"
                  className="block py-2 text-gray-700 hover:text-facebook-blue font-semibold"
                  onClick={() => setShowMenu(false)}
                >
                  🍽️ Menu
                </Link>
                <Link
                  to="/orders"
                  className="block py-2 text-gray-700 hover:text-facebook-blue font-semibold"
                  onClick={() => setShowMenu(false)}
                >
                  📦 Orders
                </Link>
                <Link
                  to="/cart"
                  className="block py-2 text-gray-700 hover:text-facebook-blue font-semibold relative"
                  onClick={() => setShowMenu(false)}
                >
                  🛒 Cart
                  {cartCount > 0 && (
                    <span className="inline-block ml-2 bg-red-500 text-white text-xs font-bold rounded-full px-2">
                      {cartCount}
                    </span>
                  )}
                </Link>
              </>
            )}
            <Link
              to="/profile"
              className="block py-2 text-gray-700 hover:text-facebook-blue font-semibold"
              onClick={() => setShowMenu(false)}
            >
              👤 Profile
            </Link>
            <button
              onClick={() => {
                handleLogout()
                setShowMenu(false)
              }}
              className="w-full text-left py-2 text-red-500 hover:text-red-700 font-semibold"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  )
}
