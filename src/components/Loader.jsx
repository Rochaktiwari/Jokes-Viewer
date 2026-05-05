import React from 'react';

const Loader = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="relative flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin"></div>
        <div className="absolute w-8 h-8 bg-primary-100 rounded-full animate-pulse"></div>
      </div>
      <p className="text-slate-500 font-medium animate-pulse">Fetching something funny...</p>
    </div>
  );
};

export default Loader;
