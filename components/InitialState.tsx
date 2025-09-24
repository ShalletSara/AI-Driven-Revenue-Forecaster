import React from 'react';
import { TableCellsIcon } from './icons/Icons';

export const InitialState: React.FC = () => {
    return (
        <div className="text-center p-8 border-2 border-dashed border-gray-600 rounded-lg bg-transparent">
            <div className="mx-auto bg-fuchsia-500/20 h-12 w-12 flex items-center justify-center rounded-full">
                <TableCellsIcon className="h-6 w-6 text-fuchsia-400" />
            </div>
            <h3 className="mt-4 text-lg font-medium text-white">Ready to Forecast Your Revenue?</h3>
            <p className="mt-2 text-sm text-gray-400">
                Upload a CSV file containing your sales opportunities to get started.
            </p>
            <div className="mt-6 text-left bg-black/30 p-4 rounded-md text-xs text-gray-400">
                <p className="font-semibold text-gray-300 mb-2">Sample CSV Format:</p>
                <pre className="whitespace-pre-wrap">
                    <code>ID,OpportunityName,AccountName,Amount,Stage,CloseDate,Status<br/>
101,Global Corp Website Redesign,Global Corp,150000,Proposal,2024-08-20,In Progress<br/>
102,Innovate Inc Data Migration,Innovate Inc,75000,Qualification,2024-09-15,In Progress<br/>
103,Legacy Systems Upgrade,Tech Solutions LLC,220000,Negotiation,2024-07-30,In Progress<br/>
104,Alpha Co Marketing Campaign,Alpha Co,55000,Closed Won,2024-05-01,Won
                    </code>
                </pre>
            </div>
        </div>
    );
};