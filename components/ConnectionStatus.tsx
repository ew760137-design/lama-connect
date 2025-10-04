import React from 'react';

interface ConnectionStatusProps {
  isConnected: boolean;
}

export const ConnectionStatus: React.FC<ConnectionStatusProps> = ({ isConnected }) => {
  return (
    <div className="flex items-center space-x-2">
      <div className={`relative flex h-3 w-3`}>
        <span className={`absolute inline-flex h-full w-full rounded-full ${isConnected ? 'bg-green-400' : 'bg-red-500'} opacity-75 ${isConnected ? 'animate-ping' : ''}`}></span>
        <span className={`relative inline-flex rounded-full h-3 w-3 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></span>
      </div>
      <span className={`text-sm font-medium ${isConnected ? 'text-green-400' : 'text-red-500'}`}>
        {isConnected ? 'Data Connected' : 'Disconnected'}
      </span>
    </div>
  );
};
