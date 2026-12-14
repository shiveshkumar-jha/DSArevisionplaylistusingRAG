VideoRAG build plan
1. Phase 1 – Data ingestion
   First priority
   Load 100 transcripts, validate JSON, chunk text and preserve timestamps.
2. Phase 2 – Embeddings and Qdrant
   
   Generate embeddings, create collection, insert points and verify stored metadata.
3. Phase 3 – Advanced retrieval
   
   Hybrid search, reranking, adjacent chunks and video-level aggregation.
4. Phase 4 – RAG generation
   
   ai integration, grounded answers and timestamp citations.
5. Phase 5 – React frontend
   
   Chat dashboard, YouTube player, timestamp navigation and transcript display.
6. Phase 6 – RAG evaluation
   
   Build 50–100 evaluation questions and benchmark retrieval performance.
7. Phase 7 – Deployment
   
   Deploy React, Node API and persistent Qdrant storage.


>>>Ingestion pipeline — preparing your knowledge base
100 JSON transcript files

Original YouTube transcripts

transcriptLoader.js

Read and parse JSON files

chunker.js

Split transcript into smaller overlapping chunks

embeddingService.js

Convert text into 384-dimensional vectors

qdrant.js

Store vectors and transcript meta


>>>React frontend

POST /api/chat — question

server.js → chatRoutes.js

HTTP request routing

chatController.js

Extract question and coordinate operations

retriever.js

Generate query embedding and search Qdrant

ragService.js

Build context and call Groq LLM

Answer + source timestam