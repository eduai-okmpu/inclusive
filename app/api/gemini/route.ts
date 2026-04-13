import { NextResponse } from 'next/response';
import { GoogleGenAI } from '@google/genai';

export async function POST(request: Request) {
  try {
    const { texts } = await request.json();
    
    // Safety check for API key
    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY is not set. Returning mocked simplified text.");
      return NextResponse.json({
        simplifiedTexts: texts.map((t: string) => `[Упрощенно]: ${t}`)
      });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
    
    const prompt = `Ты помощник для детей с особыми образовательными потребностями. 
    Перепиши следующий текст максимально простыми короткими предложениями, без сложных терминов:\n\n${texts.join('\n')}`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });

    const simplified = response.text || '';
    
    // Split back roughly by newlines if we passed multiple paragraphs
    const simplifiedTexts = simplified.split('\n').filter(t => t.trim() !== '');

    return NextResponse.json({ simplifiedTexts });
  } catch (error) {
    console.error("Gemini API Error:", error);
    return NextResponse.json(
      { error: 'Failed to simplify text' },
      { status: 500 }
    );
  }
}
