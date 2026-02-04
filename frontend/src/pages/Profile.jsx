import { useState, useEffect } from 'react'
import api from '../services/api'

export default function Profile({ user }) {
  const [profileData, setProfileData] = useState(user)
  const [isEditing, setIsEditing] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = async () => {
    setLoading(true)
    setError('')
    setSuccess('')

    try {
      const response = await api.put(`/auth/profile/${user.user_id}`, {
        email_id: profileData.email_id,
        name: profileData.name,
        phone_number: profileData.phone_number || '',
        gender: profileData.gender || ''
      })

      setProfileData(response.data)
      setIsEditing(false)
      setSuccess('Profile updated successfully!')
      localStorage.setItem('user', JSON.stringify(response.data))
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to update profile')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="bg-facebook-light min-h-screen py-8">
      <div className="max-w-2xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-facebook-blue mb-2">My Profile</h1>
          <p className="text-gray-600">Manage your account information</p>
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

        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-facebook-blue">
          {/* Avatar Section */}
          <div className="text-center mb-8">
            <div className="w-24 h-24 bg-gradient-to-br from-facebook-blue to-facebook-blue-light rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-4xl">👤</span>
            </div>
            <h2 className="text-2xl font-bold text-facebook-blue">{profileData.name}</h2>
            <p className="text-gray-600">{profileData.email_id}</p>
          </div>

          {/* Profile Form */}
          <div className="space-y-6">
            {/* Full Name */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={profileData.name}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 border-2 rounded-lg transition ${
                  isEditing
                    ? 'border-facebook-blue focus:outline-none focus:ring-2 focus:ring-facebook-blue'
                    : 'border-gray-200 bg-gray-50'
                }`}
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                name="email_id"
                value={profileData.email_id}
                disabled
                className="w-full px-4 py-2 border-2 border-gray-200 bg-gray-50 rounded-lg"
              />
              <p className="text-xs text-gray-500 mt-1">Email cannot be changed</p>
            </div>

            {/* Phone Number */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Phone Number
              </label>
              <input
                type="tel"
                name="phone_number"
                value={profileData.phone_number || ''}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 border-2 rounded-lg transition ${
                  isEditing
                    ? 'border-facebook-blue focus:outline-none focus:ring-2 focus:ring-facebook-blue'
                    : 'border-gray-200 bg-gray-50'
                }`}
              />
            </div>

            {/* Gender */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Gender
              </label>
              <select
                name="gender"
                value={profileData.gender || ''}
                onChange={handleChange}
                disabled={!isEditing}
                className={`w-full px-4 py-2 border-2 rounded-lg transition ${
                  isEditing
                    ? 'border-facebook-blue focus:outline-none focus:ring-2 focus:ring-facebook-blue'
                    : 'border-gray-200 bg-gray-50'
                }`}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Member Since */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Member Since
              </label>
              <div className="w-full px-4 py-2 border-2 border-gray-200 bg-gray-50 rounded-lg">
                {new Date(profileData.created_at).toLocaleDateString('en-IN', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 flex gap-4">
            {!isEditing ? (
              <button
                onClick={() => setIsEditing(true)}
                className="flex-1 bg-facebook-blue hover:bg-facebook-blue-dark text-white font-bold py-3 px-4 rounded-lg transition"
              >
                Edit Profile
              </button>
            ) : (
              <>
                <button
                  onClick={handleSave}
                  disabled={loading}
                  className="flex-1 bg-facebook-green hover:bg-facebook-green-dark text-white font-bold py-3 px-4 rounded-lg transition disabled:opacity-50"
                >
                  {loading ? 'Saving...' : 'Save Changes'}
                </button>
                <button
                  onClick={() => {
                    setIsEditing(false)
                    setProfileData(user)
                  }}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold py-3 px-4 rounded-lg transition"
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
