import React from 'react';

const FeaturesSection = () => {
  return (
    <section className="py-32 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-20">
          <div className="grid grid-cols-20 gap-1 h-full">
            {Array.from({ length: 400 }, (_, i) => (
              <div key={i} className="w-2 h-2 bg-purple-400 rounded-full opacity-30"></div>
            ))}
          </div>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 relative z-10">
          {/* GitHub Integration Card */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                <svg className="w-5 h-5" fill="black" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
              <h3 className="text-white text-lg font-semibold">GitHub Integration</h3>
            </div>
            <p className="text-gray-300">
              Jules imports your repos, branches changes, and helps you create a PR.
            </p>
          </div>

          {/* Test Suite Card */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-cyan-500 rounded-full flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                </svg>
              </div>
              <h3 className="text-white text-lg font-semibold">Test Suite</h3>
            </div>
            <p className="text-gray-300">
              Jules will run existing tests, or create new ones.
            </p>
          </div>

          {/* Virtual Machine Card */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-yellow-500 rounded-full flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-1 9H9V9h10v2zm-4 4H9v-2h6v2zm4-8H9V5h10v2z"/>
                </svg>
              </div>
              <h3 className="text-white text-lg font-semibold">Virtual Machine</h3>
            </div>
            <p className="text-gray-300">
              Jules clones your code in a Cloud VM and verifies the changes work.
            </p>
          </div>

          {/* Shows Work Card */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-6 border border-purple-500/30">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center mr-3">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                </svg>
              </div>
              <h3 className="text-white text-lg font-semibold">Shows Work</h3>
            </div>
            <p className="text-gray-300">
              Jules will show you its plan, provide reasoning, and give a diff of changes.
            </p>
          </div>
        </div>

        {/* Large Jules Logo in Center */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="text-9xl font-bold text-purple-600/30 select-none">
            Jules
          </div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 right-20 w-4 h-4 bg-purple-500 rounded-full"></div>
        <div className="absolute bottom-20 left-20 w-6 h-6 bg-cyan-500 rounded-full"></div>
        <div className="absolute top-1/2 left-10 w-3 h-3 bg-yellow-500 rounded-full"></div>
        <div className="absolute bottom-1/3 right-10 w-5 h-5 bg-pink-500 rounded-full"></div>
      </div>
    </section>
  );
};

export default FeaturesSection;
