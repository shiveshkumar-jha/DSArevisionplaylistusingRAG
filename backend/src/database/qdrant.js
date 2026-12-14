import { QdrantClient } from "@qdrant/js-client-rest";
import { randomUUID } from "crypto";

const COLLECTION = process.env.COLLECTION_NAME;

export const qdrant = new QdrantClient({
    url: process.env.QDRANT_URL,
    apiKey: process.env.QDRANT_API_KEY || undefined
});

export async function initializeCollection() {

    const collections = await qdrant.getCollections();

    const exists = collections.collections.some(
        collection => collection.name === COLLECTION
    );

    if (!exists) {
        await qdrant.createCollection(COLLECTION, {
            vectors: {
                size: 384,
                distance: "Cosine"
            }
        });

        console.log("Qdrant collection created!");
    } else {
        console.log("Qdrant collection already exists!");
    }
}

export async function insertChunks(chunks) {

    const points = chunks.map(chunk => ({
        id: randomUUID(),

        vector: chunk.embedding,

        payload: {
            video_id: chunk.video_id,
            title: chunk.title,
            language: chunk.language,

            text: chunk.text,

            start: chunk.start,
            end: chunk.end,
            duration: chunk.duration,

            chunk_index: chunk.chunk_index
        }
    }));

    // Insert in batches to avoid oversized requests.
    for (let i = 0; i < points.length; i += 64) {

        await qdrant.upsert(COLLECTION, {
            wait: true,
            points: points.slice(i, i + 64)
        });

    }

    console.log(`Inserted ${points.length} chunks`);
}