import React, { memo } from 'react';
import { useMenu } from '../contexts/MenuContext';

/**
 * High-Performance Ribbon for Universal Mobile Compatibility.
 * Uses GPU acceleration to ensure smooth 120Hz rendering on any device.
 */
export const MovingRibbon: React.FC = memo(() => {
  const { items } = useMenu();
  
  // Filter for 'Legend' items to highlight your best dishes
  const ribbonItems = items.filter(item => item.tags?.includes('Legend'));
  const displayItems = ribbonItems.length > 0 ? ribbonItems : items.slice(0, 6);

  if (displayItems.length === 0) return null;

  // Clean prices from names and descriptions for a professional look
  const stripPrice = (text: string) => {
    if (!text) return '';
    return text.replace(/(?:-\s*)?[$£€]\s*\d+(?:\.\d{1,2})?/g, '').trim();
  };

  return (
    <div className="w-full bg-[#d62828] border-b-4 border-[#fcbf49] shadow-md overflow-hidden relative flex items-center h-10 md:h-12 group z-40">
      {/* Rendering Logic: 
          - 'will-change-transform' prepares the phone's GPU
          - 'displayItems' are repeated to ensure a seamless infinite loop
      */}
      <div 
        className="flex items-center animate-menu-ticker will-change-transform" 
        style={{ width: 'max-content' }}
      >
        {[...displayItems, ...displayItems, ...displayItems, ...displayItems].map((item, idx) => (
          <div key={`${item.id}-${idx}`} className="flex items-center whitespace-nowrap px-8 text-white">
            <i className="fas fa-fire text-[#fcbf49] mr-3"></i>
            
            {/* Food Name */}
            <span className="font-display font-black uppercase text-xs md:text-sm">
              {stripPrice(item.name)}
            </span>
            
            {/* FIXED: Gold descriptions now show perfectly on every phone (no 'hidden' class) */}
            <span className="mx-3 text-[#fcbf49] text-[10px] font-bold uppercase tracking-widest inline-block opacity-90">
              — {stripPrice(item.description)} —
            </span>
          </div>
        ))}
      </div>
    </div>
  );
});