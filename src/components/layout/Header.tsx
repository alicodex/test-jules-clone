import React from 'react';
import Link from 'next/link';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        {/* Jules Logo */}
        <div className="flex items-center">
          <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center mr-2">
            <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-600 rounded-sm relative">
              <div className="absolute inset-1 bg-purple-300 rounded-sm"></div>
              <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-80"></div>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center space-x-3">
          <Link href="#pricing" className="px-4 py-2 bg-cyan-500 text-white rounded-lg font-medium hover:bg-cyan-600 transition-colors flex items-center">
            <span className="mr-2">↓</span>
            Plans
          </Link>
          <a href="https://jules.google/" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors">
            Try Jules
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
