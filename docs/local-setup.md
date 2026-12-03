# Local setup

This guide describes the local development arrangement used for the prototype. It is not a one-click deployment guide: the Flowise and n8n workflow exports are not part of this initial bundle.

## Prerequisites

- Windows with Docker Desktop available for the n8n container.
- Node.js and npm, with Flowise 1.8.2 installed globally in the recorded setup.
- Ollama installed and running locally.
- The local models `nomic-embed-text` and `qwen2.5:7b` available in Ollama.
- Visual Studio Code and the Live Server extension (or another static file server).
- The Flowise chatflow and n8n workflow configured locally.

## Start the local services

1. Start Docker Desktop.
2. Start the existing n8n container if it is stopped:

   ```cmd
   docker start n8n
   ```

3. Open n8n at `http://localhost:5678`.
4. Start Flowise in a terminal:

   ```cmd
   flowise start
   ```

5. Confirm Flowise is reachable at `http://localhost:3000`.
6. Make sure Ollama is running and the required models are available:

   ```cmd
   ollama list
   ```

## Start the frontend

1. Open the `frontend` folder in VS Code.
2. Open `index.html`.
3. Choose **Open with Live Server**.
4. The recorded browser origin is `http://127.0.0.1:5500`.

## Webhook configuration

The current `frontend/script.js` uses:

```js
const WEBHOOK_URL = "http://localhost:5678/webhook-test/supportiq";
```

This is a local test URL. The n8n Webhook node must be in **Listen for test event** mode before submitting from the UI.

For a persistent local workflow, activate/publish the n8n workflow and replace the test URL with the node's production webhook URL, typically using the local `/webhook/` path. Keep the URL aligned with the actual webhook path configured in n8n.

In the n8n Webhook node, configure the allowed origin for the Live Server page as:

```text
http://127.0.0.1:5500
```

The frontend sends the question as `application/x-www-form-urlencoded` to avoid the JSON preflight behavior encountered during local browser testing.

## Important

- The browser uses `localhost` to reach the local n8n service only on the same computer.
- The n8n HTTP Request node uses the Docker-to-host address `host.docker.internal` for the local Flowise service in the recorded setup.
- The Flowise nodes use the local Ollama endpoint.
- Do not expose the n8n editor, Flowise admin UI, Ollama port, or local test webhook publicly without authentication and appropriate network controls.
