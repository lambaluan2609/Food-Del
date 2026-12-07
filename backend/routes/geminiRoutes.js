import { GoogleGenAI } from "@google/genai";

// Gemini Chat Handler
export const handleGeminiChat = async (req, res) => {
  try {
    if (!process.env.GOOGLE_API_KEY) {
      return res.status(500).json({
        error: "GOOGLE_API_KEY is not configured"
      });
    }

    const { message } = req.body;

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

    const response = await ai.models.generateContent({
      model: "gemini-3.8-flash",
      contents: message
    });

    return res.json({ reply: response.text });

  } catch (error) {
    console.error("Gemini API Error:", error);
    const statusCode = error.status || error.httpStatusCode || 500;
    return res.status(statusCode).json({
      error: error.message || "Internal server error",
      status: statusCode
    });
  }
};

export const checkGeminiApiStatus = (req, res) => {
  res.json({
    message: "API Gemini is working! Use POST to chat."
  });
};
