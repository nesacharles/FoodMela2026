import { useState } from 'react'
import { useCart } from '../context/CartContext'
import api from '../services/api'
import { useNavigate } from 'react-router-dom'

export default function Cart({ user }) {
  const { cart, removeFromCart, updateQuantity, clearCart, getTotalPrice } = useCart()
  const [loading, setLoading] = useState(false)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleCheckout = async () => {
    if (cart.length === 0) {
      setError('Cart is empty')
      return
    }

    try {
      setLoading(true)
      setError('')
      setSuccess('')

      // Create orders for each item in cart
      const orderPromises = cart.map(item =>
        api.post(`/orders/?user_id=${user.user_id}`, {
          food_id: item.food_id,
          quantity: item.quantity
        })
      )

      await Promise.all(orderPromises)

      setSuccess('All orders placed successfully!')
      clearCart()

      setTimeout(() => {
        navigate('/orders')
      }, 2000)
    } catch (err) {
      const errorMsg = err.response?.data?.detail || 'Failed to place orders'
      setError(errorMsg)
      setTimeout(() => setError(''), 3000)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-facebook-light min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-facebook-blue mb-2">🛒 Shopping Cart</h1>
          <p className="text-gray-600">Review and checkout your items</p>
        </div>

        {/* Success Message */}
        {success && (
          <div className="bg-green-50 border-l-4 border-green-500 text-green-700 p-4 mb-4 rounded">
            {success}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded">
            {error}
          </div>
        )}

        {cart.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Add some delicious items to get started!</p>
            <button
              onClick={() => navigate('/menu')}
              className="bg-facebook-blue hover:bg-facebook-blue-dark text-white font-bold py-3 px-6 rounded-lg transition"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-md overflow-hidden">
                {cart.map((item, index) => (
                  <div
                    key={item.food_id}
                    className={`p-6 flex items-center justify-between border-b ${
                      index === cart.length - 1 ? 'border-b-0' : ''
                    }`}
                  >
                    {/* Item Info */}
                    <div className="flex-1">
                      <h3 className="text-lg font-bold text-gray-800 mb-2">{item.food_name}</h3>
                      <p className="text-gray-600 text-sm mb-1">
                        {item.spice_level && `Spice: ${item.spice_level}`}
                      </p>
                      {item.description && (
                        <p className="text-gray-600 text-sm">{item.description}</p>
                      )}
                      <p className="text-facebook-blue font-bold mt-2">
                        ₹{parseFloat(item.price).toFixed(2)} each
                      </p>
                    </div>

                    {/* Quantity Control */}
                    <div className="flex items-center gap-4 mx-6">
                      <button
                        onClick={() => updateQuantity(item.food_id, item.quantity - 1)}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-1 px-3 rounded transition"
                      >
                        −
                      </button>
                      <span className="font-bold text-lg w-12 text-center">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.food_id, item.quantity + 1)}
                        className="bg-gray-200 hover:bg-gray-300 text-gray-700 font-bold py-1 px-3 rounded transition"
                      >
                        +
                      </button>
                    </div>

                    {/* Item Total */}
                    <div className="text-right mr-4">
                      <p className="text-sm text-gray-600 mb-1">Subtotal</p>
                      <p className="text-2xl font-bold text-facebook-blue">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeFromCart(item.food_id)}
                      className="text-red-500 hover:text-red-700 font-bold text-xl w-8"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-md p-6 sticky top-24">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>

                {/* Items Count */}
                <div className="flex justify-between mb-4 pb-4 border-b">
                  <span className="text-gray-600">Total Items:</span>
                  <span className="font-semibold">{cart.reduce((t, i) => t + i.quantity, 0)}</span>
                </div>

                {/* Subtotal */}
                <div className="flex justify-between mb-4 pb-4 border-b">
                  <span className="text-gray-600">Subtotal:</span>
                  <span className="font-semibold">₹{getTotalPrice().toFixed(2)}</span>
                </div>

                {/* Tax (10%) */}
                <div className="flex justify-between mb-6 pb-4 border-b">
                  <span className="text-gray-600">Tax (10%):</span>
                  <span className="font-semibold">₹{(getTotalPrice() * 0.1).toFixed(2)}</span>
                </div>

                {/* Total */}
                <div className="flex justify-between mb-8">
                  <span className="text-xl font-bold text-gray-800">Total:</span>
                  <span className="text-2xl font-bold text-facebook-blue">
                    ₹{(getTotalPrice() * 1.1).toFixed(2)}
                  </span>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  disabled={loading || cart.length === 0}
                  className={`w-full font-bold py-3 px-4 rounded-lg transition text-white text-lg ${
                    loading || cart.length === 0
                      ? 'bg-gray-400 cursor-not-allowed'
                      : 'bg-facebook-green hover:bg-facebook-green-dark'
                  }`}
                >
                  {loading ? 'Processing...' : 'Checkout'}
                </button>

                <button
                  onClick={() => navigate('/menu')}
                  className="w-full mt-3 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg transition"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
