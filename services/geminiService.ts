
import { GoogleGenAI, Type } from "@google/genai";

// Fixed: Correct initialization with named parameter and process.env.API_KEY
const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY });

export const askFitnessAssistant = async (query: string, context?: string) => {
  const ai = getAI();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `${context ? `Context: ${context}\n` : ''}User Query: ${query}`,
    config: {
      systemInstruction: "You are the AI Fitness Assistant for Prime Elite Gym in Ludhiana. You provide professional, energetic, and helpful fitness advice. You know about Ludhiana and its culture. Keep answers concise. If users ask about gym membership or prices, mention they can check the Membership page or visit us in Ludhiana. Answer queries about workouts, diet, and gym etiquette.",
    }
  });
  return response.text;
};

export const generateWorkoutPlan = async (data: { height: number; weight: number; goal: string; experience: string }) => {
  const ai = getAI();
  const prompt = `Generate a personalized workout plan for a user of Prime Elite Gym. 
    User Details:
    - Height: ${data.height} cm
    - Weight: ${data.weight} kg
    - Goal: ${data.goal}
    - Experience Level: ${data.experience}
    
    Format the response as clear Markdown with sections for: Weekly Schedule, Key Exercises, and Nutrition Advice. Keep it motivational.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-pro-preview',
    contents: prompt,
    config: {
      systemInstruction: "You are an elite certified personal trainer at Prime Elite Gym, Ludhiana.",
    }
  });
  return response.text;
};
