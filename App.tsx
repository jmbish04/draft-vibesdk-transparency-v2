
import React from 'react';
import BrainVsHands from './components/BrainVsHands';
import TrainMapDashboard from './components/TrainMapDashboard';
import MultiAgentConflict from './components/MultiAgentConflict';
import PartyKitParticleFlow from './components/PartyKitParticleFlow';
import NodeGraph from './components/NodeGraph';

const App: React.FC = () => {
  return (
    <div className="bg-gray-100 text-gray-900 min-h-screen p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-12">
        <header className="text-center">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800">
            AI Task Management System
          </h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            A series of detailed sketches showing a real-time AI task management system.
          </p>
        </header>

        <main className="space-y-12">
          <BrainVsHands />
          <TrainMapDashboard />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <MultiAgentConflict />
            <NodeGraph />
          </div>
          <PartyKitParticleFlow />
        </main>
      </div>
    </div>
  );
};

export default App;
