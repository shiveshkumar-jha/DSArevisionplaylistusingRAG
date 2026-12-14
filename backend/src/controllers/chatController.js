
import { retrieveChunks } from "../retrieval/retriever.js";
import { generateAnswer } from "../rag/ragService.js";

export async function chat(req, res) {
  try {
    const { question } = req.body;

    if (!question) {
      return res.status(400).json({
        error: "Question is required"
      });
    }

    // Retrieve relevant transcript chunks
    const chunks = await retrieveChunks(question, 5);

    console.log("Retrieved chunks:", chunks.length);

    // Pass chunks as the second argument
    const answer = await generateAnswer(question, chunks);

    return res.status(200).json({
      success: true,
      question,
      answer,
      sources: chunks
    });

  } catch (error) {
    console.error("Chat error:", error);

    return res.status(500).json({
      error: error.message
    });
  }
}
