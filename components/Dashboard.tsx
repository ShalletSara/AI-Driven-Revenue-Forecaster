import React from 'react';
import type { ForecastResult } from '../types';
import { KPICard } from './KPICard';
import { ForecastChart } from './ForecastChart';
import { OpportunityTable } from './OpportunityTable';

interface DashboardProps {
    data: ForecastResult;
}

export const Dashboard: React.FC<DashboardProps> = ({ data }) => {
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {data.kpis.map((kpi, index) => (
                    <KPICard key={index} kpi={kpi} />
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
                <div className="lg:col-span-3 bg-black/20 p-6 rounded-xl border border-gray-700/50">
                   <h3 className="text-lg font-semibold text-white mb-4">Monthly Revenue Forecast</h3>
                   <ForecastChart data={data.monthlyForecasts} />
                </div>
                <div className="lg:col-span-2">
                   <div className="bg-black/20 p-6 rounded-xl border border-gray-700/50 h-full">
                     <h3 className="text-lg font-semibold text-white mb-4">Responsible AI Principles</h3>
                     <ul className="space-y-3 text-sm text-gray-300">
                        <li className="flex items-start"><strong className="w-20 font-semibold text-gray-100 shrink-0">Security:</strong> Data is processed securely within enterprise-grade environments.</li>
                        <li className="flex items-start"><strong className="w-20 font-semibold text-gray-100 shrink-0">Fairness:</strong> Models are monitored to prevent biases in predictions.</li>
                        <li className="flex items-start"><strong className="w-20 font-semibold text-gray-100 shrink-0">Privacy:</strong> Anonymized opportunity data is used, protecting sensitive PII.</li>
                     </ul>
                   </div>
                </div>
            </div>

            <div>
                <h3 className="text-xl font-semibold text-white mb-4">Opportunity Details</h3>
                <OpportunityTable opportunities={data.opportunities} />
            </div>
        </div>
    );
};