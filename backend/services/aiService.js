import { GoogleGenAI } from "@google/genai";

const schema = {
  type: "object",
  properties: {
    summary: { type: "string" },
    intent: { type: "string" },
    sentiment: { type: "string", enum: ["positive", "neutral", "negative"] },
    urgency: { type: "string", enum: ["low", "medium", "high"] },
    suggestedAction: { type: "string" },
  },
  required: ["summary", "intent", "sentiment", "urgency", "suggestedAction"],
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const toText = (c) => c.messages.map((m) => `${m.sender}: ${m.text}`).join("\n");

async function generate(contents, config) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const models = [process.env.GEMINI_MODEL, "gemini-3.5-flash-lite", "gemini-3.1-flash-lite"];
  let lastError;

  for (const model of new Set(models)) {
    try {
      console.log(`Trying ${model}...`);
      const response = await ai.models.generateContent({
        model,
        contents,
        config: { ...config, httpOptions: { timeout: 15000 } },
      });
      console.log(`${model} replied`);
      return response.text;
    } catch (err) {
      console.log(`${model} failed:`, err.status ?? err.name);
      if (err.status && ![429, 500, 503, 504].includes(err.status)) throw err;
      lastError = err;
      await sleep(1000);
    }
  }
  throw lastError;
}

export async function analyzeChat(conversation) {
  const text = await generate(
    `Analyze this chat for a home services marketplace (service: ${conversation.service}). Reply in English.\n\n${toText(conversation)}`,
    { responseMimeType: "application/json", responseJsonSchema: schema }
  );
  return JSON.parse(text);
}

export async function replyToCustomer(conversation) {
  return generate(toText(conversation), {
    systemInstruction: `You are DukaanKonnect's chat assistant for the ${conversation.service} service.
Always reply in simple, friendly English, even if the customer writes in Hindi or Hinglish.
Keep it to 2-3 short sentences, plain text with no markdown. Collect the problem, address area and preferred time, without asking again for details already given. Never invent prices or confirm a booking; say the team will confirm. For sparking or gas leaks, give basic safety advice first. Return only your reply.`,
  });
}