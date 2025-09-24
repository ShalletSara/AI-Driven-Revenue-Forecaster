import React from 'react';
import { ExclamationTriangleIcon } from './icons/Icons';

interface ErrorStateProps {
    message: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message }) => {
    return (
        <div className="text-center p-8 border-2 border-dashed border-red-700 rounded-lg bg-red-900/30">
             <div className="mx-auto bg-red-900/50 h-12 w-12 flex items-center justify-center rounded-full">
                <ExclamationTriangleIcon className="h-6 w-6 text-red-400" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-red-200">An Error Occurred</h3>
            <p className="mt-2 text-sm text-red-300">{message}</p>
        </div>
    );
};