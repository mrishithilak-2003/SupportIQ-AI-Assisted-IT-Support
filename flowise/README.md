# Flowise workflow

The local Flowise 1.8.2 chatflow is named **SupportIQ - AI-Assisted IT Support**.

The visible workflow uses the SupportIQ Knowledge Base, Ollama `nomic-embed-text` embeddings, an In-Memory Vector Store, a Conversational Retrieval QA Chain and Ollama `qwen2.5:7b` (temperature `0.2`). Source-document return is enabled in the chatflow shown during testing.

The Flowise export JSON is not included in this initial bundle. Export the chatflow from the local Flowise canvas, inspect the JSON for credentials, private identifiers and environment-specific values, then add a sanitized export here if it is safe to share.
