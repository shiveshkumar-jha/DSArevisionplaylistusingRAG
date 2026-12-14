import "dotenv/config";

import path from "path";
import { fileURLToPath } from "url";

import { loadTranscripts } from "./transcriptLoader.js";
import { createChunks } from "./chunker.js";
import { generateEmbedding } from "../embeddings/embeddingService.js";
import {
  initializeCollection,
  insertChunks
} from "../database/qdrant.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function ingest() {
  try {
    console.log("Starting ingestion...");

    // Resolve transcripts directory relative to backend folder
    const transcriptPath = path.resolve(__dirname, "../../transcripts");

    console.log("Transcript folder:", transcriptPath);

    await initializeCollection();

    const transcripts = await loadTranscripts(transcriptPath);

    if (transcripts.length === 0) {
      throw new Error("No valid transcript JSON files found.");
    }

    let allChunks = [];

    for (const transcript of transcripts) {
      const chunks = createChunks(transcript);

      console.log(
        `Created ${chunks.length} chunks: ${transcript.title}`
      );

      allChunks.push(...chunks);
    }

    console.log("Total chunks:", allChunks.length);

    if (allChunks.length === 0) {
      throw new Error("No chunks generated.");
    }

    for (let i = 0; i < allChunks.length; i++) {
      allChunks[i].embedding = await generateEmbedding(
        allChunks[i].text,
        "document"
      );

      if ((i + 1) % 20 === 0) {
        console.log(`Embedded ${i + 1}/${allChunks.length}`);
      }
    }

    console.log("All embeddings generated.");

    await insertChunks(allChunks);

    console.log("INGESTION COMPLETED SUCCESSFULLY!");

  } catch (error) {
    console.error("INGESTION FAILED:", error);
    process.exitCode = 1;
  }
}

ingest();
