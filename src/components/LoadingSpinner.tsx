import React from 'react';

export const LoadingSpinner: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-[#fdfaf5] z-[999] flex flex-col items-center justify-center">
      <div className="relative">
        {/* Outer Ring */}
        <div className="w-20 h-20 border-4 border-[#fcbf49]/20 border-t-[#d62828] rounded-full animate-spin"></div>
        
        {/* Inner Pulsing Icon */}
        <div className="absolute inset-0 flex items-center justify-center">
          <i className="fas fa-utensils text-[#d62828] animate-pulse"></i>
        </div>
      </div>
      
      <h2 className="mt-6 font-display font-black text-[#003049] uppercase tracking-widest animate-bounce">
        Cooking up something fresh...
      </h2>
    </div>
  );
};