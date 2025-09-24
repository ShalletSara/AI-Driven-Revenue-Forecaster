import React from 'react';

interface SampleDataDisplayProps {
    data: string;
}

export const SampleDataDisplay: React.FC<SampleDataDisplayProps> = ({ data }) => {
    return (
        <div className="text-left bg-black/30 p-4 rounded-md text-xs text-gray-400">
             <p className="font-semibold text-gray-300 mb-2">Using sample sales opportunity data...</p>
             <pre className="whitespace-pre-wrap font-mono">
                <code>
                   {data}
                </code>
            </pre>
        </div>
    );
};
