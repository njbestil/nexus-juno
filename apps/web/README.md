# Explore Nexus Juno

Run from apps/web with Node 24. Install with `npm ci`, run `npm test`, then `npm run build` and `npm start`. The default http://127.0.0.1:4180 uses your signed-in Codex CLI. Restart after changing settings. Vite preview alone does not run the API.

## OpenAI API

Use the host's secret manager for OPENAI_API_KEY. Set AI_PROVIDER=openai and OPENAI_MODEL to a Responses-compatible model available to your project. For local testing use an ignored .env file. No automatic fallback. Questions, previous exchange and retrieved passages go to the selected service.

## Private deployment

### Render preflight

Use the repository-root [Blueprint](../../render.yaml) with the service root left blank. The free Node service uses Render's assigned port and HTTPS URL. Leave APP_ORIGIN unset unless using a custom domain. Automatic service deploys are disabled. Applying the Blueprint starts the initial deployment.

1. Review the intended Git revision before connecting it. Include apps/web, the three Captain files below, engineering-playbook/agents and approved knowledge files. Exclude local credentials, .tmp, node_modules, dist and private records. Review the product documents the server can retrieve before giving visitors access.
2. Supply OPENAI_API_KEY, OPENAI_MODEL and APP_PASSWORD through Render's secret fields. Use a model available to the API project. Keep the app password separate from the API key.
3. Before releasing, run `npm run check:openai` from apps/web in a trusted environment configured with the same settings and AI_PROVIDER=openai. This makes one billable synthetic request without any user documents. A successful check confirms text generation, not document retrieval.
4. After an approved deploy verify /healthz returns 200, anonymous / returns 401 and an authenticated browser can ask “What is Nexus Juno?” and see a cited answer. Confirm rate limits and usage monitoring before sharing access.
5. If verification fails, suspend the initial service or roll back to the last verified deploy and restore its matching environment settings. Repeat the checks.

### Access and data

Captain questions use the public contents of `captain/about.md`, `captain/faq.md` and `captain/cv/Neil_Bestil_Master_CV.docx` at the repository root. Include these files at runtime. CV contact and personal details can be sent to the configured provider and shown to users. Changes are read on the next question.

Build from the repository with apps/web as working directory. Include the approved engineering-playbook files at their existing relative paths for build and runtime. Exclude credential files, backups and .env files from uploaded artifacts. Knowledge reflects the deployed files, without GitHub synchronization.

Set APP_ORIGIN to the exact public HTTPS origin without trailing slash, APP_PASSWORD to a randomly generated secret of at least 20 characters, and PORT to the internal service port. The app binds to all interfaces only in hosted OpenAI mode. Put it behind an HTTPS reverse proxy preserving Host, block direct public access to the internal port and limit request rates at the proxy. Sign in as juno with APP_PASSWORD. This is shared private access, with one active question at a time. All authorized users see the same knowledge. Keep API credentials server-side.
