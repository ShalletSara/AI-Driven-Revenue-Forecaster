
import { GoogleGenAI, Type } from "@google/genai";
import type { ForecastResult } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        kpis: {
            type: Type.ARRAY,
            description: "A summary of key performance indicators.",
            items: {
                type: Type.OBJECT,
                properties: {
                    title: { type: Type.STRING, description: "Title of the KPI, e.g., 'Predicted Revenue'." },
                    value: { type: Type.STRING, description: "Value of the KPI, e.g., '$2.5M'." },
                    change: { type: Type.STRING, description: "Percentage change from last period, e.g., '+15%'." },
                    changeType: { type: Type.STRING, description: "Either 'increase' or 'decrease'." }
                },
                required: ["title", "value"]
            }
        },
        opportunities: {
            type: Type.ARRAY,
            description: "A list of individual opportunities with their forecasts.",
            items: {
                type: Type.OBJECT,
                properties: {
                    id: { type: Type.STRING, description: "The unique identifier for the opportunity." },
                    name: { type: Type.STRING, description: "The name of the opportunity." },
                    accountName: { type: Type.STRING, description: "The name of the account associated with the opportunity." },
                    amount: { type: Type.NUMBER, description: "The total potential value of the opportunity." },
                    stage: { type: Type.STRING, description: "Current stage in the sales pipeline." },
                    winProbability: { type: Type.NUMBER, description: "AI-predicted win probability (0.0 to 1.0)." },
                    predictedRevenue: { type: Type.NUMBER, description: "Expected revenue (amount * winProbability)." },
                    predictedCloseDate: { type: Type.STRING, description: "AI-predicted close date in 'YYYY-MM-DD' format." }
                },
                required: ["id", "name", "accountName", "amount", "stage", "winProbability", "predictedRevenue", "predictedCloseDate"]
            }
        },
        monthlyForecasts: {
            type: Type.ARRAY,
            description: "Projected revenue aggregated by month for the next 6 months.",
            items: {
                type: Type.OBJECT,
                properties: {
                    month: { type: Type.STRING, description: "Month name (e.g., 'Jan', 'Feb')." },
                    revenue: { type: Type.NUMBER, description: "Total predicted revenue for that month." }
                },
                required: ["month", "revenue"]
            }
        }
    },
    required: ["kpis", "opportunities", "monthlyForecasts"]
};


export const generateForecast = async (csvData: string): Promise<ForecastResult> => {
    const prompt = `
        Act as an AI-powered sales forecasting engine for Salesforce Sales Cloud. 
        Analyze the following historical and in-progress sales opportunity data provided in CSV format.
        Based on your analysis of patterns in the data (deal size, stage progression, account history), generate a detailed forecast.

        For each opportunity that is not in a 'Closed Won' or 'Closed Lost' stage, you must predict:
        1.  **winProbability**: A score from 0.0 to 1.0. Higher value deals that are further in the pipeline should have higher probability.
        2.  **predictedRevenue**: This should be the 'Amount' multiplied by your predicted 'winProbability'.
        3.  **predictedCloseDate**: An estimated closing date in 'YYYY-MM-DD' format, which should be after today's date.

        Then, provide a summary including:
        1.  **kpis**: Generate 4 insightful Key Performance Indicators. The first must be 'Total Predicted Revenue'. Other examples include 'Average Win Probability', 'Top Open Opportunity', and 'Deals at Risk'. Format monetary values clearly (e.g., '$2.5M', '$120K').
        2.  **opportunities**: A list of all the *in-progress* opportunities with your predictions. Do not include deals that are already closed.
        3.  **monthlyForecasts**: Aggregate the predicted revenue by month for the next 6 months based on the predicted close dates. Use three-letter month abbreviations (e.g., 'Jan', 'Feb').

        CSV Data:
        """
        ${csvData}
        """

        Return the entire analysis in a single JSON object that strictly adheres to the provided schema.
    `;

    try {
        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: responseSchema,
            },
        });
        
        const jsonText = response.text.trim();
        const parsedJson = JSON.parse(jsonText);

        // Basic validation
        if (!parsedJson.kpis || !parsedJson.opportunities || !parsedJson.monthlyForecasts) {
            throw new Error("AI response is missing required fields.");
        }

        return parsedJson as ForecastResult;

    } catch (error) {
        console.error("Error calling Gemini API:", error);
        throw new Error("Failed to get a valid forecast from the AI model.");
    }
};
