import React from 'react';

// Renders the rings of a spiral notebook binding.
// Creates a seamless vector look down the seam of the calendar.
export default function SpiralBinding({ count = 15 }) {
  const rings = Array.from({ length: count });

  return (
    <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 sm:w-16 flex flex-col justify-between py-4 z-40 pointer-events-none drop-shadow-md">
      {rings.map((_, i) => (
        <div key={i} className="flex justify-center items-center w-full h-4 sm:h-6">
          {/* A single spiral ring */}
          <svg width="100%" height="100%" viewBox="0 0 40 20" preserveAspectRatio="none">
            {/* The wire loop */}
            <path 
              d="M 10,10 C 10,-5 30,-5 30,10 C 30,25 10,25 10,10" 
              fill="none" 
              stroke="url(#metal)" 
              strokeWidth="4" 
              strokeLinecap="round" 
            />
            {/* Left hole */}
            <ellipse cx="6" cy="10" rx="3" ry="5" fill="#222" />
            {/* Right hole */}
            <ellipse cx="34" cy="10" rx="3" ry="5" fill="#222" />
            
            <defs>
              <linearGradient id="metal" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#fff" />
                <stop offset="20%" stopColor="#888" />
                <stop offset="50%" stopColor="#eee" />
                <stop offset="80%" stopColor="#555" />
                <stop offset="100%" stopColor="#222" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      ))}
    </div>
  );
}
