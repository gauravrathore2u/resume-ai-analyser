
import dotenv from 'dotenv';
dotenv.config();
import { GoogleGenAI } from "@google/genai";

const GOOGLE_API_KEY = process.env.GOOGLE_API_KEY;
const ai = new GoogleGenAI({ apiKey: GOOGLE_API_KEY! });

export async function analyzeResume(resumeText: string) {
  const prompt = `Analyze the following resume text. Give skill insights, job fit, and improvement suggestions.\n\n${resumeText}`;
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  return response;
}
