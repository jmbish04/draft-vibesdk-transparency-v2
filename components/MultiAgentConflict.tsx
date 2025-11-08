
import React from 'react';
import Card from './Card';

const Meter: React.FC<{ label: string; value: number; colorClass: string }> = ({ label, value, colorClass }) => (
  <div>
    <div className="flex justify-between mb-1">
      <span className="text-sm font-medium text-gray-700">{label}</span>
      <span className={`text-sm font-bold ${colorClass.replace('bg-', 'text-')}`}>{value}%</span>
    </div>
    <div className="w-full bg-gray-200 rounded-full h-2.5">
      <div className={`${colorClass} h-2.5 rounded-full transition-all duration-500`} style={{ width: `${value}%` }}></div>
    </div>
  </div>
);

const MultiAgentConflict: React.FC = () => {
  return (
    <Card
      title="3. Multi-Agent Conflict Resolution"
      description="Multiple agents work in parallel, with the system identifying and resolving potential conflicts."
    >
      <div className="relative h-96 w-full flex flex-col justify-between">
        {/* Agent Visualization */}
        <div className="relative flex-grow flex items-center justify-center">
            {/* Conflict Zone */}
            <div className="absolute w-40 h-40 bg-red-500/10 rounded-full animate-pulse"></div>
            <div className="absolute w-32 h-32 bg-red-500/20 rounded-full"></div>

            {/* Agents */}
            <div className="absolute top-10 left-10 p-2 text-center">
                <div className="w-16 h-16 bg-blue-100 border-2 border-blue-400 rounded-full flex items-center justify-center font-bold text-blue-800 shadow-md">Agent A</div>
                <span className="text-xs text-blue-600">File System</span>
            </div>
             <div className="absolute top-16 right-10 p-2 text-center">
                <div className="w-16 h-16 bg-green-100 border-2 border-green-400 rounded-full flex items-center justify-center font-bold text-green-800 shadow-md">Agent B</div>
                <span className="text-xs text-green-600">API Calls</span>
            </div>
             <div className="absolute bottom-10 left-1/2 -translate-x-1/2 p-2 text-center">
                <div className="w-16 h-16 bg-purple-100 border-2 border-purple-400 rounded-full flex items-center justify-center font-bold text-purple-800 shadow-md">Agent C</div>
                 <span className="text-xs text-purple-600">Code Gen</span>
            </div>
             <div className="absolute text-center">
                 <div className="font-bold text-red-600">CONFLICT</div>
                 <div className="text-xs text-gray-500">Resource: `config.json`</div>
             </div>
        </div>

        {/* Meters and Suggestions */}
        <div className="space-y-4 pt-4 border-t border-gray-200">
            <Meter label="Conflict Probability" value={78} colorClass="bg-red-500" />
            <div className="text-center text-sm">
                <span className="font-semibold text-gray-700">Suggestion:</span>
                <button className="ml-2 bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-semibold hover:bg-purple-200 transition">Escalate to Planner</button>
            </div>
        </div>
      </div>
    </Card>
  );
};

export default MultiAgentConflict;
