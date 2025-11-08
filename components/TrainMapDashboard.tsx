
import React, { useState, useEffect } from 'react';
import Card from './Card';

const stations = [
  'User Request',
  'AI Planning',
  'Task Delegation',
  'Cmd Execution',
  'Result Analysis',
  'User Response'
];

const TrainMapDashboard: React.FC = () => {
  const [activeStation, setActiveStation] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStation((prev) => (prev + 1) % stations.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const progressPercentage = (activeStation / (stations.length - 1)) * 100;

  return (
    <Card
      title="2. Real-Time Train Map Dashboard"
      description="Visualizes the lifecycle of a request from planning to final response."
    >
      <div className="w-full h-48 flex flex-col justify-center px-4">
        <div className="relative">
          {/* Track */}
          <div className="absolute top-1/2 left-0 w-full h-1.5 bg-gray-300 rounded-full -translate-y-1/2"></div>
          {/* Progress Bar */}
          <div
            className="absolute top-1/2 left-0 h-1.5 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full -translate-y-1/2 transition-all duration-500 ease-out"
            style={{ width: `${progressPercentage}%` }}
          ></div>

          {/* Stations */}
          <div className="flex justify-between items-center">
            {stations.map((name, index) => {
              const isActive = index === activeStation;
              const isCompleted = index < activeStation;
              return (
                <div key={name} className="relative flex flex-col items-center z-10">
                  <div
                    className={`
                      w-5 h-5 rounded-full border-4 border-white transition-all duration-300
                      ${isActive ? 'w-8 h-8 bg-purple-500 ring-4 ring-purple-300 animate-pulse' : ''}
                      ${isCompleted ? 'bg-blue-500' : 'bg-gray-400'}
                    `}
                  ></div>
                  <span
                    className={`
                      absolute -bottom-7 text-xs sm:text-sm text-center font-semibold transition-colors duration-300
                      ${isActive ? 'text-purple-700' : 'text-gray-500'}
                    `}
                  >
                    {name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TrainMapDashboard;
