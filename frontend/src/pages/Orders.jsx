import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Orders({ user }) {
  const [orders, setOrders] = useState([])
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchOrders()
    fetchStats()
  }, [user])

  const fetchOrders = async () => {
    try {
      setLoading(true)
      const response = await api.get(`/orders/user/${user.user_id}`)
      setOrders(response.data)
    } catch (err) {
      setError('Failed to load orders')
    } finally {
      setLoading(false)
    }
  }

  const fetchStats = async () => {
    try {
      const response = await api.get(`/orders/user/${user.user_id}/stats`)
      setStats(response.data)
    } catch (err) {
      console.error('Failed to load stats')
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-l-4 border-green-500'
      case 'confirmed':
        return 'bg-blue-100 text-blue-800 border-l-4 border-blue-500'
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-l-4 border-yellow-500'
      case 'cancelled':
        return 'bg-red-100 text-red-800 border-l-4 border-red-500'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="bg-facebook-light min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-facebook-blue mb-2">My Orders</h1>
          <p className="text-gray-600">Track your food orders</p>
        </div>

        {/* Statistics Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white rounded-lg shadow p-6 border-t-4 border-facebook-blue">
              <div className="text-gray-600 text-sm font-semibold mb-2">Total Orders</div>
              <div className="text-3xl font-bold text-facebook-blue">{stats.total_orders}</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-t-4 border-facebook-green">
              <div className="text-gray-600 text-sm font-semibold mb-2">Total Spent</div>
              <div className="text-3xl font-bold text-facebook-green">₹{stats.total_spent.toFixed(2)}</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-t-4 border-green-500">
              <div className="text-gray-600 text-sm font-semibold mb-2">Completed</div>
              <div className="text-3xl font-bold text-green-600">{stats.completed_orders}</div>
            </div>
            <div className="bg-white rounded-lg shadow p-6 border-t-4 border-yellow-500">
              <div className="text-gray-600 text-sm font-semibold mb-2">Pending</div>
              <div className="text-3xl font-bold text-yellow-600">{stats.pending_orders}</div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-4 rounded">
            {error}
          </div>
        )}

        {/* Loading State */}
        {loading && (
          <div className="text-center py-12">
            <div className="text-2xl text-facebook-blue">Loading orders...</div>
          </div>
        )}

        {/* Orders List */}
        {!loading && orders.length === 0 && (
          <div className="bg-white rounded-lg shadow p-8 text-center">
            <div className="text-xl text-gray-600 mb-4">📭 No orders yet</div>
            <p className="text-gray-500">Start ordering food from the menu!</p>
          </div>
        )}

        {!loading && orders.length > 0 && (
          <div className="space-y-4">
            {orders.map(order => (
              <div
                key={order.order_id}
                className={`bg-white rounded-lg shadow p-6 ${getStatusColor(order.status)}`}
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                  {/* Order Info */}
                  <div>
                    <h3 className="text-xl font-bold mb-2">Order #{order.order_id}</h3>
                    <div className="space-y-1 text-sm">
                      <p>
                        <span className="font-semibold">Item:</span> {order.food_name}
                      </p>
                      <p>
                        <span className="font-semibold">Quantity:</span> {order.quantity}
                      </p>
                      <p>
                        <span className="font-semibold">Amount:</span> ₹{parseFloat(order.total_price).toFixed(2)}
                      </p>
                      <p>
                        <span className="font-semibold">Date:</span> {new Date(order.order_date).toLocaleDateString('en-IN', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit'
                        })}
                      </p>
                    </div>
                  </div>

                  {/* Status Badge */}
                  <div className="text-right">
                    <span className="inline-block px-4 py-2 rounded-full font-bold text-sm capitalize">
                      {order.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
