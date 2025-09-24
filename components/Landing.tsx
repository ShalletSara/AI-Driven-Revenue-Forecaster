import React from 'react';
import { SparklesIcon, ChartBarIcon } from './icons/Icons';

interface LandingProps {
  onStart: () => void;
}

export const Landing: React.FC<LandingProps> = ({ onStart }) => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center p-4 animate-fade-in">
      <div className="bg-fuchsia-600/20 p-4 rounded-full mb-6 border border-fuchsia-500/50 shadow-lg">
         <div className="bg-fuchsia-600 p-3 rounded-full">
            <ChartBarIcon className="w-10 h-10 text-white" />
         </div>
      </div>
      <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
        AI-Driven Revenue Forecaster
      </h1>
      <p className="mt-4 text-lg text-gray-300 max-w-2xl">
        Upload your sales data to instantly predict win probability, expected revenue, and closure timelines with the power of Gemini.
      </p>
      <button
        onClick={onStart}
        className="mt-10 inline-flex items-center space-x-3 px-8 py-4 font-semibold text-white bg-gradient-to-r from-fuchsia-600 to-pink-600 rounded-lg shadow-lg hover:scale-105 transform transition-transform duration-300 focus:outline-none focus:ring-4 focus:ring-fuchsia-300 dark:focus:ring-fuchsia-800"
      >
        <SparklesIcon className="w-6 h-6" />
        <span>Start Forecasting</span>
      </button>
    </div>
  );
};