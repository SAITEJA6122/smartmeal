import React from 'react';

const Loader = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-white/80 backdrop-blur-sm fixed inset-0 z-50 transition-all">
      <div className="relative">
        <div className="animate-spin rounded-full h-24 w-24 border-8 border-orange-100 border-t-orange-600 shadow-xl"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-orange-600 font-black text-xs uppercase tracking-widest animate-pulse">
            Smart
          </span>
        </div>
      </div>
    </div>
  );
};

export default Loader;
