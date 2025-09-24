import React, { useState } from 'react';
import { Header } from './components/Header';
import { Landing } from './components/Landing';
import { DemoRunner } from './components/DemoRunner';


const App: React.FC = () => {
    const [appState, setAppState] = useState<'landing' | 'forecasting'>('landing');
    
    const handleStart = () => {
        setAppState('forecasting');
    };

    const handleReset = () => {
        setAppState('landing');
    }

    if (appState === 'landing') {
        return <Landing onStart={handleStart} />;
    }

    return (
        <div className="min-h-screen text-gray-200">
            <Header onReset={handleReset} />
            <main className="container mx-auto p-4 md:p-8">
               <DemoRunner />
            </main>
        </div>
    );
};

export default App;