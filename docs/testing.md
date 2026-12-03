# Testing notes

The following checks were performed during local development. They are practical smoke tests, not a formal benchmark.

## Flowise RAG checks

| Test | Observed result |
|---|---|
| General troubleshooting knowledge-base question | The chatflow returned a structured answer and source-document chips. |
| Specific application-deployment question | The answer included symptoms and possible causes described in the retrieved context. |
| Asked for an exact command not found in the documents | The model stated that the knowledge base did not provide a specific command and gave general investigation steps instead. |
| Unrelated football question | The model identified the question as outside the IT-support document scope. |

## n8n / API checks

- A POST request to the local n8n test webhook was sent with a `question` field.
- The response contained the question, an AI-generated answer and an escalation status.
- A saved n8n execution screenshot shows the complete no-escalation route through the audit-log and webhook-response nodes as succeeded in 7.31 seconds.
- The browser frontend was also tested against the local webhook; a successful UI capture shows the generated investigation text and escalation status in the result panel.

## Follow-up checks before calling it complete

- Verify that a new audit-log row is actually persisted in `SupportIQ_Audit_Log` after a fresh request.
- Test the escalation branch with a request that should meet the current escalation condition.
- Test missing/invalid questions and unavailable Flowise/Ollama services.
- Confirm the returned source documents are relevant for each test question.
- Re-test after a full restart to understand the in-memory vector-store behavior.
