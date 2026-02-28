import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`relative ${className}`}>
      <svg 
        viewBox="0 0 200 160" 
        className="w-full h-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Icons Layer: Flame, Chef Hat, Knife */}
        <g transform="translate(0, 5)">
          {/* Flame on Left */}
          <path 
            d="M55 45 Q60 15 70 40 Q80 20 80 45 Q80 55 67 55 Q55 55 55 45 Z" 
            fill="#d62828" 
          />
          <path d="M67 55 L67 75" stroke="#94a3b8" strokeWidth="2.5" strokeLinecap="round" />

          {/* Chef Hat & Mustache in Center */}
          <g transform="translate(85, 10)">
            <path 
              d="M0 30 Q0 0 15 0 Q30 0 30 30 L25 45 L5 45 Z" 
              fill="none" 
              stroke="#fcbf49" 
              strokeWidth="2.5" 
            />
            {/* The Mustache Face Detail */}
            <path d="M4 52 Q15 45 26 52" fill="none" stroke="#fcbf49" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M2 45 Q2 65 15 65 Q28 65 28 45" fill="none" stroke="#fcbf49" strokeWidth="1.5" />
          </g>

          {/* Knife on Right */}
          <path 
            d="M135 40 L135 70 L142 70 L142 45 Q142 38 135 40" 
            fill="#94a3b8" 
          />
        </g>

        {/* The Grey Ribbon / Banner */}
        <g transform="translate(0, 5)">
          <rect x="20" y="75" width="160" height="28" fill="#d1d5db" />
          {/* Ribbon Tail Ends */}
          <path d="M20 75 L10 89 L20 103 Z" fill="#9ca3af" />
          <path d="M180 75 L190 89 L180 103 Z" fill="#9ca3af" />
          
          {/* Thin Gold Banner Borders */}
          <line x1="20" y1="75" x2="180" y2="75" stroke="#fcbf49" strokeWidth="2" />
          <line x1="20" y1="103" x2="180" y2="103" stroke="#fcbf49" strokeWidth="2" />

          {/* Banner Text */}
          <text 
            x="100" y="93" 
            textAnchor="middle" 
            fontSize="12" 
            fontWeight="900" 
            fontFamily="sans-serif" 
            fill="#1f2937"
            style={{ textTransform: 'uppercase', letterSpacing: '0.5px' }}
          >
            Stockmen's Truck Stop
          </text>
        </g>

        {/* XDINNER Brand Text */}
        <text 
          x="100" y="138" 
          textAnchor="middle" 
          fontSize="36" 
          fontWeight="900" 
          fontFamily="sans-serif" 
          fill="#d62828"
          style={{ letterSpacing: '-1.5px' }}
        >
          XDINNER
        </text>
        
        {/* Bottom Navy Accent Line */}
        <line x1="65" y1="148" x2="135" y2="148" stroke="#003049" strokeWidth="3.5" strokeLinecap="round" />
      </svg>
    </div>
  );
};