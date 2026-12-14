import { pipeline } from "@huggingface/transformers";

let extractor;

export async function initializeEmbeddingModel() {

    if (!extractor) {
        console.log("Loading embedding model...");

        extractor = await pipeline(
            "feature-extraction",
            "Xenova/bge-small-en-v1.5"
        );

        console.log("Embedding model loaded!");
    }

    return extractor;
}

export async function generateEmbedding(text, type = "document") {

    const model = await initializeEmbeddingModel();

    const input = type === "query"
        ? `Represent this sentence for searching relevant passages: ${text}`
        : text;

    const output = await model(input, {
        pooling: "mean",
        normalize: true
    });

    return Array.from(output.data);
}