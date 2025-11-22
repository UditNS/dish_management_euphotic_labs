import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  
  headers: {
    'Content-Type': 'application/json',
  },
});

// Dishes API
export const dishesAPI = {
  // Get all dishes
  getAllDishes: async () => {
    const response = await api.get('/dishes', { withCredentials: true });
    return response.data;
  },

  // Get single dish
  getDishById: async (id) => {
    const response = await api.get(`/dishes/${id}`, { withCredentials: true });
    return response.data;
  },

  // Toggle publish status
  togglePublishStatus: async (id) => {
    const response = await api.patch(`/dishes/${id}/toggle`, { withCredentials: true });
    return response.data;
  },

  // Create dish
  createDish: async (dishData) => {
    const response = await api.post('/dishes', dishData, { withCredentials: true });
    return response.data;
  },

  // Update dish
  updateDish: async (id, dishData) => {
    const response = await api.put(`/dishes/${id}`, dishData, { withCredentials: true });
    return response.data;
  },

  // Delete dish
  deleteDish: async (id) => {
    const response = await api.delete(`/dishes/${id}`, { withCredentials: true });
    return response.data;
  },
};

export default api;