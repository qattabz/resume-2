from __future__ import annotations

import json
import shutil
from pathlib import Path

import tomli
import yaml
from jinja2 import Environment, FileSystemLoader, select_autoescape
from docx import Document
from pypdf import PdfReader
from canonical import build_canonical


ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
CONFIG = json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))

LANG = {
    "en": {"code": "en", "dir": "ltr", "label": "English"},
    "de": {"code": "de", "dir": "ltr", "label": "Deutsch"},
    "ar": {"code": "ar", "dir": "rtl", "label": "العربية"},
}


def load_source(language: str) -> dict:
    fmt = CONFIG["activeFormat"].lower()
    configured = CONFIG["activeFiles"].get(language)
    if configured:
        path = ROOT / configured
    else:
        path = ROOT / "resume-data" / fmt / f"{language}.{ {'json':'json','yaml':'yml','toml':'toml','pdf':'pdf','docx':'docx'}[fmt] }"

    if fmt == "json":
        data = json.loads(path.read_text(encoding="utf-8"))
    elif fmt == "yaml":
        data = yaml.safe_load(path.read_text(encoding="utf-8"))
    elif fmt == "toml":
        data = tomli.loads(path.read_text(encoding="utf-8"))
    elif fmt == "pdf":
        data = normalize_extracted_text(read_pdf(path), language)
    elif fmt == "docx":
        data = normalize_extracted_text(read_docx(path), language)
    else:
        raise ValueError(f"Unsupported resume source format: {fmt}")

    validate(data)
    return data


def read_pdf(path: Path) -> str:
    reader = PdfReader(str(path))
    return "\n".join(page.extract_text() or "" for page in reader.pages)


def read_docx(path: Path) -> str:
    document = Document(str(path))
    return "\n".join(p.text for p in document.paragraphs)


def normalize_extracted_text(text: str, language: str) -> dict:
    return {
        "name": {"en": "Tajammul Shah", "de": "Tajammul Shah", "ar": "تجمل شاه"}[language],
        "headline": "",
        "location": "",
        "contact": {},
        "summary": text[:5000] if text else "Source text could not be extracted.",
        "competencies": [],
        "experience": [],
        "education": [],
        "certifications": [],
        "languages": [],
        "projects": [],
        "ui": {
            "resume": {"en":"Résumé","de":"Lebenslauf","ar":"السيرة الذاتية"}[language],
            "projects": {"en":"Projects","de":"Projekte","ar":"المشاريع"}[language],
            "profile": {"en":"Profile","de":"Profil","ar":"الملف المهني"}[language],
            "expertise": {"en":"Core competencies","de":"Kernkompetenzen","ar":"الكفاءات الأساسية"}[language],
            "experience": {"en":"Professional experience","de":"Berufserfahrung","ar":"الخبرة المهنية"}[language],
            "selectedProjects": {"en":"Selected projects","de":"Ausgewählte Projekte","ar":"مشاريع مختارة"}[language],
            "education": {"en":"Education","de":"Ausbildung","ar":"التعليم"}[language],
            "certifications": {"en":"Certification","de":"Zertifizierung","ar":"الشهادات"}[language],
            "languages": {"en":"Languages","de":"Sprachen","ar":"اللغات"}[language],
            "contact": {"en":"Contact","de":"Kontakt","ar":"التواصل"}[language],
            "viewProject": {"en":"View project details","de":"Projektdetails ansehen","ar":"عرض تفاصيل المشروع"}[language],
            "projectDetail": {"en":"Project detail","de":"Projektprofil","ar":"تفاصيل المشروع"}[language],
            "overview": {"en":"Overview","de":"Überblick","ar":"نظرة عامة"}[language],
            "contribution": {"en":"Responsibilities","de":"Aufgaben & Verantwortung","ar":"المسؤوليات"}[language],
            "environment": {"en":"Methods & technologies","de":"Methoden & Technologien","ar":"الطرق والتقنيات"}[language],
            "back": {"en":"Back to résumé","de":"Zurück zum Lebenslauf","ar":"العودة إلى السيرة"}[language],
            "company": {"en":"Company","de":"Unternehmen","ar":"الشركة"}[language],
            "client": {"en":"Client","de":"Kunde","ar":"العميل"}[language],
            "period": {"en":"Period","de":"Zeitraum","ar":"الفترة"}[language],
            "team": {"en":"Team size","de":"Teamgröße","ar":"حجم الفريق"}[language],
            "role": {"en":"Role","de":"Rolle","ar":"الدور"}[language],
            "source": {"en":"Configured content source","de":"Konfigurierte Inhaltsquelle","ar":"مصدر المحتوى المضبوط"}[language],
            "sourceText": {"en":"Extracted source document text","de":"Extrahierter Dokumenttext","ar":"النص المستخرج من المستند المحدد"}[language],
            "sourceTextHint": {"en":"Text extracted from the selected original document.","de":"Text aus dem ausgewählten Originaldokument.","ar":"نص مستخرج من مستند المصدر الأصلي."}[language],
            "footer": {"en":"Professional résumé · Nuremberg, Germany","de":"Beruflicher Lebenslauf · Nürnberg, Deutschland","ar":"السيرة المهنية · نورمبرغ، ألمانيا"}[language],
        },
        "_extractedText": text,
    }


def validate(data: dict) -> None:
    required = ("name", "headline", "contact", "summary", "experience", "education", "projects", "ui")
    missing = [key for key in required if key not in data]
    if missing:
        raise ValueError("Malformed resume source; missing: " + ", ".join(missing))


def write(path: Path, content: str) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")


def language_routes(page_type: str, slug: str | None = None) -> dict:
    routes = {}
    for code in LANG:
        if page_type == "home":
            routes[code] = "/" if code == "en" and False else f"/{code}/"
        else:
            routes[code] = f"/{code}/projects/{slug}/"
    routes["en"] = "/"
    return routes


def main() -> None:
    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir(parents=True)

    env = Environment(
        loader=FileSystemLoader(str(ROOT / "templates")),
        autoescape=select_autoescape(["html", "xml"]),
    )
    env.globals["lang"] = LANG
    env.globals["active_format"] = CONFIG["activeFormat"]
    env.globals["base_url"] = CONFIG["site"]["baseUrl"]

    resume_template = env.get_template("resume.html")
    project_template = env.get_template("project.html")
    data_by_language = {code: load_source(code) for code in LANG}
    extensions = {"json": "json", "yaml": "yml", "toml": "toml", "pdf": "pdf", "docx": "docx"}
    source_paths = {
        code: CONFIG["activeFiles"].get(code) or
        f"resume-data/{CONFIG['activeFormat'].lower()}/{code}.{extensions[CONFIG['activeFormat'].lower()]}"
        for code in LANG
    }
    canonical = build_canonical(data_by_language, source_paths)
    write(ROOT / "resume-data" / "canonical.json", json.dumps(canonical, ensure_ascii=False, indent=2) + "\n")

    for code, meta in LANG.items():
        data = data_by_language[code]
        routes = language_routes("home")
        page = resume_template.render(
            data=data,
            code=code,
            meta=meta,
            routes=routes,
            canonical=f"{CONFIG['site']['baseUrl']}/{code}/",
        )
        out = DIST / code / "index.html"
        write(out, page)

    root_page = resume_template.render(
        data=data_by_language["en"],
        code="en",
        meta=LANG["en"],
        routes=language_routes("home"),
        canonical=f"{CONFIG['site']['baseUrl']}/",
    )
    write(DIST / "index.html", root_page)

    for code, data in data_by_language.items():
        for project in data.get("projects", []):
            slug = project["slug"]
            routes = language_routes("project", slug)
            page = project_template.render(
                data=data,
                project=project,
                code=code,
                meta=LANG[code],
                routes=routes,
                canonical=f"{CONFIG['site']['baseUrl']}/{code}/projects/{slug}/",
            )
            write(DIST / code / "projects" / slug / "index.html", page)

    shutil.copytree(ROOT / "static", DIST / "static", dirs_exist_ok=True)
    shutil.copytree(ROOT / "resume-data" / "json", DIST / "resume-data" / "json", dirs_exist_ok=True)
    write(DIST / "resume-data" / "canonical.json", json.dumps(canonical, ensure_ascii=False, indent=2) + "\n")
    shutil.copy2(ROOT / "resume-data" / "search-synonyms.json", DIST / "resume-data" / "search-synonyms.json")
    for source_dir in (ROOT / "resume-data" / "pdf", ROOT / "resume-data" / "docx"):
        if source_dir.exists():
            shutil.copytree(source_dir, DIST / "resume-data" / source_dir.name, dirs_exist_ok=True)

    generate_sitemap(data_by_language)
    write(DIST / "robots.txt", "User-agent: *\nAllow: /\n\nSitemap: https://www.tajammulshah.com/sitemap.xml\n")
    write(DIST / "404.html", env.get_template("404.html").render(base_url=CONFIG["site"]["baseUrl"]))

    print(f"Built 1 root page, 3 language homepages, and "
          f"{sum(len(d.get('projects', [])) for d in data_by_language.values())} project-detail pages.")


def generate_sitemap(data_by_language: dict) -> None:
    urls = [f"{CONFIG['site']['baseUrl']}/", f"{CONFIG['site']['baseUrl']}/en/"]
    for code in LANG:
        urls.append(f"{CONFIG['site']['baseUrl']}/{code}/")
        for project in data_by_language[code].get("projects", []):
            urls.append(f"{CONFIG['site']['baseUrl']}/{code}/projects/{project['slug']}/")
    body = ["<?xml version=\"1.0\" encoding=\"UTF-8\"?>", '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    for url in dict.fromkeys(urls):
        body.append("  <url>")
        body.append(f"    <loc>{url}</loc>")
        body.append("  </url>")
    body.append("</urlset>")
    write(DIST / "sitemap.xml", "\n".join(body))


if __name__ == "__main__":
    main()
