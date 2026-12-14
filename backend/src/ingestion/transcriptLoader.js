import fs from "fs/promises";
import path from "path";

export async function loadTranscripts(folderPath) {
    const files = await fs.readdir(folderPath);

    const jsonFiles = files.filter(
        file => file.endsWith(".json")
    );

    const transcripts = [];

    for (const file of jsonFiles) {
        const filePath = path.join(folderPath, file);

        try {
            const content = await fs.readFile(
                filePath,
                "utf-8"
            );

            const transcript = JSON.parse(content);

            if (
                !transcript.video_id ||
                !transcript.title ||
                !Array.isArray(transcript.segments)
            ) {
                console.warn(`Invalid transcript: ${file}`);
                continue;
            }

            transcripts.push(transcript);

            console.log(`Loaded: ${transcript.title}`);

        } catch (error) {
            console.error(
                `Failed to load ${file}:`,
                error.message
            );
        }
    }

    console.log(`Total transcripts: ${transcripts.length}`);

    return transcripts;
}