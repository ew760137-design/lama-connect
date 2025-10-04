import React from 'react';

interface DataUsageProps {
  usage: number;
}

export const DataUsage: React.FC<DataUsageProps> = ({ usage }) => {
  return (
    <div className="bg-gray-800/60 p-4 rounded-lg flex items-center justify-center space-x-4 border border-gray-700">
      <div className="text-green-400">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c.252 0 .487.021.727.062a48.423 48.423 0 016.113 7.643 48.26 48.26 0 01-8.52 7.643A48.423 48.423 0 011.63 10.812a48.26 48.26 0 018.52-7.643A48.423 48.423 0 019.75 3.104z" />
        </svg>
      </div>
      <div className="text-center">
        <p className="text-sm text-gray-400">Live Data Usage</p>
        <p className="text-2xl font-bold text-gray-100">
          {usage.toFixed(2)} <span className="text-lg font-medium text-gray-300">MB</span>
        </p>
      </div>
    </div>
  );
};
