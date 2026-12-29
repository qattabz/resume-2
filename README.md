# Tajammul Shah — EU résumé and portfolio

Independent, static multilingual professional résumé website built directly in this `Resume_EU` directory.

## Technology

- Python 3 for a repeatable static build
- Jinja2 templates
- JSON as the active résumé source
- YAML and TOML loaders for alternatives
- PDF and DOCX extraction via pypdf and python-docx
- Static HTML/CSS with no application framework dependency
- PowerShell scripts for Windows process control

## Routes

- `/` — English, identical to `/en/`
- `/en/` — English
- `/de/` — German
- `/ar/` — Arabic with complete RTL layout
- `/en/projects/<slug>/`, `/de/projects/<slug>/`, `/ar/projects/<slug>/`

## Setup

```powershell
cd C:\Users\qatta\PyCharmMiscProject\Training\Rogue\My_Project\Resume_EU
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

The default local URL is `http://localhost:8765/`.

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

The English and German PDF files in `resume-data/pdf/` are supplied CV documents and are linked for download in the matching language. No Arabic PDF or DOCX is presented as downloadable unless it has been supplied or generated and verified.

## Testing

```powershell
python -m pytest -q
```

The test suite checks source-file structure and expected built routes. Build output also includes `sitemap.xml`, `robots.txt`, canonical links, hreflang links, and Person/CreativeWork structured data.

## Cloudflare Pages deployment

1. Create a Pages project connected to the repository.
2. Set the build directory to `Resume_EU` only if the project is deployed from this exact folder. If configuring Pages from the outer repository, set root directory `Resume_EU`.
3. Build command:
   `python app/build.py`
4. Build output directory:
   `dist`
5. Environment:
   `PYTHON_VERSION=3.12`
6. Install `requirements.txt` in the build environment. Cloudflare Pages should run `python -m pip install -r requirements.txt`.
7. Connect the custom domain `tajammulshah.com` and `www.tajammulshah.com` after DNS verification.
8. Configure HTTPS redirects and the root-domain redirect to `https://www.tajammulshah.com/`.

Do not place secrets in this repository or in Pages environment variables unless strictly required. This build is fully static and does not need API secrets.

Git integration will build and publish automatically after commits. No commit or deployment is performed by these scripts.
