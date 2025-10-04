import React from 'react';
import { AppView } from '../types';
import { ConnectionStatus } from './ConnectionStatus';
import { UgandaTelecomIcon } from './icons/UgandaTelecomIcon';

interface HeaderProps {
  currentView: AppView;
  onViewChange: (view: AppView) => void;
  isDataActive: boolean;
}

export const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, isDataActive }) => {
  return (
    <header className={`bg-gray-900/80 backdrop-blur-lg sticky top-0 z-10 border-b border-gray-800 transition-all duration-500 ${isDataActive ? 'shadow-[0_4px_14px_0_rgba(0,192,128,0.1)] border-green-500/30' : ''}`}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3">
               <svg
                className="w-8 h-8 text-gray-300"
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
              <h1 className="text-2xl font-bold text-gray-100">
                Lama Connect
              </h1>
            </div>
             <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-400 border-l border-gray-700 pl-4">
                <span>in partnership with</span>
                <UgandaTelecomIcon className="h-6 w-auto"/>
            </div>
          </div>
          <div className="flex items-center space-x-6">
             {currentView === AppView.USER && <ConnectionStatus isConnected={isDataActive} />}
            <div className="relative bg-gray-800 p-1 rounded-full flex items-center">
              <button
                onClick={() => onViewChange(AppView.USER)}
                className={`w-24 text-sm font-medium py-1.5 rounded-full transition-colors duration-300 ${
                  currentView === AppView.USER ? 'bg-gray-700 text-white shadow' : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                User
              </button>
              <button
                onClick={() => onViewChange(AppView.ADMIN)}
                className={`w-24 text-sm font-medium py-1.5 rounded-full transition-colors duration-300 ${
                  currentView === AppView.ADMIN ? 'bg-gray-700 text-white shadow' : 'text-gray-400 hover:text-gray-200'
                }`}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
