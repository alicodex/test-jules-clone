import React from 'react';

const PricingSection = () => {
  return (
    <section id="pricing" className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl text-white font-semibold mb-6">
            Find the Jules plan that fits your workflow
          </h2>
          <p className="text-xl text-gray-300 max-w-4xl mx-auto">
            Jules scales with how you build, from quick fixes to fully async, multi-agent development. 
            Choose the plan that gives you the speed, throughput, and model access you need.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Jules Plan */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-8 border border-purple-500/30">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl text-white font-semibold">Jules</h3>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
                <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6">
              Get started with real coding tasks.
            </p>
            
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-gray-300">
                <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                15 tasks per day
              </li>
              <li className="flex items-center text-gray-300">
                <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                3 concurrent tasks
              </li>
              <li className="flex items-center text-gray-300">
                <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                Powered by Gemini 2.5 Pro
              </li>
            </ul>
          </div>

          {/* Jules Pro Plan */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-8 border border-purple-500/30 relative">
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <span className="bg-purple-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                Pro
              </span>
            </div>
            
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl text-white font-semibold">Jules in Pro</h3>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <div className="w-3 h-3 bg-gray-600 rounded-full"></div>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6">
              For devs who ship daily and want to stay in the flow.
            </p>
            
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-gray-300">
                <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                100 tasks per day, enough to run Jules throughout your coding day
              </li>
              <li className="flex items-center text-gray-300">
                <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                15 concurrent tasks, so you can run multiple threads in parallel
              </li>
              <li className="flex items-center text-gray-300">
                <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                Higher access to the latest models, starting with Gemini 2.5 Pro
              </li>
            </ul>
          </div>

          {/* Jules Ultra Plan */}
          <div className="bg-gray-900/80 backdrop-blur-sm rounded-lg p-8 border border-purple-500/30">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl text-white font-semibold">Jules in Ultra</h3>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
              </div>
            </div>
            
            <p className="text-gray-300 mb-6">
              For builders who run agents at scale.
            </p>
            
            <ul className="space-y-3 mb-8">
              <li className="flex items-center text-gray-300">
                <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                300 tasks per day to handle the most demanding development cycles
              </li>
              <li className="flex items-center text-gray-300">
                <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                60 concurrent tasks, built for massively parallel workflows
              </li>
              <li className="flex items-center text-gray-300">
                <span className="w-2 h-2 bg-white rounded-full mr-3"></span>
                Priority access to the latest models, starting with Gemini 2.5 Pro
              </li>
            </ul>
          </div>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mt-16">
          <button className="px-8 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors">
            Try Jules
          </button>
          <button className="px-8 py-3 bg-white text-black rounded-lg font-medium hover:bg-gray-100 transition-colors">
            Documentation
          </button>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
