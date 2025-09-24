import React, { useState, useEffect } from 'react';
import type { ForecastResult } from '../types';
import { generateForecast } from '../services/geminiService';
import { LoadingState } from './LoadingState';
import { ErrorState } from './ErrorState';
import { Dashboard } from './Dashboard';
import { SampleDataDisplay } from './SampleDataDisplay';

const sampleCsvData = `ID,OpportunityName,AccountName,Amount,Stage,CloseDate,Status
101,Global Corp Website Redesign,Global Corp,150000,Proposal,2024-08-20,In Progress
102,Innovate Inc Data Migration,Innovate Inc,75000,Qualification,2024-09-15,In Progress
103,Legacy Systems Upgrade,Tech Solutions LLC,220000,Negotiation,2024-07-30,In Progress
104,Alpha Co Marketing Campaign,Alpha Co,55000,Closed Won,2024-05-01,Won
105,Beta Inc Security Audit,Beta Inc,95000,Proposal,2024-08-28,In Progress
106,Gamma LLC Cloud Services,Gamma LLC,310000,Needs Analysis,2024-10-05,In Progress
107,Delta Co Mobile App,Delta Co,180000,Negotiation,2024-09-22,In Progress
108,Epsilon Solutions Platform,Epsilon Solutions,45000,Closed Lost,2024-06-10,Lost`;

const StepWrapper: React.FC<{ title: string, step: number, children: React.ReactNode }> = ({ title, step, children }) => (
    <div className="bg-gray-900/30 backdrop-blur-sm shadow-2xl rounded-2xl border border-gray-700/50 animate-fade-in">
        <div className="p-4 border-b border-gray-700/50">
            <span className="text-sm font-medium text-fuchsia-400">Step {step}/3</span>
            <h2 className="text-lg font-semibold text-white">{title}</h2>
        </div>
        <div className="p-6 md:p-8">
            {children}
        </div>
    </div>
);


export const DemoRunner: React.FC = () => {
    const [step, setStep] = useState<'data' | 'analysis' | 'dashboard' | 'error'>('data');
    const [forecast, setForecast] = useState<ForecastResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const runDemo = async () => {
            // Step 1: Show data (initial state) - wait 3 seconds
            await new Promise(resolve => setTimeout(resolve, 3000));

            // Step 2: Move to analysis and call API
            setStep('analysis');
            try {
                const result = await generateForecast(sampleCsvData);
                setForecast(result);
                 // Wait a moment on the loading screen before showing the result
                await new Promise(resolve => setTimeout(resolve, 2000));
                setStep('dashboard');
            } catch (err) {
                console.error(err);
                const errorMessage = 'Failed to generate forecast. The AI model might be busy or the data format could be incorrect. Please try again.';
                setError(errorMessage);
                setStep('error');
            }
        };

        runDemo();
    }, []);

    if (step === 'data') {
        return (
             <StepWrapper title="Input Data" step={1}>
                <SampleDataDisplay data={sampleCsvData} />
            </StepWrapper>
        );
    }
    
    if (step === 'analysis') {
        return (
             <StepWrapper title="AI Analysis" step={2}>
                <LoadingState />
            </StepWrapper>
        );
    }
    
    if (step === 'dashboard' && forecast) {
         return (
             <StepWrapper title="Generated Forecast" step={3}>
                <Dashboard data={forecast} />
            </StepWrapper>
        );
    }

    if (step === 'error' && error) {
         return (
            <div className="bg-gray-900/30 backdrop-blur-sm shadow-2xl rounded-2xl p-6 md:p-8 border border-gray-700/50">
                <ErrorState message={error} />
            </div>
        );
    }

    return null; // Should not be reached
};
