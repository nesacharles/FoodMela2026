import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import { useCart } from '../context/CartContext'

export default function FoodMenu({ user }) {
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [success, setSuccess] = useState('')
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const { cart, addToCart, removeFromCart } = useCart()
  const navigate = useNavigate()

  useEffect(() => {
    fetchFoods()
  }, [])

  const fetchFoods = async () => {
    try {
      setLoading(true)
      const response = await api.get('/food-items/')
      setFoods(response.data)
    } catch (err) {
      setError('Failed to load food items')
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = (food) => {
    addToCart(food, 1)
    setSuccess(`${food.food_name} added to cart!`)
    setTimeout(() => setSuccess(''), 2000)
  }

  const handleRemoveFromCart = (foodId) => {
    removeFromCart(foodId)
  }

  const cartItem = (foodId) => {
    return cart.find(item => item.food_id === foodId)
  }

  const filteredFoods = foods.filter(food =>
    food.food_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (food.description && food.description.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  return (
    <div className="bg-facebook-light min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-facebook-blue mb-2">Food Menu</h1>
          <p className="text-gray-600">Choose your favorite dishes</p>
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

        {/* Search Bar */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search food items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full max-w-md px-4 py-3 border-2 border-facebook-blue rounded-lg focus:outline-none focus:ring-2 focus:ring-facebook-blue"
          />
        </div>

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="text-2xl text-facebook-blue">Loading food items...</div>
          </div>
        )}

        {/* Food Items Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFoods.map(food => (
              <div
                key={food.food_id}
                className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-200 overflow-hidden border-l-4 border-facebook-blue"
              >
                {/* Card Header */}
                <div className="bg-gradient-to-r from-facebook-blue to-facebook-blue-light p-4">
                  <h3 className="text-xl font-bold text-white">{food.food_name}</h3>
                  <p className="text-facebook-light text-sm">
                    {food.spice_level && `Spice: ${food.spice_level}`}
                  </p>
                </div>

                {/* Card Body */}
                <div className="p-4">
                  {food.description && (
                    <p className="text-gray-600 text-sm mb-4">{food.description}</p>
                  )}

                  {/* Price */}
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-3xl font-bold text-facebook-blue">
                      ₹{parseFloat(food.price).toFixed(2)}
                    </span>
                    {food.available_quantity > 0 ? (
                      <span className="text-sm text-green-600 font-semibold">Available: {food.available_quantity}</span>
                    ) : (
                      <span className="text-sm text-red-600 font-semibold">Out of Stock</span>
                    )}
                  </div>

                  {/* Quantity Control */}
                  {cartItem(food.food_id) && (
                    <div className="mb-4 p-3 bg-facebook-light rounded-lg">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-facebook-blue">
                          In Cart: {cartItem(food.food_id).quantity}
                        </span>
                        <button
                          onClick={() => handleRemoveFromCart(food.food_id)}
                          className="text-red-500 hover:text-red-700 font-semibold"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleAddToCart(food)}
                      disabled={food.available_quantity <= 0}
                      className={`flex-1 font-bold py-2 px-4 rounded-lg transition ${
                        food.available_quantity > 0
                          ? 'bg-facebook-blue hover:bg-facebook-blue-dark text-white'
                          : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      }`}
                    >
                      {food.available_quantity > 0 ? 'Add to Cart' : 'Out of Stock'}
                    </button>
                    {cartItem(food.food_id) && (
                      <button
                        onClick={() => navigate('/cart')}
                        className="flex-1 bg-facebook-green hover:bg-facebook-green-dark text-white font-bold py-2 px-4 rounded-lg transition"
                      >
                        View Cart
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredFoods.length === 0 && (
          <div className="text-center py-12">
            <div className="text-2xl text-gray-600">No food items found</div>
          </div>
        )}
      </div>
    </div>
  )
}
