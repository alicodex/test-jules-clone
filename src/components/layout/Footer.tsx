import React from 'react';

const Footer = () => {
  return (
    <footer className="py-16 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Main CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
          <button className="px-8 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors text-lg">
            Try Jules
          </button>
          <button className="px-8 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-100 transition-colors text-lg">
            Documentation
          </button>
        </div>

        {/* Footer Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-gray-400">
          <div className="flex items-center">
            <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
            </svg>
            <span className="font-medium">Google Labs</span>
          </div>
          
          <div className="flex items-center space-x-6">
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>

        {/* Background Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
          <div className="w-full h-full" style={{
            backgroundImage: `repeating-linear-gradient(
              90deg,
              transparent,
              transparent 20px,
              rgba(147, 51, 234, 0.1) 20px,
              rgba(147, 51, 234, 0.1) 40px
            )`
          }}></div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
