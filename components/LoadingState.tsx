import React, { useState, useEffect } from 'react';
import { SparklesIcon } from './icons/Icons';

const loadingMessages = [
    "Analyzing historical deal patterns...",
    "Identifying key success factors...",
    "Calculating win probabilities for each opportunity...",
    "Aggregating monthly revenue forecasts...",
    "Building your predictive dashboard...",
];

export const LoadingState: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prevIndex) => (prevIndex + 1) % loadingMessages.length);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center p-8 text-center">
            <div className="relative flex items-center justify-center">
                 <div className="absolute h-16 w-16 animate-spin rounded-full border-4 border-dashed border-fuchsia-500"></div>
                 <SparklesIcon className="h-8 w-8 text-fuchsia-500" />
            </div>
            <h3 className="mt-6 text-lg font-medium text-white">AI is Generating Your Forecast</h3>
            <p className="mt-2 text-sm text-gray-400 w-full max-w-sm">
                {loadingMessages[messageIndex]}
            </p>
        </div>
    );
};