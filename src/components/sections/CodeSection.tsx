import React from 'react';

const CodeSection = () => {
  return (
    <section className="py-16 px-6 relative">
      <div className="max-w-6xl mx-auto">
        {/* Code Block */}
        <div className="bg-gray-900 rounded-lg border border-purple-500/30 p-6 font-mono text-sm overflow-x-auto">
          <div className="flex items-center mb-4">
            <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>
          
          <div className="text-gray-300">
            <div className="flex">
              <div className="text-gray-500 select-none mr-4 text-right">
                {Array.from({ length: 35 }, (_, i) => (
                  <div key={i + 1}>{i + 1}</div>
                ))}
              </div>
              <div className="flex-1">
                <div className="text-gray-500">// Objective: Change UserOnboarding to use a state machine for steps</div>
                <div>&nbsp;</div>
                <div><span className="text-blue-400">class</span> <span className="text-yellow-300">UserOnboarding</span> {'{'}</div>
                <div>&nbsp;&nbsp;<span className="text-blue-400">constructor</span>(<span className="text-orange-300">user</span>) {'{'}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">this</span>.<span className="text-cyan-300">user</span> = <span className="text-orange-300">user</span>;</div>
                <div>&nbsp;</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">this</span>.<span className="text-cyan-300">steps</span> = {'{'}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-green-300">welcome</span>: {'{'} <span className="text-cyan-300">next</span>: <span className="text-green-400">'profile_setup'</span> {'}'},</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-green-300">profile_setup</span>: {'{'} <span className="text-cyan-300">next</span>: <span className="text-green-400">'preferences'</span> {'}'},</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-green-300">preferences</span>: {'{'}</div>
                <div>&nbsp;</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">this</span>.<span className="text-cyan-300">currentStep</span> = <span className="text-orange-300">0</span>;</div>
                <div>&nbsp;&nbsp;{'}'}</div>
                <div>&nbsp;</div>
                <div>&nbsp;&nbsp;<span className="text-blue-400">async</span> <span className="text-yellow-300">nextStep</span>() {'{'}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">if</span> (<span className="text-purple-400">this</span>.<span className="text-cyan-300">currentStep</span> &lt; <span className="text-purple-400">this</span>.<span className="text-cyan-300">steps</span>.<span className="text-cyan-300">length</span> <span className="text-pink-400">-1</span>) {'{'}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-purple-400">this</span>.<span className="text-cyan-300">currentStep</span>++;</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-gray-500">// TODO: Trigger analytics</span></div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">return</span> <span className="text-purple-400">this</span>.<span className="text-cyan-300">steps</span>[<span className="text-purple-400">this</span>.<span className="text-cyan-300">currentStep</span>];</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;{'}'}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-blue-400">return</span> <span className="text-green-400">"done"</span>;</div>
                <div>&nbsp;&nbsp;{'}'}</div>
                <div>&nbsp;</div>
                <div>&nbsp;&nbsp;<span className="text-gray-500">// Old method - to be removed</span></div>
                <div>&nbsp;&nbsp;<span className="text-yellow-300">legacyNotification</span>() {'{'}</div>
                <div>&nbsp;&nbsp;&nbsp;&nbsp;<span className="text-yellow-300">alert</span>(<span className="text-green-400">"Welcome aboard, "</span> + <span className="text-purple-400">this</span>.<span className="text-cyan-300">user</span>.<span className="text-cyan-300">name</span>);</div>
                <div>&nbsp;&nbsp;{'}'}</div>
                <div>{'}'}</div>
                <div>&nbsp;</div>
                <div><span className="text-blue-400">const</span> <span className="text-cyan-300">newUser</span> = {'{'} <span className="text-green-300">name</span>: <span className="text-green-400">"David"</span>, <span className="text-green-300">id</span>: <span className="text-green-400">"usr_123"</span> {'}'};</div>
                <div><span className="text-blue-400">const</span> <span className="text-cyan-300">onboardingProcess</span> = <span className="text-blue-400">new</span> <span className="text-yellow-300">UserOnboarding</span>(<span className="text-cyan-300">newUser</span>);</div>
                <div>&nbsp;</div>
                <div><span className="text-cyan-300">onboardingProcess</span>.<span className="text-yellow-300">nextStep</span>();</div>
                <div><span className="text-gray-500">// onboardingProcess.legacyNotification(); // Commented out</span></div>
              </div>
            </div>
          </div>
        </div>

        {/* Jules Avatar */}
        <div className="flex justify-center mt-8">
          <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-400 to-purple-600 rounded-sm relative">
              <div className="absolute inset-1 bg-purple-300 rounded-sm"></div>
              <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-80"></div>
            </div>
          </div>
        </div>

        {/* Right Side Panel */}
        <div className="absolute right-8 top-1/2 transform -translate-y-1/2 bg-gray-800 rounded-lg p-4 border border-purple-500/30 max-w-xs hidden lg:block">
          <div className="flex items-center mb-3">
            <div className="w-8 h-8 bg-purple-600 rounded-full flex items-center justify-center mr-3">
              <span className="text-white text-sm">😞</span>
            </div>
            <div>
              <div className="text-white font-medium">Jules does coding tasks you</div>
              <div className="text-white font-medium">don't want to do.</div>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="bg-pink-500 text-white px-3 py-1 rounded text-sm">Bug Fixing</div>
            <div className="bg-cyan-500 text-white px-3 py-1 rounded text-sm">Version Bump</div>
            <div className="bg-yellow-500 text-black px-3 py-1 rounded text-sm">Tests</div>
            <div className="bg-purple-500 text-white px-3 py-1 rounded text-sm">Fixing Jed's Code</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CodeSection;
