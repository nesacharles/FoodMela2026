import { useEffect, useState } from 'react'
import api from '../services/api'

export default function Vendors() {
  const [vendors, setVendors] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/vendors')
      .then(res => setVendors(res.data))
      .catch(err => console.error(err))
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="max-w-7xl mx-auto py-12 px-4">
      <h2 className="text-3xl font-bold text-gray-800 mb-8">Food Vendors</h2>
      
      {loading ? (
        <div className="text-center text-gray-600">Loading vendors...</div>
      ) : vendors.length === 0 ? (
        <div className="text-center text-gray-600">No vendors found</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vendors.map(vendor => (
            <div key={vendor.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2">{vendor.name}</h3>
                <p className="text-gray-600 mb-2">{vendor.cuisine}</p>
                <p className="text-yellow-500 mb-2">⭐ {vendor.rating}</p>
                <p className="text-sm text-gray-500">{vendor.location}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
