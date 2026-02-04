import { useEffect, useState } from 'react'
import api from '../services/api'

export default function Home() {
  const [stats, setStats] = useState(null)

  useEffect(() => {
    api.get('/health')
      .then(res => setStats(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Welcome to Food Mela 2026</h2>
        <p className="text-xl text-gray-600">The ultimate food festival experience</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="text-3xl mb-2">🎉</div>
          <h3 className="text-xl font-bold mb-2">Events</h3>
          <p className="text-gray-600">Explore exciting food events</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="text-3xl mb-2">👨‍🍳</div>
          <h3 className="text-xl font-bold mb-2">Vendors</h3>
          <p className="text-gray-600">Discover amazing food vendors</p>
        </div>
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="text-3xl mb-2">⭐</div>
          <h3 className="text-xl font-bold mb-2">Reviews</h3>
          <p className="text-gray-600">Read community reviews</p>
        </div>
      </div>

      {stats && <div className="text-center text-gray-600">Backend Status: {JSON.stringify(stats)}</div>}
    </div>
  )
}
