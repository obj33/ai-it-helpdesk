# Relay — AI IT Help Desk

Relay is a portfolio-ready IT service desk prototype that combines a searchable support knowledge base, explainable NLP retrieval, ticket triage and a responsive dashboard.

## Run it

Open `index.html` locally or serve the directory:

```sh
python -m http.server 8000
```

Visit http://localhost:8000. No API key, backend or paid account required.

## Features
- Natural language issue analysis using TF-IDF vectors and cosine similarity.
- Grounded troubleshooting recommendations and visible source IDs/similarity scores.
- Rule-based security priority escalation and automatic category suggestions.
- Create tickets, change status, search, filter and download a CSV.
- Browser-local persistence; illustrative tickets are seeded on first launch.
- Responsive, accessible interface.

## Architecture

```mermaid
flowchart LR
  A[Issue description] --> B[Tokenization]
  B --> C[TF-IDF vectors]
  D[Original knowledge base] --> C
  C --> E[Cosine similarity ranking]
  E --> F[Recommendation and source IDs]
  F --> G[Ticket form]
  G --> H[Browser localStorage]
```

The vocabulary is indexed from eight original knowledge articles. Similarity measures lexical relevance, **not diagnostic confidence**. Security keywords raise priority. Unmatched requests fall back to human support rather than inventing a solution.

| File | Purpose |
| --- | --- |
| index.html | Accessible app structure |
| style.css | Responsive dashboard |
| engine.js | Pure retrieval and triage functions |
| app.js | Interface, tickets and local persistence |
| test.js | Automated retrieval tests |

## Tests

Run `node test.js` (Node.js 18+). No dependencies.

## Privacy & limitations

This is a self-contained portfolio prototype, not an enterprise ticketing system. It does not send data to a third-party API or use a generative LLM. Tickets are local to the current browser, without authentication or synchronization. Never enter credentials or confidential workplace information. Recommendations are not guaranteed diagnoses, and technical staff should verify them.

## Future improvements
- Server-side LLM integration with citations and prompt-injection defenses.
- Authenticated FastAPI backend, database and RBAC.
- Embedding-based hybrid search, evaluation dataset and observability.
- Production deployment, rate limits and privacy controls.

## Interview discussion
Explain tokenization, inverse document frequency, cosine similarity, threshold tradeoffs, local persistence, CSV injection defenses and the difference between retrieval and generative AI.


## Local Python companion API

The [Portfolio Retrieval API](https://github.com/obj33/ai-portfolio-api) adds a separately runnable BM25 retrieval service, SQLite ticket metadata, bearer-token authentication, bounded JSON input, and a structured evidence contract for a future model adapter. Run the API's Python unit/integration tests and use its /retrieve endpoint with domain `relay` or see its README for setup. The original public demo remains entirely browser-local; it is not connected to the API or a generative LLM. The API is a local educational prototype, not production hosting.
