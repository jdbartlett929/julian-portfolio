# Julian Bartlett — engineering portfolio

[Visit the portfolio](https://julian-portfolio-teal.vercel.app/)

A Next.js portfolio with seven featured engineering case studies, a searchable 29-project collection, responsive navigation, and Bax AI.

## Bax AI

Portfolio search works immediately from verified local notes. Visitors can optionally load Qwen2.5 1.5B through WebLLM for real, streaming generation on their device. There is no inference API, API key, or chat server. The first model download is about 1 GB and requires a compatible WebGPU browser. See [architecture and limitations](docs/BAX-AI.md).

## Run and verify

```sh
npm ci
npm run dev
npm test
npm run build
```

Development and production builds automatically bundle the local AI worker. GitHub Actions runs the retrieval tests and production build on pushes and pull requests.

The active app lives in root `app/`; shared UI and evidence live in `src/components/` and `src/lib/`. Update project entries in `src/lib/projects.ts` and case studies in `src/lib/project-details.ts`. Keep outcome statements tied to verified runs, and distinguish local demos from running cloud services.

## Featured addition: QueryScope

[Live SQL lab](https://queryscope-julian.vercel.app/) · [Source and tests](https://github.com/jdbartlett929/queryscope)

QueryScope runs real SQLite in a browser worker, with deterministic sample data, query plans, index experiments, and CSV export. Its project card uses a screenshot of the working application.

## Deployment

The existing GitHub repository is connected to the `julian-portfolio` Vercel project. Keep private `.env` files out of version control. `public/bax-ai-worker.js` is generated during each build.
