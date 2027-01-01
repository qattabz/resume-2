# Tajammul Shah — EU résumé and portfolio

Independent, static multilingual professional résumé website built directly in this `resume-2` directory.



Project files needed

wrangler.toml
Your current Cloudflare configuration.

package.json
To understand your build scripts and dependencies.

scripts/build.mjs
To integrate the chatbot into your existing build process.

Your shared website HTML/template
The file that generates your navigation, footer, or shared page layout.




current architecture already supports the approach we need:
        Static website generated into ./dist.
        Worker entry point at ./functions/_worker.js.
        API requests routed through the Worker.
        Workers AI binding named AI.
        Chatbot backend can live inside the existing Worker.








## Technology

- Python 3 for a repeatable static build
- Jinja2 templates
- JSON as the active résumé source
- YAML and TOML loaders for alternatives
- PDF and DOCX extraction via pypdf and python-docx
- Static HTML/CSS with no application framework dependency
- PowerShell scripts for Windows process control
- Cloudflare Worker with static assets for the server-side chat endpoint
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
Install the Node dev tool (`npm install`) so the start script can run the Worker locally; a plain static file server does not run `/api/chat`.
`npm run build` selects the project virtualenv Python when present (otherwise `python`/`python3` from `PATH`). The start script rebuilds before launching Wrangler and verifies both `/` and `/en/` over HTTP.

## Recruiter chatbot

The accessible, floating assistant appears on every language homepage and project detail. Its interface follows the page language and includes automatic answer-language detection plus optional EN/DE/AR overrides. The localized quick prompts and RTL treatment are client-side UI; knowledge retrieval and language detection/translation run in the Worker route at `/api/chat`.

Configure the response-language dropdown with `site.chat.languageOptions` in `resume.config.json`; each entry has a `value` language code and a display `label`. Include `{"value":"auto","label":"Auto"}` to retain automatic matching. `site.chat.quickLanguageOptions` controls the compact language buttons and contains `{ "value": "<configured language code>", "label": "<button label>" }` entries (default: `en`/`EN`, `de`/`DE`, `ar`/`AR`). Its language codes must refer to non-Auto entries in `languageOptions`. The rendered selector and quick buttons use these settings.

The Worker reads build-generated `resume-data/canonical.json` and configurable `resume-data/search-synonyms.json` through the static asset binding. The canonical schema is generated from the active configured source format after ingestion, aligns EN/DE/AR records, assigns stable IDs, preserves source references, and stores structured employment dates and project classifications. JSON/YAML/TOML/PDF/DOCX remain supported inputs; canonical JSON is the normalized model consumed by the Worker.

Search uses a versioned 217-intent taxonomy across employment, technical skills, leadership, education, projects, industry applicability, and recruiter-question categories. Classification is hierarchical and multi-label, with English/German/Arabic entity extraction, rule-based confidence bands, contextual follow-up resolution, translated synonyms, BM25 ranking, and deterministic evidence retrieval. Counts, date ranges, employment durations, and project/skill filters are computed from canonical records. Intent confidence is a heuristic, not a calibrated ML probability; the classifier is deterministic, not a trained embedding or ML model. English, German, and Arabic use local deterministic search without Workers AI. Mandarin, Cantonese, French, Spanish, Russian, Urdu, and Hindi also use deterministic local language detection and a defined set of translated recruiter-question patterns; an unrecognized question in these languages receives a localized no-match response rather than an AI-generated interpretation. For these additional languages, project descriptions remain in their documented English source text.

The backwards-compatible request is `POST /api/chat` with a required `question`, optional `language` (`auto` by default; supported local response codes include EN/DE/AR, `zh` for Mandarin, `yue` for Cantonese, and FR/ES/RU/UR/HI), and optional recent `history` for clarifying short follow-ups. Automatic mode detects these languages locally. The seven added languages use explicit local question patterns for common employment, project, skill, education, certification, leadership, date, and aerospace-applicability queries; unsupported wording returns a localized no-match response and does not call Workers AI. Cantonese written without distinguishing Cantonese words can be ambiguous with Mandarin; use `language: "yue"` when necessary. Other languages may require Workers AI for detection and translation. If those services are unavailable, the endpoint returns HTTP 503 rather than silently responding in another language. The response retains `language`, `answer`, `links`, `mode`, `intent`, `confidence`, and `evidence`, and adds `intents`, intent categories, confidence band, registry version, extracted entities, and `contextUsed`. Industry answers distinguish transferable skills and potential roles from documented work; role-specific fit and missing requirements are not scored without a job description. The OpenAPI contract and generated Postman request live in `postman/specs/chat-api.yaml` and `postman/collections/Recruiter Chat API/`.

Run the labeled regression evaluation with `npm run evaluate:intents`; see `docs/recruiter-intelligence.md` for taxonomy maintenance, metric interpretation, and current limitations.

### Model and zero-charge controls

- Model: `@cf/google/gemma-4-26b-a4b-it`, a Cloudflare Workers AI model documented as available on Workers Free. Avoid retired Llama 3.2 model IDs and models that require a paid billing method.
- Current documented Workers AI free allocation: **10,000 Neurons per account per day**, shared across that account’s Workers AI use, resetting at 00:00 UTC. On Workers Free, excess requests fail; on Workers Paid, usage above the free allocation is billed. Check Cloudflare’s live [Workers AI pricing and model availability](https://developers.cloudflare.com/workers-ai/platform/pricing/) before enabling inference.
- The Workers Free plan also documents **100,000 Worker requests per day** and **10 ms CPU time per invocation**; static asset requests are free/unlimited. When the account remains on Workers Free, exhausted platform quotas fail instead of switching the site to a paid plan. See [Workers pricing and free-plan limits](https://developers.cloudflare.com/workers/platform/pricing/).
- `CHAT_AI_ENABLED` is `"true"` in `wrangler.toml` at the user's request, after they confirmed the Cloudflare account is on Workers Free with no paid billing. EN/DE/AR and the named offline languages' supported question patterns are deterministic and do not call Workers AI; other languages can require inference for question detection/translation and answer translation. Do not upgrade the plan or add prepaid credits. The application does not automatically change the account plan.
- The endpoint accepts at most 1,000 question characters and 4 KiB request bodies, and allows up to five requests per IP per 60 seconds using an isolate-local in-memory guard. This is not a global or durable rate limit: counters are isolate-specific and can reset when isolates restart or traffic reaches another isolate. Keep this limitation in mind for abuse controls; request validation and size limits remain active.
- In-memory duplicate-question caching lasts five minutes (bounded to 200 entries per isolate). It stores no durable transcript and responses use `Cache-Control: no-store`.
- Prompt-injection patterns are rejected before normal retrieval. Optional user history can clarify short follow-ups, but it is never candidate evidence; only canonical records support candidate claims. For languages outside the deterministic local set, question translation treats input as untrusted text and answer translation is limited to deterministic evidence-backed text. Translation failures return HTTP 503 rather than silently returning an answer in the wrong language.
- Cloudflare allocation is shared account-wide and can change. Monitor daily Neurons in the [Workers AI dashboard](https://dash.cloudflare.com/?to=/:account/ai/workers-ai). This deployment has inference enabled following the user's confirmation of Workers Free with no paid billing; the application cannot verify future plan or billing changes. Keep the account on Workers Free without paid credits, and disable `CHAT_AI_ENABLED` if that billing state changes.

### Cloudflare Worker configuration

`wrangler.toml` defines the Worker entry point, static asset directory/binding, and Workers AI binding. `run_worker_first = ["/api/*"]` routes API requests to `functions/_worker.js`; other requests fall through to `ASSETS.fetch(request)`. The entry point delegates `POST /api/chat` to the existing handler, preserving input validation, deterministic résumé search, optional Workers AI, and rate limiting. The per-IP five-per-minute in-memory fallback is isolate-local and not global or durable. No external API credentials are needed.

```powershell
npm install
python -m pip install -r requirements.txt
python app\build.py
npx wrangler dev --ip 127.0.0.1 --port 8765
```

For Worker deployments, use `resume-2` as the project root, install Python requirements and npm dependencies in the build environment, and run `npm run deploy`. The deployment bundles `functions/_worker.js` with static assets from `dist`. This deployment sets `CHAT_AI_ENABLED=true` based on the user's Workers Free/no-paid-billing confirmation; for any account without that confirmation, keep the deterministic fallback by setting it to `false`.

## Resume source configuration

`resume.config.json` controls the active source format and language files.

```json
{
  "activeFormat": "json",
  "activeFiles": {
    "en": "resume-data/json/en.json",
    "de": "resume-data/json/de.json",
    "ar": "resume-data/json/ar.json"
  },
  "site": {
    "photos": {
      "main": "welcome-photo.png",
      "en": "profile-photo.png",
      "de": "profile-photo.png",
      "ar": "profile-photo.png"
    },
    "mainPhotoPresentation": "welcome-photo.png",
    "tagline": {
      "title": "Understanding Intelligence. Engineering the Future.",
      "description": "Exploring the intersection of Artificial Intelligence, Machine Learning, Generative AI, LLMs, AI Agents and Intelligent Automation."
    },
    "leftPanel": {
      "mode": "Quotes",
      "quoteIntervalSeconds": 5,
      "quotes": [
        "Intelligence begins with the questions we choose to ask.",
        "Data becomes valuable when it helps people make better decisions.",
        "Machine learning finds patterns; engineering makes them dependable.",
        "Deep learning turns layered computation into powerful representations.",
        "Generative AI expands what people can create, explore, and understand.",
        "Language models are most useful when grounded in context and evidence.",
        "AI agents connect reasoning with tools, workflows, and human oversight.",
        "Responsible AI pairs innovation with transparency, safety, and trust.",
        "Automation creates impact when it fits the needs of real people.",
        "Engineering the future means turning intelligence into useful outcomes."
      ]
    },
    "talkPointer": {
      "enabled": true,
      "description": {
        "en": "Click here to get assistance",
        "de": "Klicken Sie hier, um Hilfe zu erhalten",
        "ar": "اضغط هنا للحصول على المساعدة"
      },
      "animation": "bounce",
      "showDismissButton": true,
      "hideAfterClick": true,
      "position": "auto",
      "mobileEnabled": true
    }
  }
}
```

`site.photos` selects the welcome-page (`main`) photo and each résumé page's photo (`en`, `de`, `ar`) independently. Values are relative to `static/`; for example, `"portraits/german.webp"` refers to `static/portraits/german.webp` and is published at `/static/portraits/german.webp`. Use browser image formats such as JPEG/JPG, PNG, WebP, GIF, SVG, AVIF, BMP, ICO, TIFF, or another image format recognized by the build environment. The build preserves the configured filename and extension, copies assets from `static/`, and fails for missing files, non-image formats, absolute paths, or paths that escape `static/`. Keep `profile-photo.png` as an available asset; any page can select it.

`site.mainPhotoPresentation` controls the main-page portrait. Set it to an image path such as `"welcome-photo.png"` for a still image, or `"photoAnimation"` to animate the image selected by `site.photos.main`. The animated option respects `prefers-reduced-motion`. Other static image paths under `static/` are supported. The project has no generated anime rendition; to use one, add it under `static/` and select its path.

The root welcome-page tagline can be edited in `site.tagline.title` and `site.tagline.description`. Set `site.leftPanel.mode` to `"Animation"` or `"Quotes"` to choose what appears on the left side of the page; the value is case-insensitive and defaults to `"Quotes"`. The quote option uses the ten entries in `site.leftPanel.quotes` in order; change `site.leftPanel.quoteIntervalSeconds` to set the delay between quotes (default: `5`). Keep exactly ten non-empty quote strings. Visitors can pause or resume quote rotation, and it stays paused when `prefers-reduced-motion` is enabled. The animation mode retains the interactive AI pipeline and its selectable stages. JSON does not support inline comments, so this paragraph documents the configuration values and constraints.

`site.talkPointer` controls the animated assistance hint shown on the EN/DE/AR résumé homepages (not the welcome page or project details). Set `enabled` to show or hide it; `description` accepts one shared string or a language-keyed map with English fallback. `animation` supports `"bounce"`, `"pulse"`, or `"none"`; `position` supports responsive `"auto"`/`"above"` placement or `"left"` beside the launcher. `showDismissButton` adds a dismiss control, `hideAfterClick` hides the hint when the visitor opens the chat, and `mobileEnabled` controls visibility on small screens. Motion is disabled for visitors who prefer reduced motion. The localized chat panels start closed; the welcome-page chat remains open on load.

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

## Cloudflare Workers deployment

This app deploys to the existing Worker named `resume-2`, using Wrangler's Worker entrypoint and static-assets binding. `wrangler.toml` uses `main = "./functions/_worker.js"` and `[assets] directory = "./dist"` with `binding = "ASSETS"` and `run_worker_first = ["/api/*"]`. Keep the Pages-only `pages_build_output_dir` setting out of this Worker configuration.

Set `PYTHON_VERSION=3.12` in the build environment and install the Python requirements and npm dependencies. The `build` script uses the project virtualenv when available, otherwise Python from `PATH`.

Connect the custom domain `tajammulshah.com` and `www.tajammulshah.com` to the Worker after DNS verification. Do not place secrets in this repository; this app does not require API credentials.

To deploy manually from `resume-2` after authenticating Wrangler, run `npm run deploy`. This builds `dist` and runs `wrangler deploy` against Worker `resume-2`. A dashboard custom deploy command, if present, must use the Worker deployment command (`npm run deploy` or `npx wrangler deploy`), not `wrangler pages deploy`. Do not configure a Pages project for this deployment. No commit is created by the deploy script.
