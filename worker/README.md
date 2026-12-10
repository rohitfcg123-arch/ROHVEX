# ROHVEX Website AI Worker

This directory contains the Cloudflare Worker used by `https://rohvex.tech/create-website.html`.

## Cloudflare Git integration settings

- Repository: `rohitfcg123-arch/ROHVEX`
- Project / Worker name: `rohvex-website-ai`
- Root directory / Path: `worker`
- Build command: leave blank
- Deploy command: `npx wrangler deploy`
- Preview command: leave the Cloudflare default (preview builds can be disabled if they cause deployment confusion)

The Wrangler configuration is in this directory: `wrangler.toml`. The Worker entry point is `src/index.js`.

## Required secret after first deployment

In Cloudflare Dashboard, open the `rohvex-website-ai` Worker:

1. Settings → Variables and Secrets.
2. Add a secret named `GEMINI_API_KEY`.
3. Paste the Google AI Studio API key as its value.
4. Save and redeploy the Worker.

Do not add the Gemini key as a GitHub token, repository variable, frontend JavaScript value, or plain-text Wrangler `vars` entry.

The model is configured as `gemini-2.5-flash` in `wrangler.toml`. Change `GEMINI_MODEL` there if Google changes model availability.

## Endpoint

The website calls:

`POST https://rohvex-website-ai.rohit-fcg123.workers.dev/api/generate`

The Worker accepts requests only from `https://rohvex.tech`, validates input, calls Gemini server-side, and returns a bounded JSON website-content specification. The browser renders the returned content into the existing preview template.

## Important production note

CORS is not authentication and does not stop direct scripted requests. Before promoting this builder for unrestricted public use, configure Cloudflare rate limiting/WAF rules for this Worker endpoint and monitor Gemini quota and billing. The Worker enforces request size and input limits but does not implement a globally reliable per-user quota.
