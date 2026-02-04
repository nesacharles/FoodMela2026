import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Navigation from '../components/Navigation';
import '../App.css';

const AdminDashboard = () => {
  const [foods, setFoods] = useState([]);
  const [formData, setFormData] = useState({
    food_name: '',
    quantity: '',
    price: '',
    spice_level: 'Mild',
    description: ''
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  const token = localStorage.getItem('access_token');
  const apiUrl = 'http://localhost:8000';

  useEffect(() => {
    fetchAllFoods();
  }, []);

  const fetchAllFoods = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${apiUrl}/food-items/admin/all`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFoods(response.data);
    } catch (error) {
      console.error('Error fetching foods:', error);
      setMessage('Error loading food items');
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAddFood = async (e) => {
    e.preventDefault();
    try {
      const foodPayload = {
        food_name: formData.food_name,
        quantity: parseInt(formData.quantity),
        price: parseFloat(formData.price),
        spice_level: formData.spice_level,
        description: formData.description
      };

      if (isEditing) {
        // Update existing food
        const response = await axios.put(
          `${apiUrl}/food-items/${editingId}`,
          foodPayload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setFoods(foods.map(f => f.food_id === editingId ? response.data : f));
        setMessage('Food item updated successfully!');
        setIsEditing(false);
        setEditingId(null);
      } else {
        // Add new food
        const response = await axios.post(
          `${apiUrl}/food-items/`,
          foodPayload,
          { headers: { Authorization: `Bearer ${token}` } }
        );
        setFoods([...foods, response.data]);
        setMessage('Food item added successfully!');
      }

      setFormData({
        food_name: '',
        quantity: '',
        price: '',
        spice_level: 'Mild',
        description: ''
      });

      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      const errorMsg = error.response?.data?.detail || 'Error adding/updating food item';
      setMessage(errorMsg);
      setTimeout(() => setMessage(''), 3000);
    }
  };

  const handleEditFood = (food) => {
    setFormData({
      food_name: food.food_name,
      quantity: food.quantity.toString(),
      price: food.price.toString(),
      spice_level: food.spice_level,
      description: food.description
    });
    setIsEditing(true);
    setEditingId(food.food_id);
    window.scrollTo(0, 0);
  };

  const handleDeleteFood = async (foodId) => {
    if (window.confirm('Are you sure you want to delete this food item?')) {
      try {
        await axios.delete(`${apiUrl}/food-items/${foodId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setFoods(foods.filter(f => f.food_id !== foodId));
        setMessage('Food item deleted successfully!');
        setTimeout(() => setMessage(''), 3000);
      } catch (error) {
        setMessage('Error deleting food item');
        setTimeout(() => setMessage(''), 3000);
      }
    }
  };

  const handleCancel = () => {
    setFormData({
      food_name: '',
      quantity: '',
      price: '',
      spice_level: 'Mild',
      description: ''
    });
    setIsEditing(false);
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Admin Dashboard</h1>
          <p className="text-gray-600">Manage food items inventory</p>
        </div>

        {/* Message Alert */}
        {message && (
          <div className={`mb-6 p-4 rounded-lg ${message.includes('Error') ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
            {message}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Add/Edit Food Form */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-6 border-l-4 border-facebook-blue sticky top-24">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">
                {isEditing ? 'Edit Food Item' : 'Add New Food Item'}
              </h2>

              <form onSubmit={handleAddFood}>
                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">Food Name</label>
                  <input
                    type="text"
                    name="food_name"
                    value={formData.food_name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-facebook-blue"
                    placeholder="Enter food name"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    required
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-facebook-blue"
                    placeholder="Enter quantity"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                    step="0.01"
                    min="0"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-facebook-blue"
                    placeholder="Enter price"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-gray-700 font-semibold mb-2">Spice Level</label>
                  <select
                    name="spice_level"
                    value={formData.spice_level}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-facebook-blue"
                  >
                    <option value="Mild">Mild</option>
                    <option value="Medium">Medium</option>
                    <option value="Hot">Hot</option>
                    <option value="Extra Hot">Extra Hot</option>
                  </select>
                </div>

                <div className="mb-6">
                  <label className="block text-gray-700 font-semibold mb-2">Description</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-facebook-blue"
                    placeholder="Enter description"
                    rows="3"
                  />
                </div>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 bg-facebook-blue text-white font-bold py-2 px-4 rounded-lg hover:bg-facebook-blue-dark transition duration-300"
                  >
                    {isEditing ? 'Update Food' : 'Add Food'}
                  </button>
                  {isEditing && (
                    <button
                      type="button"
                      onClick={handleCancel}
                      className="flex-1 bg-gray-300 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-400 transition duration-300"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Food Items List */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Food Inventory</h2>

              {loading ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin">
                    <div className="h-8 w-8 border-4 border-facebook-blue border-t-transparent rounded-full"></div>
                  </div>
                  <p className="mt-2 text-gray-600">Loading food items...</p>
                </div>
              ) : foods.length === 0 ? (
                <p className="text-center text-gray-600 py-8">No food items yet. Add your first one!</p>
              ) : (
                <div className="space-y-4">
                  {foods.map(food => (
                    <div
                      key={food.food_id}
                      className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition duration-300"
                    >
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h3 className="text-lg font-bold text-gray-800">{food.food_name}</h3>
                          <p className="text-sm text-gray-600">{food.description}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-facebook-blue">₹{parseFloat(food.price).toFixed(2)}</p>
                          <p className="text-xs text-gray-500">{food.spice_level}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 mb-4 bg-gray-50 p-3 rounded">
                        <div>
                          <p className="text-xs text-gray-600">Total Qty</p>
                          <p className="text-lg font-bold text-gray-800">{food.quantity}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Ordered</p>
                          <p className="text-lg font-bold text-orange-600">{food.ordered_quantity}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Available</p>
                          <p className={`text-lg font-bold ${food.available_quantity > 0 ? 'text-green-600' : 'text-red-600'}`}>
                            {food.available_quantity}
                          </p>
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEditFood(food)}
                          className="flex-1 bg-facebook-blue text-white py-2 px-4 rounded-lg hover:bg-facebook-blue-dark transition duration-300 text-sm font-semibold"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDeleteFood(food.food_id)}
                          className="flex-1 bg-red-500 text-white py-2 px-4 rounded-lg hover:bg-red-600 transition duration-300 text-sm font-semibold"
                        >
                          Delete
                        </button>
                      </div>

                      {!food.is_available && (
                        <div className="mt-3 bg-yellow-50 border border-yellow-300 text-yellow-800 px-3 py-2 rounded text-sm">
                          ⚠️ Currently unavailable (out of stock)
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
