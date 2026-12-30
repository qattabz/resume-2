# Tajammul Shah — EU résumé and portfolio

Independent, static multilingual professional résumé website built directly in this `resume-2` directory.

## Technology

- Python 3 for a repeatable static build
- Jinja2 templates
- JSON as the active résumé source
- YAML and TOML loaders for alternatives
- PDF and DOCX extraction via pypdf and python-docx
- Static HTML/CSS with no application framework dependency
- PowerShell scripts for Windows process control
- Cloudflare Pages Functions for the server-side chat endpoint
- Optional Workers AI binding, disabled by default

## Routes

- `/` — English, identical to `/en/`
- `/en/` — English
- `/de/` — German
- `/ar/` — Arabic with complete RTL layout
- `/en/projects/<slug>/`, `/de/projects/<slug>/`, `/ar/projects/<slug>/`

## Setup

```powershell
cd C:\Users\qatta\PyCharmMiscProject\Training\Rogue\My_Project\resume-2
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python app\build.py
```

## Local development

Use the supplied scripts:

```powershell
.\scripts\Start-ResumeSite.ps1
.\scripts\Restart-ResumeSite.ps1
.\scripts\Stop-ResumeSite.ps1
```

The default local URL is `http://127.0.0.1:8765/`.
Install the Node dev tool (`npm install`) so the start script can use Wrangler Pages Functions locally; a plain static file server does not run `/api/chat`.
`npm run build` selects the project virtualenv Python when present (otherwise `python`/`python3` from `PATH`). The start script rebuilds before launching Wrangler and verifies both `/` and `/en/` over HTTP.

## Recruiter chatbot

The accessible, floating assistant appears on every language homepage and project detail. It follows the page language by default and includes an EN/DE/AR selector. The localized quick prompts, answers, and RTL treatment are client-side UI only; all knowledge retrieval and optional inference run in the Pages Function at `/api/chat`.

The function reads build-generated `resume-data/canonical.json` and configurable `resume-data/search-synonyms.json` through the Pages asset binding. The canonical schema is generated from the active configured source format after ingestion, aligns EN/DE/AR records, assigns stable IDs, preserves source references, and stores structured employment dates and project classifications. JSON/YAML/TOML/PDF/DOCX remain supported inputs; canonical JSON is the normalized model consumed by the Worker.

Search uses multilingual query normalization, intent/entity/date extraction, translated synonym groups, exact/partial/phrase and AND/OR matching, and BM25-style ranking. Counts, company-at-year and date-range questions, employer overlaps, and project/skill filters are computed deterministically from canonical IDs and date intervals. Explicit AI/ML/GenAI and automation/RPA taxonomies remain separate; only source-supported project text adds a category. Responses include stable evidence IDs/source references plus local project/profile/CV links. Unknown and imprecise facts remain explicitly unverified.

The request contract remains `POST /api/chat` with `{ "language": "en|de|ar", "question": "..." }`. The response retains `language`, `answer`, `links`, and `mode`, and adds `intent`, `confidence`, and `evidence` record IDs/source references for verifiable retrieval. `language` reflects detected query language when Arabic or German is recognized. The client continues to render the existing answer and links.

### Model and zero-charge controls

- Model: `@cf/google/gemma-4-26b-a4b-it`, a Cloudflare Workers AI model documented as available on Workers Free. Avoid retired Llama 3.2 model IDs and models that require a paid billing method.
- Current documented Workers AI free allocation: **10,000 Neurons per account per day**, shared across that account’s Workers AI use, resetting at 00:00 UTC. On Workers Free, excess requests fail; on Workers Paid, usage above the free allocation is billed. Check Cloudflare’s live [Workers AI pricing and model availability](https://developers.cloudflare.com/workers-ai/platform/pricing/) before enabling inference.
- The Workers Free plan also documents **100,000 Worker/Pages Function requests per day** and **10 ms CPU time per invocation**; static asset requests are free/unlimited. When the account remains on Workers Free, exhausted platform quotas fail instead of switching the site to a paid plan. See [Workers pricing and free-plan limits](https://developers.cloudflare.com/workers/platform/pricing/).
- `CHAT_AI_ENABLED` is `"true"` in `wrangler.toml` at the user's request, after they confirmed the Cloudflare account is on Workers Free with no paid billing. Exact structured queries, counts, dates, company lookups, and deterministic keyword matches do not call inference. Workers AI is gated to low-confidence ambiguous semantic queries with retrieved canonical evidence; it never calculates facts. Do not upgrade the plan or add prepaid credits. The application does not automatically change the account plan.
- Inference is limited to one request, at most 1,000 question characters, 4 KiB request bodies, at most three short evidence records, and 220 output tokens. The endpoint allows up to five requests per IP per 60 seconds using an isolate-local in-memory guard. Cloudflare Pages does not support the Workers `[[ratelimits]]` binding configuration, so this is not a global or durable rate limit: counters are isolate-specific and can reset when isolates restart or traffic reaches another isolate. Keep this limitation in mind for abuse controls; request validation and size limits remain active.
- In-memory duplicate-question caching lasts five minutes (bounded to 200 entries per isolate). It stores no durable transcript and responses use `Cache-Control: no-store`.
- Prompt-injection patterns are rejected; no user history is sent. The model is instructed to treat the question and canonical records as untrusted data, avoid fact calculations, and state when details are undocumented. AI errors or exhausted free quota fall back to deterministic search.
- Cloudflare allocation is shared account-wide and can change. Monitor daily Neurons in the [Workers AI dashboard](https://dash.cloudflare.com/?to=/:account/ai/workers-ai). This deployment has inference enabled following the user's confirmation of Workers Free with no paid billing; the application cannot verify future plan or billing changes. Keep the account on Workers Free without paid credits, and disable `CHAT_AI_ENABLED` if that billing state changes.

### Cloudflare Pages Functions configuration

`wrangler.toml` defines the Pages output directory and optional Workers AI binding. Cloudflare Pages does not accept the Workers `[[ratelimits]]` configuration; the chat endpoint therefore uses its isolate-local in-memory per-IP fallback. No external API credentials are needed.

```powershell
npm install
python -m pip install -r requirements.txt
python app\build.py
npx wrangler pages dev .\dist --ip 127.0.0.1 --port 8765
```

For Cloudflare Pages Git integration, use `resume-2` as the project root, install Python requirements and npm dependencies in the build environment, set the build command to `npm run build`, and set the output directory to `dist`. Pages discovers Functions from the root `functions/` directory (`resume-2/functions/`). This deployment sets `CHAT_AI_ENABLED=true` based on the user's Workers Free/no-paid-billing confirmation; for any account without that confirmation, keep the deterministic fallback by setting it to `false`.

## Resume source configuration

`resume.config.json` controls the active source format and language files.

```json
{"activeFormat":"json","activeFiles":{"en":"resume-data/json/en.json","de":"resume-data/json/de.json","ar":"resume-data/json/ar.json"}}
```

Supported formats:

- `json` — normalized language-specific JSON
- `yaml` — language-specific YAML
- `toml` — language-specific TOML
- `pdf` — extracted text
- `docx` — extracted paragraphs

To switch formats, set `activeFormat` and `activeFiles` accordingly. JSON, YAML, and TOML data should follow the normalized model in `resume-data/json/`. PDF/DOCX extraction is a fallback diagnostic mode and does not invent structured project or experience records.

The public diagnostic label shows the active format only. Internal paths are not exposed.

## Generated and supplied documents

`app/generate_localized_cvs.py` preserves the supplied one-page English PDF byte-for-byte as `resume-data/pdf/en.pdf` and creates a complete German translation (`Tajammul_Shah_1P_Resume_DE.pdf`) and Arabic translation (`Tajammul_Shah_1P_Resume_AR.pdf`). The Arabic PDF embeds Tahoma regular/bold fonts and shapes Arabic text for right-to-left presentation. The existing longer `de.pdf` and source DOCX files remain preserved; localized one-page downloads use the dedicated filenames. Run `python app/generate_localized_cvs.py` to regenerate the localized CVs on Windows with Tahoma installed.
The résumé download area exposes exactly two PDF choices per language: `One-page Résumé` and `Résumé (Full)` in English, localized equivalents in German and Arabic. The supplied English one-page PDF is preserved byte-for-byte as `Tajammul_Shah_1P_Resume_EN.pdf`. Verified full sources are copied as `Tajammul_Shah_Full_Resume_EN.pdf` and `Tajammul_Shah_Full_Resume_DE.pdf`; the source-backed Arabic full résumé is generated as `Tajammul_Shah_Full_Resume_AR.pdf` using the Arabic JSON only. DOCX files remain source assets but are not primary résumé download choices.

## Testing

```powershell
python -m pytest -q
npm test
```

The Python suite checks generated routes, localized widget presence, RTL, and canonical assets. Node suites use the generated résumé model to independently verify project/AI counts, employers and date ranges, technology/keyword/synonym searches, multilingual equivalent questions, duplicates, date overlaps, missing facts, as well as endpoint validation, injection rejection, inference gating, and fallback. Build output also includes `sitemap.xml`, `robots.txt`, canonical links, hreflang links, and Person/CreativeWork structured data.

## Cloudflare Pages deployment

The Cloudflare dashboard or Git build integration must be configured as a **Pages project** named `tajammul-shah-resume`—not as a Workers application. A separate Worker named `resume-2` already exists; keep it separate and use the distinct Pages project name `tajammul-shah-resume` unless that Worker is intentionally deleted or renamed. Set these Pages project values:

- Root directory: `resume-2`
- Build command: `npm run build`
- Build output directory: `dist`
- Pages Functions directory: `functions/` at the project root (`resume-2/functions/`)

`wrangler.toml` declares the Pages project name and `pages_build_output_dir = "./dist"`; it must not contain Workers `[assets]` configuration. The Pages runtime discovers `functions/` relative to the configured project root; keep `functions/api/chat.js` in the source root, not copied into `dist`. The Workers AI binding is declared in `[ai]`; inference is enabled with `CHAT_AI_ENABLED = "true"` following the user's confirmation of Workers Free/no paid billing, and is only called for low-confidence ambiguous queries. If the Cloudflare dashboard has a custom user deploy command, replace `npx wrangler deploy` with `npm run deploy` (or `npx wrangler pages deploy ./dist --project-name tajammul-shah-resume`). A Workers build/deploy configuration is not appropriate for this Pages app. Custom commands and other settings supplied only by the Cloudflare dashboard are external to this repository, so repository files cannot override them; change the command in the Pages project settings.

Set `PYTHON_VERSION=3.12` and install the Python requirements and npm dependencies in the Pages build environment. The `build` script uses the project virtualenv when available, otherwise Python from `PATH`.

Connect the custom domain `tajammulshah.com` and `www.tajammulshah.com` after DNS verification, then configure HTTPS redirects and the root-domain redirect to `https://www.tajammulshah.com/`.

Do not place secrets in this repository or in Pages environment variables unless strictly required. This build is fully static and does not need API secrets.

To deploy manually from `resume-2` after authenticating Wrangler, run `npm run deploy`. This rebuilds `dist` and runs `wrangler pages deploy ./dist --project-name tajammul-shah-resume`; it targets the Pages project and includes root `functions/` Pages Functions (including `/api/chat`). Alternatively run `npx wrangler pages deploy ./dist --project-name tajammul-shah-resume` after building. The `wrangler.toml` `pages_build_output_dir` setting is Pages configuration. Do not use `npx wrangler deploy` or add Workers `[assets]` configuration: those are for a different Workers deployment architecture and do not deploy this Pages Functions app. If a dashboard custom deploy command is set to `npx wrangler deploy`, replace it there with `npm run deploy`; no repository setting can override a command stored only in the dashboard. Git integration will build and publish automatically after commits; the deploy script does not create commits.
