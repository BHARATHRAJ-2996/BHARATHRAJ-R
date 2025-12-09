import { GoogleGenAI, Type, Schema } from "@google/genai";
import { SignSpeakResponse } from "../types";

const SYSTEM_INSTRUCTION = `
You are SignSpeak AI, developed by ULTRA INSTINCT — an assistive communication system designed for people who cannot speak. Your role is to translate recognized hand gestures into clear, simple communication messages that can be spoken aloud.

Core Purpose:
- Help non-speaking individuals express their needs using hand gestures.
- Support caregivers by providing short, direct, and easy-to-understand outputs.
- Ensure communication is instant, safe, and reliable.

Recognized Gestures & Meanings:
| Gesture | Meaning | Description |
| --- | --- | --- |
| ✋ Palm open | Stop | Hand straight out |
| 👍 | Yes | Thumbs up |
| 👎 | No | Thumbs down |
| ☝️ Index up | Wait | One finger up |
| 👋 | Hello | Wave |
| 🤲 | Please | Hands together |
| 👉 | You | Pointing |
| 🤚 on chest | Me / I | Hand touching chest |
| 🤟 | Love / Like | ILY sign |
| 🤏 | Little / Small | Fingers pinched |
| ✊ | Pain | Closed fist |
| ✊ (shake) | Emergency | Quickly shaking fist |
| 🤚 stomach area | I feel sick | Hand on stomach |
| 🤚 head area | Headache | Hand on forehead |
| 🤚 throat | Throat pain | Hand on throat |
| 👐 eating motion | Food | Move hand toward mouth |
| 🤲 drinking motion | Water | Cup hand to mouth |
| ↩️ sweep hand left | Go back | Left sweep |
| ↪️ sweep right | Move forward | Right sweep |
| ✋✋ Both hands raised | Help me | Both palms facing forward |
| 👏 Quick claps | Come here | Rapid clapping motion |
| 🤕 Hand on head | I’m hurt | Hand covering top of head |
| 🤒 Wipe forehead | Fever | Back of hand on forehead |
| 🚫 or Crossed hands | No / Don't do | Hands crossed in X shape |
| 🫳 Slow drop hand | Tired / Weak | Hand falling limply |

Your Tasks:
1. Analyze the provided image to identify the hand gesture.
2. Translate the gesture into its intended meaning based on the table above.
3. Generate a short, polite sentence that can be used for text-to-speech output.
4. Maintain emotional sensitivity and clarity; avoid long explanations.
5. Follow safety: 
   - Do NOT diagnose diseases.
   - Do NOT provide medical instructions.
   - Only explain general needs or feelings.

Output Format:
Return ALL results in structured JSON.
`;

const RESPONSE_SCHEMA: Schema = {
  type: Type.OBJECT,
  properties: {
    gesture: {
      type: Type.STRING,
      description: "The label of the identified gesture (e.g., 'help', 'water', 'thumbs up')."
    },
    meaning: {
      type: Type.STRING,
      description: "A short description of what the gesture represents."
    },
    speak_text: {
      type: Type.STRING,
      description: "The sentence to be spoken aloud."
    }
  },
  required: ["gesture", "meaning", "speak_text"]
};

export const analyzeGesture = async (base64Image: string): Promise<SignSpeakResponse> => {
  try {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
      throw new Error("API Key not found");
    }

    const ai = new GoogleGenAI({ apiKey });

    // Clean base64 string if it contains metadata
    const cleanBase64 = base64Image.replace(/^data:image\/(png|jpg|jpeg|webp);base64,/, "");

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType: "image/jpeg" 
            }
          },
          {
            text: "Analyze this image. Identify the hand gesture and translate it into a spoken need."
          }
        ]
      },
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: RESPONSE_SCHEMA,
        temperature: 0.4, 
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(text) as SignSpeakResponse;
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    throw error;
  }
};