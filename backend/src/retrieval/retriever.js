import { qdrant } from "../database/qdrant.js";
import { generateEmbedding } from "../embeddings/embeddingService.js";

export async function retrieveChunks(question, limit = 20) {

    const queryVector = await generateEmbedding(
        question,
        "query"
    );

    const results = await qdrant.query(
        process.env.COLLECTION_NAME,
        {
            vector: queryVector,
            limit,
            with_payload: true
        }
    );

    return results.points.map(result => ({
        score: result.score,
        ...result.payload
    }));
}
