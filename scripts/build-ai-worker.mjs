import { build } from "esbuild";
await build({
  entryPoints: ["scripts/ai-worker-entry.mjs"],
  bundle: true,
  format: "esm",
  platform: "browser",
  target: "es2022",
  minify: true,
  outfile: "public/bax-ai-worker.js",
  legalComments: "eof",
});
