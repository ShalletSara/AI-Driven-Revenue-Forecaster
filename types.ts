
export interface Opportunity {
    id: string;
    name: string;
    accountName: string;
    amount: number;
    stage: string;
    winProbability: number;
    predictedRevenue: number;
    predictedCloseDate: string;
}

export interface Kpi {
    title: string;
    value: string;
    change?: string;
    changeType?: 'increase' | 'decrease';
}

export interface MonthlyForecast {
    month: string;
    revenue: number;
}

export interface ForecastResult {
    kpis: Kpi[];
    opportunities: Opportunity[];
    monthlyForecasts: MonthlyForecast[];
}
