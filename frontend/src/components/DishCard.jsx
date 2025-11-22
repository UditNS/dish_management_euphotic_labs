import React from 'react';
import { RefreshCw, Eye, EyeOff } from 'lucide-react';

const DishCard = ({ dish, onToggle, loading }) => {
  const handleToggle = () => {
    onToggle(dish.dishId);
  };

  return (
    <div className="bg-white/10 backdrop-blur-lg rounded-xl overflow-hidden border border-white/20 hover:border-purple-400/50 transition-all duration-300 hover:transform hover:scale-105">
      {/* Image */}
      <div className="relative h-48 overflow-hidden bg-slate-800">
        <img
          src={dish.imageUrl}
          alt={dish.dishName}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop';
          }}
        />
        {/* Status Badge */}
        <div
          className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-semibold ${
            dish.isPublished
              ? 'bg-green-500 text-white'
              : 'bg-orange-500 text-white'
          }`}
        >
          {dish.isPublished ? 'Published' : 'Unpublished'}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-lg font-semibold text-white mb-3">
          {dish.dishName}
        </h3>
        <p className="text-sm text-purple-200 mb-3">ID: {dish.dishId}</p>

        {/* Toggle Button */}
        <button
          onClick={handleToggle}
          disabled={loading}
          className={`w-full py-2.5 px-4 rounded-lg font-medium transition-all duration-200 flex items-center justify-center gap-2 ${
            dish.isPublished
              ? 'bg-orange-500 hover:bg-orange-600 text-white'
              : 'bg-green-500 hover:bg-green-600 text-white'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {loading ? (
            <RefreshCw className="w-4 h-4 animate-spin" />
          ) : dish.isPublished ? (
            <>
              <EyeOff className="w-4 h-4" />
              Unpublish
            </>
          ) : (
            <>
              <Eye className="w-4 h-4" />
              Publish
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default DishCard;