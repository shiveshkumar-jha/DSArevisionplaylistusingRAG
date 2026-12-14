export function createChunks(
    transcript,
    targetWords = 280,
    overlapWords = 50
) {
    const chunks = [];

    let currentSegments = [];
    let currentWordCount = 0;

    function wordCount(text) {
        return text.trim().split(/\s+/).filter(Boolean).length;
    }

    function saveChunk() {
        if (!currentSegments.length) return;

        const text = currentSegments
            .map(segment => segment.text)
            .join(" ");

        chunks.push({
            video_id: transcript.video_id,
            title: transcript.title,
            language: transcript.language,

            text,

            start: currentSegments[0].start,
            end: currentSegments[currentSegments.length - 1].end,

            duration: transcript.duration,

            chunk_index: chunks.length
        });
    }

    for (const segment of transcript.segments) {

        if (!segment.text?.trim()) continue;

        const words = wordCount(segment.text);

        if (
            currentWordCount >= targetWords &&
            currentSegments.length > 0
        ) {
            saveChunk();

            // Retain a small overlap from previous chunks.
            let overlap = [];
            let overlapCount = 0;

            for (
                let i = currentSegments.length - 1;
                i >= 0;
                i--
            ) {
                const count = wordCount(currentSegments[i].text);

                if (overlapCount + count > overlapWords) break;

                overlap.unshift(currentSegments[i]);
                overlapCount += count;
            }

            currentSegments = overlap;
            currentWordCount = overlapCount;
        }

        currentSegments.push(segment);
        currentWordCount += words;
    }

    saveChunk();

    return chunks;
}