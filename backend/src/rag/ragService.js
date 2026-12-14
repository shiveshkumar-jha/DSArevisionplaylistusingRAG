import "dotenv/config";
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  baseURL: "https://api.groq.com/openai/v1"
});
const MODEL = "openai/gpt-oss-120b";

export async function generateAnswer(question, chunks) {
  if (!Array.isArray(chunks)) {
    throw new Error("Chunks must be an array");
  }

  const context = chunks.map((chunk, index) => `
Source ${index + 1}
Title: ${chunk.title}
Timestamp: ${chunk.start} - ${chunk.end}
Transcript: ${chunk.text}
`).join("\n\n");

  const response = await client.chat.completions.create({
    model: MODEL,
    messages: [
      {
        role: "system",
        content: "You are a helpful video revision assistant. Answer using only the provided transcript context. Never invent information."
      },
      {
        role: "user",
        content: `Context:\n${context}\n\nQuestion: ${question}`
      }
    ],
    temperature: 0.3
  });

  return response.choices[0].message.content;
}
