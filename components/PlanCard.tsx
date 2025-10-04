import React from 'react';
import { DataPlan } from '../types';

interface PlanCardProps {
  plan: DataPlan;
  onActivate: (plan: DataPlan) => void;
  isActive: boolean;
  isAnyPlanActive: boolean;
}

export const PlanCard: React.FC<PlanCardProps> = ({ plan, onActivate, isActive, isAnyPlanActive }) => {
  const buttonText = isActive ? 'Plan Active' : isAnyPlanActive ? 'A Plan is Active' : 'Activate Plan';

  return (
    <div className={`rounded-xl shadow-lg hover:shadow-gray-800/60 transform hover:-translate-y-2 transition-all duration-300 bg-gray-800 border ${isActive ? 'border-gray-500 ring-2 ring-gray-500' : 'border-gray-700 hover:border-gray-600'} overflow-hidden`}>
      <div className={`h-2 ${plan.color}`}></div>
      <div className="p-6 flex flex-col h-full">
        <h3 className="text-2xl font-bold text-gray-100 mb-2">{plan.name}</h3>
        <p className="text-gray-400 mb-4 h-12">{plan.description}</p>
        
        <div className="flex items-baseline mb-6">
          <span className="text-4xl font-extrabold text-gray-50">
            {plan.price.toLocaleString()}
          </span>
          <span className="ml-2 text-xl font-medium text-gray-400">
            UGX / {plan.duration}
          </span>
        </div>
        
        <button
          onClick={() => onActivate(plan)}
          disabled={isAnyPlanActive}
          className={`w-full mt-auto py-3 px-6 rounded-lg font-semibold text-white transition-all duration-300 
            ${isActive ? 'bg-gray-600 cursor-default' : ''} 
            ${!isAnyPlanActive ? 'bg-gray-700 hover:bg-gray-600 focus:outline-none focus:ring-4 focus:ring-gray-600/50 transform hover:scale-105' : ''}
            ${isAnyPlanActive && !isActive ? 'bg-gray-800 border border-gray-700 text-gray-500 cursor-not-allowed' : ''}
          `}
        >
          {buttonText}
        </button>
      </div>
    </div>
  );
};
