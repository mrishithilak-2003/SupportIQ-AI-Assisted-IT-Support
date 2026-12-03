# Architecture

## Request flow

1. The user enters an IT issue in the SupportIQ browser interface.
2. `frontend/script.js` sends the issue description as the `question` field to the n8n webhook.
3. The n8n HTTP Request node calls the Flowise Prediction API.
4. Flowise retrieves relevant content from the SupportIQ document store using Ollama embeddings and the configured in-memory vector store.
5. The Conversational Retrieval QA chain sends the question and retrieved context to `qwen2.5:7b` through Ollama.
6. n8n prepares the response, evaluates the escalation condition, follows the appropriate branch, passes through the audit-log step, and responds to the webhook.
7. The frontend displays the answer and escalation status.

## Local service addresses used during development

| Service | Local address |
|---|---|
| Frontend (Live Server) | `http://127.0.0.1:5500` |
| n8n | `http://localhost:5678` |
| Flowise | `http://localhost:3000` |
| Ollama | `http://localhost:11434` |

These are development addresses only; they are not public service URLs.

## Current request payload

The frontend currently sends only the issue description through the existing `question` field:

```json
{
  "question": "My application is not reachable after deployment"
}
```

The environment, service name and technical-area controls are currently displayed as request context in the UI, but the frontend comment explains that only the issue description is sent to the existing n8n workflow at this stage.

## Flowise components shown in the working canvas

- Document Store: `SupportIQ Knowledge Base`
- Ollama Embeddings: `nomic-embed-text`
- Vector Store: In-Memory Vector Store
- Retrieval chain: Conversational Retrieval QA Chain
- Chat model: Ollama `qwen2.5:7b`, temperature `0.2`
- Source-document return: enabled in the visible chatflow configuration

## n8n workflow shown in the project

`Support Request → AI Troubleshooting → Prepare Request → Escalation Check → (Escalate / No Escalation) → Audit Log → Support Response`

The `Audit Log` node is configured to insert fields for the user question, AI answer, timestamp and escalation status into a table named `SupportIQ_Audit_Log`. Confirm the stored rows in the target n8n table before treating persistence as fully verified.
