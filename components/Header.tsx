import React from 'react';
import { ChartBarIcon, SparklesIcon, ArrowPathIcon } from './icons/Icons';

interface HeaderProps {
    onReset?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onReset }) => {
    return (
        <header className="bg-transparent border-b border-gray-700/50">
            <div className="container mx-auto p-4 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                    <div className="bg-fuchsia-600 p-2 rounded-lg">
                       <ChartBarIcon className="w-6 h-6 text-white" />
                    </div>
                    <h1 className="text-xl md:text-2xl font-bold text-white tracking-tight">
                        AI-Driven Revenue Forecaster
                    </h1>
                </div>
                <div className="flex items-center space-x-4">
                     <div className="flex items-center space-x-2 text-sm text-fuchsia-400">
                        <SparklesIcon className="w-5 h-5" />
                        <span className="font-semibold hidden sm:inline">Powered by Gemini</span>
                    </div>
                    {onReset && (
                         <button onClick={onReset} className="flex items-center space-x-2 px-3 py-1.5 text-xs font-semibold text-gray-300 bg-gray-700/50 rounded-md hover:bg-gray-600/50 transition-colors">
                            <ArrowPathIcon className="w-4 h-4" />
                            <span>Start Over</span>
                        </button>
                    )}
                </div>
            </div>
        </header>
    );
};