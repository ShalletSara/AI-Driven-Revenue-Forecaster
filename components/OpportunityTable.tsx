import React, { useState, useMemo } from 'react';
import type { Opportunity } from '../types';
import { ChevronUpIcon, ChevronDownIcon } from './icons/Icons';

type SortKey = keyof Opportunity;
type SortOrder = 'asc' | 'desc';

const useSortableData = (items: Opportunity[], initialSortKey: SortKey = 'predictedRevenue') => {
    const [sortConfig, setSortConfig] = useState<{ key: SortKey; direction: SortOrder }>({ key: initialSortKey, direction: 'desc' });

    const sortedItems = useMemo(() => {
        let sortableItems = [...items];
        sortableItems.sort((a, b) => {
            if (a[sortConfig.key] < b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? -1 : 1;
            }
            if (a[sortConfig.key] > b[sortConfig.key]) {
                return sortConfig.direction === 'asc' ? 1 : -1;
            }
            return 0;
        });
        return sortableItems;
    }, [items, sortConfig]);

    const requestSort = (key: SortKey) => {
        let direction: SortOrder = 'asc';
        if (sortConfig.key === key && sortConfig.direction === 'asc') {
            direction = 'desc';
        }
        setSortConfig({ key, direction });
    };

    return { items: sortedItems, requestSort, sortConfig };
};

const getProbabilityColor = (probability: number) => {
    if (probability > 0.75) return 'bg-green-900/50 text-green-300';
    if (probability > 0.4) return 'bg-yellow-900/50 text-yellow-300';
    return 'bg-red-900/50 text-red-300';
};

const SortableHeader: React.FC<{
    sortKey: SortKey;
    title: string;
    requestSort: (key: SortKey) => void;
    sortConfig: { key: SortKey; direction: SortOrder };
    className?: string;
}> = ({ sortKey, title, requestSort, sortConfig, className }) => {
    const isSorted = sortConfig.key === sortKey;
    return (
        <th scope="col" className={`px-4 py-3.5 text-sm font-normal text-left text-gray-400 cursor-pointer ${className}`} onClick={() => requestSort(sortKey)}>
            <div className="flex items-center">
                <span>{title}</span>
                {isSorted ? (
                    sortConfig.direction === 'asc' ? <ChevronUpIcon className="w-4 h-4 ml-1" /> : <ChevronDownIcon className="w-4 h-4 ml-1" />
                ) : null}
            </div>
        </th>
    );
};


export const OpportunityTable: React.FC<{ opportunities: Opportunity[] }> = ({ opportunities }) => {
    const { items, requestSort, sortConfig } = useSortableData(opportunities);

    return (
        <div className="overflow-x-auto bg-black/20 rounded-lg border border-gray-700/50">
            <table className="min-w-full divide-y divide-gray-700">
                <thead className="bg-white/5">
                    <tr>
                        <th scope="col" className="py-3.5 px-4 text-sm font-normal text-left text-gray-400">Opportunity Name</th>
                        <SortableHeader sortKey="stage" title="Stage" requestSort={requestSort} sortConfig={sortConfig} />
                        <SortableHeader sortKey="winProbability" title="Win Probability" requestSort={requestSort} sortConfig={sortConfig} />
                        <SortableHeader sortKey="predictedRevenue" title="Predicted Revenue" requestSort={requestSort} sortConfig={sortConfig} />
                        <SortableHeader sortKey="predictedCloseDate" title="Predicted Close Date" requestSort={requestSort} sortConfig={sortConfig} />
                    </tr>
                </thead>
                <tbody className="bg-transparent divide-y divide-gray-700">
                    {items.map((op) => (
                        <tr key={op.id} className="hover:bg-white/10 transition-colors">
                            <td className="px-4 py-4 text-sm font-medium text-gray-200 whitespace-nowrap">
                                <div>
                                    <h2 className="font-medium text-white">{op.name}</h2>
                                    <p className="text-xs font-normal text-gray-400">{op.accountName}</p>
                                </div>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-300 whitespace-nowrap">{op.stage}</td>
                            <td className="px-4 py-4 text-sm font-medium whitespace-nowrap">
                                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-semibold ${getProbabilityColor(op.winProbability)}`}>
                                    {(op.winProbability * 100).toFixed(0)}%
                                </span>
                            </td>
                            <td className="px-4 py-4 text-sm text-gray-300 whitespace-nowrap">${op.predictedRevenue.toLocaleString()}</td>
                            <td className="px-4 py-4 text-sm text-gray-300 whitespace-nowrap">{op.predictedCloseDate}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};