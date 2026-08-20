# CivicPulse — Modular Hackathon Prototype

CivicPulse transforms citizen infrastructure reports into verified incidents, explainable risk scores, and action recommendations. This repository is the modular version of the original single-file prototype.

## Project structure

```text
CivicPulse-Modular/
├── index.html
├── README.md
└── src/
    ├── css/
    │   └── styles.css
    └── js/
        ├── 00-react-hooks.js
        ├── 01-icons.js
        ├── 02-data.js
        ├── 03-ai-service.js
        ├── 04-store.js
        ├── 05-router.js
        ├── 06-ui-primitives.js
        ├── 07-signature.js
        ├── 08-charts.js
        ├── 09-map.js
        ├── 10-notifications.js
        ├── 11-shell.js
        ├── 12-landing.js
        ├── 13-report.js
        ├── 14-command-center.js
        ├── 15-incidents.js
        ├── 16-incident-detail.js
        ├── 17-field-operations.js
        ├── 18-risk-map.js
        ├── 19-analytics.js
        ├── 20-settings.js
        └── 21-app.js
```

## Run locally

1. Open the folder in VS Code.
2. Install/use the **Live Server** extension, or serve the folder with any static HTTP server.
3. Open `index.html` through the local server.

A local server is recommended because browser security rules can block some functionality when opening HTML directly with `file://`.

## Important hackathon note

The current `03-ai-service.js` contains the prototype's mock AI service. It is deliberately isolated so it can later be replaced with calls to the CivicPulse FastAPI backend without rewriting the UI pages.

The prototype currently demonstrates: citizen reporting, multimodal evidence flow, incident correlation/deduplication, explainable risk scoring, emerging-risk prediction, field operations, analytics, and action-plan generation.

## Suggested next backend integration

```text
React UI
   ↓ REST / WebSocket
FastAPI backend
   ├── /reports
   ├── /incidents
   ├── /risk
   ├── /field-operations
   └── /analytics
        ↓
SQLite / PostgreSQL
        ↓
AI Fusion Pipeline → Risk Engine → LLM Action Summary
```

## GitHub

Do not commit API keys or `.env` files. Add secrets through environment variables when the real AI/backend services are connected.
