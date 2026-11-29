# Bax AI: local inference and grounded portfolio search

Bax AI has two clearly distinguished modes. Portfolio search ranks verified notes in the browser and returns bounded extractive summaries with source links. Local AI uses an actual Qwen2.5 1.5B Instruct model through WebLLM 0.2.89 and WebGPU, running in a dedicated worker. It does not call an inference API or require a key.

## Start and build

`npm ci`, then `npm run dev`. `predev` and `prebuild` bundle `scripts/ai-worker-entry.mjs` with esbuild into `public/bax-ai-worker.js`. This generated file is ignored in Git and rebuilt by Vercel and CI. `npm test` checks retrieval, unsupported personal questions, and summary bounds. `npm run build` checks TypeScript and builds the six case study routes.

The active Next.js entry points are in root `app/`. Shared UI and project data live in `src/components/` and `src/lib/`. The original project also contains a legacy `src/app/` tree; Next.js uses the root `app/` tree.

## Local model

- Download starts only when the visitor chooses **Enable local AI**. Expect around 1 GB of model files and roughly 2 GB GPU memory, depending on the browser and shader support.
- Use `Qwen2.5-1.5B-Instruct-q4f16_1-MLC` where shader-f16 is available; otherwise use the q4f32 variant.
- The first load requires network access to Hugging Face and MLC for weights and the GPU runtime. WebLLM/browser caches can speed later loads. Cache retention is not guaranteed.
- Conversation text remains in React component memory. There is no chat endpoint, transcript upload, API key, or paid inference service. Refreshing or leaving the page clears the conversation.
- The interface supports streaming, cancellation, reset, loading progress, retry, and returning to search. Loading failures leave portfolio search usable.
- Small local models are fallible. Prompt instructions are not a guarantee of factual accuracy. Known unsupported personal topics are blocked before generation, portfolio questions receive verified notes, and general coding questions do not receive unrelated project citations. Source links let visitors inspect the evidence.

## Knowledge maintenance

`src/lib/projects.ts` holds the complete project collection; `project-details.ts` holds the six curated case studies. `knowledge.ts` derives notes from those sources and separately defines education and work history. The TTI research role and personal drone implementation are intentionally distinct. Update the underlying evidence when adding measured results. Never silently upgrade a local demo or deployment template to a running cloud service.

## Browser checks

Test search, an unknown personal question, one generated project answer, one general technical question, stop/reset, failed/cancelled loading, mobile navigation, project filters, and direct case-study URLs. WebGPU availability is device-dependent; search is the fallback, not an imitation of generative AI.
