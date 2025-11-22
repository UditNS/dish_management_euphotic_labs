import React from "react";
import { RefreshCw } from "lucide-react";

const Header = ({ isConnected }) => {
  return (
    <div className="mb-8 text-center">
      <h1 className="text-4xl font-bold text-white mb-2">
        Dish Management Dashboard
      </h1>
      <p className="text-purple-200">
        Manage and publish your dishes with real-time updates
      </p>
      {isConnected && (
        <div className="mt-4 inline-flex items-center gap-2 bg-green-500/20 text-green-200 px-4 py-2 rounded-full text-sm border border-green-500/30">
          <RefreshCw className="w-4 h-4 animate-spin" />
          Real-time sync active
        </div>
      )}
      {!isConnected && (
        <div className="mt-4 inline-flex items-center gap-2 bg-orange-500/20 text-orange-200 px-4 py-2 rounded-full text-sm border border-orange-500/30">
          Connecting...
        </div>
      )}
    </div>
  );
};

export default Header;
