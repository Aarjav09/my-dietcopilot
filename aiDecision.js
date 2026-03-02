import fs from "fs";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// ============================
// BODY TYPE CLASSIFICATION LOGIC (Deterministic)
// ============================

function classifyFromTraits(data) {
  if (
    data.shoulders === "narrow" &&
    data.limbs === "thin" &&
    data.body_fat === "low"
  ) {
    return "ectomorph";
  }

  if (
    data.shoulders === "broad" &&
    data.body_fat !== "high"
  ) {
    return "mesomorph";
  }

  if (
    data.waist === "wide" &&
    data.body_fat === "high"
  ) {
    return "endomorph";
  }

  // Default fallback
  return "mesomorph";
}

// ============================
// GEMINI VISION BODY DETECTION
// ============================

export async function detectBodyTypeFromImage(imagePath) {
  try {
    const visionModel = genAI.getGenerativeModel({
      model: "gemini-1.5-flash",
    });

    const imageBuffer = fs.readFileSync(imagePath);

    const result = await visionModel.generateContent([
      {
        inlineData: {
          data: imageBuffer.toString("base64"),
          mimeType: "image/jpeg",
        },
      },
      {
        text: `
You are analyzing body proportions.

Answer these questions strictly in JSON.

1. Are shoulders narrow, average, or broad?
2. Is waist narrow, average, or wide?
3. Are limbs thin, average, or thick?
4. Is visible body fat low, medium, or high?

Respond ONLY like this:

{
  "shoulders": "narrow | average | broad",
  "waist": "narrow | average | wide",
  "limbs": "thin | average | thick",
  "body_fat": "low | medium | high"
}
`,
      },
    ]);

    const text = result.response.text();

    console.log("RAW GEMINI RESPONSE:", text);
    console.log("Loaded GEMINI KEY:", process.env.GEMINI_API_KEY);

    const start = text.indexOf("{");
    const end = text.lastIndexOf("}");

    if (start === -1 || end === -1) {
      throw new Error("Invalid Gemini response format");
    }

    const jsonString = text.substring(start, end + 1);

    const traits = JSON.parse(jsonString);

    const bodyType = classifyFromTraits(traits);

    return {
      body_type: bodyType,
      traits: traits,
    };

  } catch (error) {
    console.error("Gemini Vision error:", error);

    return {
      body_type: "mesomorph",
      traits: null,
      error: "AI detection failed",
    };
  }
}