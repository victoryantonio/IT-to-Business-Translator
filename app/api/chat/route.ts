import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";
import { logger } from "@/lib/logger";

export async function POST(req: NextRequest) {
  try {
    const { prompt, systemInstruction, history, temperature } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      logger.error("API Key missing");
      return NextResponse.json(
        { error: "API Key Gemini tidak dikonfigurasi di server." },
        { status: 500 }
      );
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    logger.info("Translation request received", { 
      promptLength: typeof prompt === 'string' ? prompt.length : 'complex',
      hasHistory: !!history,
      temperature 
    });

    // Combine history and current prompt into contents array
    const contents = history && history.length > 0 
      ? [...history, { role: "user", parts: [{ text: prompt }] }]
      : prompt;

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: contents,
      config: {
        systemInstruction: systemInstruction,
        temperature: temperature || 0.2,
        topP: 0.95,
        topK: 40,
        maxOutputTokens: 2048,
      },
    });

    if (!response.text) {
      throw new Error("Gagal mendapatkan respons dari AI.");
    }

    return NextResponse.json({ text: response.text });
  } catch (error: any) {
    logger.error("Gemini API Error", { 
      message: error.message,
      stack: error.stack,
      status: error.status 
    });

    let statusCode = 500;
    let errorMessage = error.message || "Terjadi kesalahan pada layanan AI.";

    if (error.status === 429 || error.message?.includes("429") || error.message?.includes("RESOURCE_EXHAUSTED")) {
      statusCode = 429;
      errorMessage = "Limit Kuota Terlampaui. Mohon tunggu beberapa menit sebelum mencoba lagi (Peladen Gemini sedang sibuk).";
    } else if (typeof error.status === 'number') {
      statusCode = error.status;
    } else if (typeof error.status === 'string' && !isNaN(parseInt(error.status))) {
      statusCode = parseInt(error.status);
    } else if (error.code && typeof error.code === 'number') {
      statusCode = error.code;
    }

    return NextResponse.json(
      { error: errorMessage },
      { status: statusCode }
    );
  }
}
