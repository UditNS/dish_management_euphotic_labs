import React from 'react';

const DashboardStats = ({ dishes }) => {
  const totalDishes = dishes.length;
  const publishedDishes = dishes.filter(d => d.isPublished).length;
  const unpublishedDishes = dishes.filter(d => !d.isPublished).length;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20">
        <div className="text-3xl font-bold text-white mb-1">
          {totalDishes}
        </div>
        <div className="text-purple-200">Total Dishes</div>
      </div>
      <div className="bg-green-500/20 backdrop-blur-lg rounded-xl p-6 border border-green-500/30">
        <div className="text-3xl font-bold text-white mb-1">
          {publishedDishes}
        </div>
        <div className="text-green-200">Published</div>
      </div>
      <div className="bg-orange-500/20 backdrop-blur-lg rounded-xl p-6 border border-orange-500/30">
        <div className="text-3xl font-bold text-white mb-1">
          {unpublishedDishes}
        </div>
        <div className="text-orange-200">Unpublished</div>
      </div>
    </div>
  );
};

export default DashboardStats;