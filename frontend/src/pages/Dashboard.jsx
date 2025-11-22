import React, { useState, useEffect } from 'react';
import Header from '../components/Header';
import DashboardStats from '../components/DashboardStats';
import DishCard from '../components/DishCard';
import { dishesAPI } from '../services/api';

const Dashboard = () => {
  const [dishes, setDishes] = useState([]);
  const [loading, setLoading] = useState({});
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState(null);

  // Fetch all dishes
  const fetchDishes = async () => {
    try {
      const response = await dishesAPI.getAllDishes();
      setDishes(response.data);
      setError(null);
    } catch (err) {
      setError('Failed to fetch dishes');
      console.error('Error fetching dishes:', err);
    }
  };

  // Toggle publish status
  const handleTogglePublish = async (dishId) => {
    setLoading(prev => ({ ...prev, [dishId]: true }));
    try {
      await dishesAPI.togglePublishStatus(dishId);
      // Update will come through socket
    } catch (err) {
      console.error('Error toggling publish status:', err);
      setError('Failed to update dish status');
      // Refetch to ensure sync
      await fetchDishes();
    } finally {
      setLoading(prev => ({ ...prev, [dishId]: false }));
    }
  };

  useEffect(() => {
    // Initial fetch
    fetchDishes();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-8">
      <div className="max-w-7xl mx-auto">
        <Header isConnected={isConnected} />

        {error && (
          <div className="mb-6 bg-red-500/20 border border-red-500/50 text-red-200 px-4 py-3 rounded-lg">
            {error}
          </div>
        )}

        <DashboardStats dishes={dishes} />

        {/* Dishes Grid */}
        {dishes.length === 0 ? (
          <div className="text-center text-purple-200 py-12">
            <p className="text-xl mb-4">No dishes found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {dishes.map((dish) => (
              <DishCard
                key={dish.dishId}
                dish={dish}
                onToggle={handleTogglePublish}
                loading={loading[dish.dishId]}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;