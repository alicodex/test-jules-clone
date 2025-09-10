import React from 'react';

const PixelArtSection = () => {
  return (
    <section className="py-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center items-center space-x-16">
          {/* Character 1 - Person at Computer */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 relative">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                {/* Computer */}
                <rect x="20" y="35" width="24" height="18" fill="#4A90E2" />
                <rect x="22" y="37" width="20" height="14" fill="#87CEEB" />
                {/* Person */}
                <rect x="8" y="25" width="12" height="8" fill="#FFB6C1" />
                <rect x="10" y="20" width="8" height="8" fill="#FFB6C1" />
                <rect x="12" y="22" width="4" height="4" fill="#8B4513" />
                <rect x="6" y="33" width="16" height="12" fill="#FFD700" />
                <rect x="4" y="45" width="8" height="12" fill="#FFB6C1" />
                <rect x="14" y="45" width="8" height="12" fill="#FFB6C1" />
              </svg>
            </div>
          </div>

          {/* Character 2 - Person on Bike */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 relative">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                {/* Bike wheels */}
                <circle cx="15" cy="45" r="8" fill="#4A90E2" stroke="#333" strokeWidth="2" />
                <circle cx="45" cy="45" r="8" fill="#4A90E2" stroke="#333" strokeWidth="2" />
                {/* Bike frame */}
                <line x1="15" y1="45" x2="30" y2="30" stroke="#4A90E2" strokeWidth="3" />
                <line x1="30" y1="30" x2="45" y2="45" stroke="#4A90E2" strokeWidth="3" />
                <line x1="30" y1="30" x2="30" y2="20" stroke="#4A90E2" strokeWidth="3" />
                {/* Person */}
                <rect x="26" y="15" width="8" height="8" fill="#FFB6C1" />
                <rect x="28" y="17" width="4" height="4" fill="#8B4513" />
                <rect x="24" y="23" width="12" height="8" fill="#FFD700" />
                <rect x="22" y="31" width="8" height="12" fill="#FFB6C1" />
                <rect x="32" y="31" width="8" height="12" fill="#FFB6C1" />
                {/* Hat */}
                <rect x="25" y="12" width="10" height="4" fill="#FFD700" />
              </svg>
            </div>
          </div>

          {/* Character 3 - Person with Tools */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 relative">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                {/* Person */}
                <rect x="26" y="15" width="12" height="8" fill="#FFB6C1" />
                <rect x="28" y="17" width="8" height="6" fill="#8B4513" />
                <rect x="24" y="23" width="16" height="12" fill="#9370DB" />
                <rect x="22" y="35" width="8" height="16" fill="#FFB6C1" />
                <rect x="34" y="35" width="8" height="16" fill="#FFB6C1" />
                <rect x="20" y="51" width="8" height="8" fill="#8B4513" />
                <rect x="36" y="51" width="8" height="8" fill="#8B4513" />
                {/* Tools */}
                <rect x="12" y="25" width="8" height="3" fill="#FFD700" />
                <rect x="44" y="25" width="8" height="3" fill="#4A90E2" />
                {/* Hat */}
                <rect x="25" y="12" width="14" height="4" fill="#9370DB" />
              </svg>
            </div>
          </div>

          {/* Character 4 - Person at Desk */}
          <div className="flex flex-col items-center">
            <div className="w-24 h-24 relative">
              <svg viewBox="0 0 64 64" className="w-full h-full">
                {/* Desk */}
                <rect x="15" y="40" width="34" height="4" fill="#8B4513" />
                <rect x="15" y="44" width="4" height="16" fill="#8B4513" />
                <rect x="45" y="44" width="4" height="16" fill="#8B4513" />
                {/* Person */}
                <rect x="26" y="20" width="12" height="8" fill="#FFB6C1" />
                <rect x="28" y="22" width="8" height="6" fill="#8B4513" />
                <rect x="24" y="28" width="16" height="12" fill="#FF69B4" />
                <rect x="22" y="40" width="8" height="12" fill="#FFB6C1" />
                <rect x="34" y="40" width="8" height="12" fill="#FFB6C1" />
                {/* Computer on desk */}
                <rect x="30" y="35" width="12" height="8" fill="#4A90E2" />
                <rect x="32" y="37" width="8" height="5" fill="#87CEEB" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PixelArtSection;
