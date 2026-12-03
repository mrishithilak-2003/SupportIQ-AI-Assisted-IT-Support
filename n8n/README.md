# n8n workflow

The local workflow is named **SupportIQ - AI-Assisted IT Support**.

The canvas contains these steps:

`Support Request → AI Troubleshooting → Prepare Request → Escalation Check → Escalate / No Escalation → Audit Log → Support Response`

The HTTP Request node calls the Flowise Prediction API. The Audit Log node is configured to insert the user question, AI answer, timestamp and escalation status into `SupportIQ_Audit_Log`.

The n8n workflow export is not included in this initial bundle. Export it from the local n8n editor, inspect the JSON for credential references, private IDs, internal URLs and sensitive values, then add a sanitized export here if it is safe to share. Never export or commit n8n credentials or the n8n database/volume.
