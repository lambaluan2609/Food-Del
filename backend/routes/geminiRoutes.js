import { GoogleGenAI } from "@google/genai";

// Danh sách model miễn phí sắp xếp theo thứ tự ưu tiên
const FALLBACK_MODELS = [
  "gemini-3.8-flash",
  "gemini-3.5-flash-lite",
  "gemini-4-hydrogen"
];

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
    let lastError = null;

    // Thử lần lượt từng model nếu gặp lỗi quá tải (503) hoặc giới hạn tốc độ (429)
    for (const modelName of FALLBACK_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model: modelName,
          contents: message
        });

        return res.json({
          reply: response.text,
          modelUsed: modelName
        });
      } catch (err) {
        lastError = err;
        const status = err.status || err.httpStatusCode;
        // Nếu quá tải (503) hoặc hết quota tạm thời (429), thử sang model tiếp theo
        if (status === 503 || status === 429) {
          console.warn(`Model ${modelName} busy (${status}), switching to next model...`);
          continue;
        }
        // Các lỗi khác (400, 403...) thì dừng luôn
        throw err;
      }
    }

    throw lastError;

  } catch (error) {
    console.error("Gemini API Error:", error);
    const statusCode = error.status || error.httpStatusCode || 500;
    return res.status(statusCode).json({
      error: error.message || "Internal server error",
      status: statusCode
    });
  }
};
