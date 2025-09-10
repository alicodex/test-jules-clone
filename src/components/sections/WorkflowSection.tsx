import React from 'react';

const WorkflowSection = () => {
  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="w-full h-full" style={{
            backgroundImage: `repeating-linear-gradient(
              45deg,
              transparent,
              transparent 10px,
              rgba(147, 51, 234, 0.1) 10px,
              rgba(147, 51, 234, 0.1) 20px
            )`
          }}></div>
        </div>

        {/* Step 1 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="order-2 lg:order-1">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-purple-600 rounded-lg flex items-center justify-center mr-4">
                <span className="text-white text-xl font-bold">1</span>
              </div>
            </div>
            <h3 className="text-2xl text-white font-semibold mb-4">
              Select your GitHub repository and branch. Write a detailed prompt for Jules.
            </h3>
            <p className="text-gray-300 mb-6">
              Use the "jules" label in an issue to assign a task directly in GitHub.
            </p>
          </div>
          <div className="order-1 lg:order-2">
            <div className="bg-gray-900 rounded-lg p-6 border border-purple-500/30">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-pink-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-cyan-500 rounded-full"></div>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-gray-400 text-sm">@kathy/flipdisc</span>
                  <select className="bg-gray-800 text-white px-3 py-1 rounded text-sm">
                    <option>main</option>
                  </select>
                </div>
              </div>
              <div className="bg-gray-800 rounded p-4">
                <p className="text-white text-sm">
                  Can you bump the version of next.js to v15 and convert the project to use app directory?
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Step 2 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-yellow-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-black text-xl font-bold">2</span>
              </div>
            </div>
            <h3 className="text-2xl text-white font-semibold mb-4">
              Jules fetches your repository, clones it to a Cloud VM, and develops a plan utilizing the latest{' '}
              <span className="underline decoration-cyan-400">Gemini 2.5 Pro model</span>.
            </h3>
          </div>
          <div>
            <div className="bg-pink-100 rounded-lg p-6 relative">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center mr-3">
                  <div className="w-6 h-6 bg-gradient-to-br from-purple-400 to-purple-600 rounded-sm relative">
                    <div className="absolute inset-1 bg-purple-300 rounded-sm"></div>
                    <div className="absolute top-1 left-1 w-2 h-2 bg-white rounded-full opacity-80"></div>
                  </div>
                </div>
                <div className="text-black font-semibold">Here is my plan:</div>
              </div>
              <div className="text-black mb-4">
                I plan to update the following files to the new app directory structure.
              </div>
              <div className="bg-white rounded px-3 py-2 flex items-center justify-between">
                <span className="text-black">Update 22 Files</span>
                <div className="w-4 h-4 bg-pink-500 rounded-full"></div>
              </div>
            </div>
            <div className="mt-4 bg-purple-600 rounded-lg px-4 py-2 inline-block">
              <span className="text-white font-medium">That looks good. Continue!</span>
            </div>
          </div>
        </div>

        {/* Step 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="order-2 lg:order-1">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-cyan-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-white text-xl font-bold">3</span>
              </div>
            </div>
            <h3 className="text-2xl text-white font-semibold mb-4">
              Jules provides a diff of the changes. Quickly browse and approve code edits.
            </h3>
          </div>
          <div className="order-1 lg:order-2">
            <div className="bg-gray-900 rounded-lg p-4 border border-purple-500/30 font-mono text-sm">
              <div className="text-gray-400 mb-2">dependencies: {'{'}</div>
              <div className="text-red-400 ml-4">- &quot;next&quot;: &quot;10.2.3&quot;,</div>
              <div className="text-green-400 ml-4">+ &quot;next&quot;: &quot;15.4.5&quot;,</div>
              <div className="text-gray-400 ml-2">&quot;react&quot;: &quot;19.1.1&quot;,</div>
              <div className="text-gray-400 ml-2">&quot;react-dom&quot;: &quot;19.1.1&quot;</div>
              <div className="text-gray-400">{'}'}</div>
            </div>
          </div>
        </div>

        {/* Step 4 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-pink-500 rounded-lg flex items-center justify-center mr-4">
                <span className="text-white text-xl font-bold">4</span>
              </div>
            </div>
            <h3 className="text-2xl text-white font-semibold mb-4">
              Jules creates a PR of the changes. Approve the PR, merge it to your branch, and publish it on GitHub.
            </h3>
          </div>
          <div>
            <div className="bg-gray-900 rounded-lg p-4 border border-purple-500/30 flex items-center">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                <svg className="w-5 h-5" fill="black" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
              </div>
              <span className="text-white font-medium">Publish Branch</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowSection;
