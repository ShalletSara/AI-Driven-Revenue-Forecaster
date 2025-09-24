import React from 'react';
import type { Kpi } from '../types';
import { ArrowUpIcon, ArrowDownIcon } from './icons/Icons';

interface KPICardProps {
    kpi: Kpi;
}

export const KPICard: React.FC<KPICardProps> = ({ kpi }) => {
    const isIncrease = kpi.changeType === 'increase';
    
    return (
        <div className="bg-black/20 p-5 rounded-xl border border-gray-700/50">
            <p className="text-sm font-medium text-gray-400 truncate">{kpi.title}</p>
            <p className="mt-1 text-3xl font-semibold text-white tracking-tight">{kpi.value}</p>
            {kpi.change && (
                <div className="mt-2 flex items-center space-x-1 text-sm">
                    {isIncrease ? (
                        <ArrowUpIcon className="w-4 h-4 text-green-500" />
                    ) : (
                        <ArrowDownIcon className="w-4 h-4 text-red-500" />
                    )}
                    <span className={`${isIncrease ? 'text-green-400' : 'text-red-400'} font-medium`}>
                        {kpi.change}
                    </span>
                    <span className="text-gray-400">vs last period</span>
                </div>
            )}
        </div>
    );
};