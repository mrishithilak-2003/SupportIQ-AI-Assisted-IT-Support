# Project status

## Implemented and tested in the local prototype

- Responsive HTML/CSS/JavaScript support console.
- Flowise 1.8.2 RAG chatflow with the SupportIQ Knowledge Base.
- Ollama embeddings using `nomic-embed-text`.
- In-Memory Vector Store retrieval.
- Ollama chat model using `qwen2.5:7b` at temperature `0.2`.
- n8n webhook calling the Flowise Prediction API.
- Response preparation and escalation decision paths in n8n.
- Local browser request/response path tested; a successful investigation result was displayed in the UI.

## Configured; verify before making stronger claims

- The n8n Audit Log node is configured to insert request, answer, timestamp and escalation-status fields into `SupportIQ_Audit_Log`. Confirm the table rows to verify persistence.
- Exported Flowise and n8n workflow JSON files have not yet been added to this source bundle.

## Known limitations

- The project runs locally and has no public live demo in this repository snapshot.
- The frontend defaults to the n8n test webhook URL.
- The vector store is in-memory; durable persistence across restarts is not guaranteed.
- The knowledge base is a small prototype corpus, not a complete enterprise support knowledge base.
- Production authentication, authorization, monitoring, robust failure handling and deployment hardening remain future work.
