import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { MonthlyForecast } from '../types';

interface ForecastChartProps {
    data: MonthlyForecast[];
}

export const ForecastChart: React.FC<ForecastChartProps> = ({ data }) => {
    return (
        <div style={{ width: '100%', height: 300 }}>
             <ResponsiveContainer>
                <BarChart
                    data={data}
                    margin={{
                        top: 5,
                        right: 20,
                        left: -10,
                        bottom: 5,
                    }}
                >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(128, 128, 128, 0.2)" />
                    <XAxis dataKey="month" tick={{ fill: 'rgb(209 213 219)' }} />
                    <YAxis tickFormatter={(value) => `$${Number(value) / 1000}k`} tick={{ fill: 'rgb(209 213 219)' }}/>
                    <Tooltip
                        contentStyle={{ 
                            backgroundColor: 'rgba(10, 10, 20, 0.8)', 
                            border: '1px solid rgba(217, 70, 239, 0.4)',
                            borderRadius: '0.5rem',
                            backdropFilter: 'blur(4px)'
                        }}
                        labelStyle={{ color: 'rgb(229 231 235)' }}
                        formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']}
                    />
                    <Legend wrapperStyle={{ color: 'rgb(209 213 219)' }} />
                    <Bar dataKey="revenue" fill="#c026d3" name="Predicted Revenue" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};