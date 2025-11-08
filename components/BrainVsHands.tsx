
import React from 'react';
import Card from './Card';

const BrainIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline-block mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
    <path strokeLinecap="round" strokeLinejoin="round" d="M9 14.5c.9-.9 2.1-1.5 3.5-1.5s2.6.6 3.5 1.5M9 18.5c.9-.9 2.1-1.5 3.5-1.5s2.6.6 3.5 1.5" />
  </svg>
);

const HandsIcon: React.FC = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 inline-block mr-2" viewBox="0 0 20 20" fill="currentColor">
    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM7 5a1 1 0 00-1 1v1a1 1 0 001 1h1a1 1 0 001-1V6a1 1 0 00-1-1H7zm3 0a1 1 0 00-1 1v1a1 1 0 001 1h1a1 1 0 001-1V6a1 1 0 00-1-1h-1zm3 0a1 1 0 00-1 1v1a1 1 0 001 1h1a1 1 0 001-1V6a1 1 0 00-1-1h-1z" clipRule="evenodd" />
  </svg>
);

const BrainVsHands: React.FC = () => {
  return (
    <Card
      title="1. Brain vs. Hands Split-Screen"
      description="Orchestrator (Brain) delegates tasks to an isolated execution environment (Hands)."
    >
      <div className="relative grid grid-cols-1 md:grid-cols-2 gap-4 h-[400px]">
        {/* Brain Side */}
        <div className="bg-gray-800 text-gray-200 rounded-lg p-4 font-mono text-sm overflow-hidden">
          <h3 className="flex items-center text-lg font-bold text-purple-300 mb-4 pb-2 border-b border-gray-600"><BrainIcon /> Brain 🧠 (Worker)</h3>
          <p><span className="text-green-400">&gt; state:</span> 'PLANNING'</p>
          <p><span className="text-purple-400">LLM_call</span>('analyze user_request')</p>
          <p className="text-yellow-400">... decision_tree.evaluate()</p>
          <p className="opacity-70">[... 15 more steps]</p>
          <p className="mt-4"><span className="text-blue-400 font-bold">delegate_task</span>('file_op: list /src')</p>
          <p className="text-gray-500">// Sending to container...</p>
        </div>

        {/* Hands Side */}
        <div className="bg-gray-900 text-gray-200 rounded-lg p-4 font-mono text-sm overflow-hidden">
          <h3 className="flex items-center text-lg font-bold text-blue-300 mb-4 pb-2 border-b border-gray-700"><HandsIcon /> Hands 👐 (Container)</h3>
          <p><span className="text-green-400">user@sandbox:</span><span className="text-blue-400">~</span>$ ls /src</p>
          <p>components/</p>
          <p>services/</p>
          <p>App.tsx</p>
          <p>index.html</p>
          <p className="mt-4 text-green-400">✓ Execution successful.</p>
          <p><span className="text-blue-400 font-bold">return_result</span>(stdout)</p>
        </div>

        {/* Animated Arrows */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <defs>
            <marker id="arrowhead-blue" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#60a5fa" />
            </marker>
             <marker id="arrowhead-purple" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
              <polygon points="0 0, 10 3.5, 0 7" fill="#c084fc" />
            </marker>
          </defs>
          <path
            className="flow-arrow"
            d="M 25% 60% C 40% 40%, 60% 40%, 75% 60%"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="2.5"
            markerEnd="url(#arrowhead-blue)"
            style={{ animationDelay: '0s' }}
          />
           <path
            className="flow-arrow"
            d="M 75% 80% C 60% 100%, 40% 100%, 25% 80%"
            fill="none"
            stroke="#c084fc"
            strokeWidth="2.5"
            markerEnd="url(#arrowhead-purple)"
            style={{ animationDelay: '2.5s' }}
          />
        </svg>
      </div>
    </Card>
  );
};

export default BrainVsHands;
