from __future__ import annotations

import json
import mimetypes
import re
import shutil
from pathlib import Path
from urllib.parse import quote

import tomli
import yaml
from jinja2 import Environment, FileSystemLoader, select_autoescape
from docx import Document
from pypdf import PdfReader
from canonical import build_canonical


ROOT = Path(__file__).resolve().parent.parent
DIST = ROOT / "dist"
STATIC = ROOT / "static"
CONFIG = json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))
PHOTO_KEYS = ("main", "en", "de", "ar")
IMAGE_MIME_FALLBACKS = {
    ".apng": "image/apng",
    ".avif": "image/avif",
    ".bmp": "image/bmp",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
    ".jxl": "image/jxl",
    ".jpeg": "image/jpeg",
    ".jpg": "image/jpeg",
    ".png": "image/png",
    ".svg": "image/svg+xml",
    ".tif": "image/tiff",
    ".tiff": "image/tiff",
    ".webp": "image/webp",
}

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


def resolve_site_photos(config: dict, static_root: Path = STATIC) -> dict[str, str]:
    configured = config.get("site", {}).get("photos")
    if not isinstance(configured, dict):
        raise ValueError("Configure site.photos with main, en, de, and ar image paths.")

    static_root = static_root.resolve()
    resolved = {}
    for key in PHOTO_KEYS:
        image_path = configured.get(key)
        if not isinstance(image_path, str) or not image_path.strip():
            raise ValueError(f"Missing site.photos.{key} image path.")
        if "\\" in image_path:
            raise ValueError(f"site.photos.{key} must use a relative path with forward slashes.")

        path = Path(image_path)
        if path.is_absolute() or ".." in path.parts:
            raise ValueError(f"site.photos.{key} must stay within the static directory.")
        try:
            asset = (static_root / path).resolve(strict=True)
            asset.relative_to(static_root)
        except (OSError, ValueError) as exc:
            raise ValueError(f"site.photos.{key} does not resolve to a file under static/: {image_path}") from exc
        if not asset.is_file():
            raise ValueError(f"site.photos.{key} is not a file: {image_path}")

        mime_type = mimetypes.guess_type(image_path, strict=False)[0]
        mime_type = mime_type or IMAGE_MIME_FALLBACKS.get(path.suffix.lower())
        if not mime_type or not mime_type.startswith("image/"):
            raise ValueError(f"site.photos.{key} must use a recognized browser image format: {image_path}")
        resolved[key] = "/static/" + quote(image_path, safe="/!$&'()*+,;=:@-._~")
    return resolved


def resolve_main_photo(config: dict, photos: dict[str, str]) -> tuple[str, bool]:
    presentation = config.get("site", {}).get("mainPhotoPresentation", photos["main"])
    if not isinstance(presentation, str) or not presentation.strip():
        raise ValueError("site.mainPhotoPresentation must be an image path or 'photoAnimation'.")
    if presentation == "photoAnimation":
        return photos["main"], True

    static_config = dict(config)
    site_config = dict(config.get("site", {}))
    photo_config = dict(site_config.get("photos", {}))
    photo_config["main"] = presentation
    site_config["photos"] = photo_config
    static_config["site"] = site_config
    return resolve_site_photos(static_config)["main"], False


def resolve_left_panel(config: dict) -> dict:
    panel = config.get("site", {}).get("leftPanel")
    if not isinstance(panel, dict):
        raise ValueError("Configure site.leftPanel with a mode, 10 quotes, and a quote interval.")
    configured_mode = panel.get("mode")
    if not isinstance(configured_mode, str):
        raise ValueError("site.leftPanel.mode must be 'Animation' or 'Quotes'.")
    mode = configured_mode.strip().casefold()
    if mode not in ("animation", "quotes"):
        raise ValueError("site.leftPanel.mode must be 'Animation' or 'Quotes'.")
    interval = panel.get("quoteIntervalSeconds")
    if isinstance(interval, bool) or not isinstance(interval, int) or interval < 1:
        raise ValueError("site.leftPanel.quoteIntervalSeconds must be a positive whole number.")
    quotes = panel.get("quotes")
    if not isinstance(quotes, list) or len(quotes) != 10 or any(
        not isinstance(quote, str) or not quote.strip() for quote in quotes
    ):
        raise ValueError("site.leftPanel.quotes must contain exactly 10 non-empty strings.")
    return {"mode": mode, "quote_interval_seconds": interval, "quotes": quotes}


def resolve_chat_language_options(config: dict) -> tuple[list[dict], list[dict]]:
    settings = config.get("site", {}).get("chat")
    if settings is None:
        settings = {}
    if not isinstance(settings, dict):
        raise ValueError("site.chat must be an object.")

    options = settings.get("languageOptions", [
        {"value": "auto", "label": "Auto"},
        {"value": "en", "label": "English"},
        {"value": "de", "label": "Deutsch"},
        {"value": "ar", "label": "العربية"},
        {"value": "zh", "label": "中文 (Mandarin)"},
        {"value": "yue", "label": "粵語 (Cantonese)"},
        {"value": "fr", "label": "Français"},
        {"value": "es", "label": "Español"},
        {"value": "ru", "label": "Русский"},
        {"value": "ur", "label": "اردو"},
        {"value": "hi", "label": "हिन्दी"},
    ])
    if not isinstance(options, list) or not options:
        raise ValueError("site.chat.languageOptions must be a non-empty list of value/label objects.")

    resolved = []
    seen = set()
    for option in options:
        if not isinstance(option, dict):
            raise ValueError("Each site.chat.languageOptions entry must be an object.")
        value = option.get("value")
        label = option.get("label")
        if not isinstance(value, str) or not isinstance(label, str) or not label.strip():
            raise ValueError("Each chat language option needs a code and a non-empty label.")
        value = value.strip().lower()
        if value != "auto" and not re.fullmatch(r"[a-z]{2,3}(?:-[a-z0-9]{2,8})*", value):
            raise ValueError(f"Invalid chat language option code: {value}")
        if value in seen:
            raise ValueError(f"Duplicate chat language option: {value}")
        seen.add(value)
        resolved.append({"value": value, "label": label.strip()})
    if "auto" not in seen:
        raise ValueError("site.chat.languageOptions must include the 'auto' option.")

    quick_options = settings.get("quickLanguageOptions", [
        {"value": "en", "label": "EN"},
        {"value": "de", "label": "DE"},
        {"value": "ar", "label": "AR"},
    ])
    if not isinstance(quick_options, list):
        raise ValueError("site.chat.quickLanguageOptions must be a list of value/label objects.")
    option_labels = {item["value"]: item["label"] for item in resolved}
    quick = []
    quick_values = set()
    for option in quick_options:
        if not isinstance(option, dict):
            raise ValueError("Each site.chat.quickLanguageOptions entry must be an object.")
        value = option.get("value")
        label = option.get("label")
        if not isinstance(value, str) or not isinstance(label, str) or not label.strip():
            raise ValueError("Each quick language option needs a code and a non-empty label.")
        value = value.strip().lower()
        if value == "auto" or value not in option_labels:
            raise ValueError("site.chat.quickLanguageOptions must reference configured non-auto language options.")
        if value in quick_values:
            raise ValueError(f"Duplicate quick chat language option: {value}")
        quick_values.add(value)
        quick.append({
            "value": value,
            "label": label.strip(),
            "aria_label": option_labels[value],
        })
    return resolved, quick


def resolve_talk_pointer(config: dict, language: str) -> dict:
    settings = config.get("site", {}).get("talkPointer")
    if not isinstance(settings, dict):
        raise ValueError("Configure site.talkPointer as an object.")
    for key in ("enabled", "showDismissButton", "hideAfterClick", "mobileEnabled"):
        if not isinstance(settings.get(key), bool):
            raise ValueError(f"site.talkPointer.{key} must be a boolean.")

    description = settings.get("description")
    if isinstance(description, str):
        descriptions = {code: description for code in LANG}
    elif isinstance(description, dict) and description and all(
        isinstance(value, str) and value.strip() for value in description.values()
    ):
        descriptions = description
    else:
        raise ValueError("site.talkPointer.description must be a non-empty string or localized string map.")

    animation = settings.get("animation")
    if animation not in ("bounce", "pulse", "none"):
        raise ValueError("site.talkPointer.animation must be 'bounce', 'pulse', or 'none'.")
    position = settings.get("position")
    if position not in ("auto", "above", "left"):
        raise ValueError("site.talkPointer.position must be 'auto', 'above', or 'left'.")

    dismiss_labels = {
        "en": "Dismiss assistance hint",
        "de": "Hinweis ausblenden",
        "ar": "إخفاء التلميح",
    }
    return {
        "enabled": settings["enabled"],
        "description": descriptions.get(language) or descriptions.get("en") or next(iter(descriptions.values())),
        "animation": animation,
        "show_dismiss_button": settings["showDismissButton"],
        "hide_after_click": settings["hideAfterClick"],
        "position": position,
        "mobile_enabled": settings["mobileEnabled"],
        "dismiss_label": dismiss_labels[language],
    }


def language_routes(page_type: str, slug: str | None = None) -> dict:
    routes = {}
    for code in LANG:
        if page_type == "home":
            routes[code] = f"/{code}/"
        else:
            routes[code] = f"/{code}/projects/{slug}/"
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
    landing_template = env.get_template("welcome.html")
    project_template = env.get_template("project.html")
    data_by_language = {code: load_source(code) for code in LANG}
    photos = resolve_site_photos(CONFIG)
    main_photo, animate_main_photo = resolve_main_photo(CONFIG, photos)
    left_panel = resolve_left_panel(CONFIG)
    chat_language_options, chat_quick_languages = resolve_chat_language_options(CONFIG)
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
            chat_initially_open=False,
            canonical=f"{CONFIG['site']['baseUrl']}/{code}/",
            photo_src=photos[code],
            talk_pointer=resolve_talk_pointer(CONFIG, code),
            chat_language_options=chat_language_options,
            chat_quick_languages=chat_quick_languages,
        )
        out = DIST / code / "index.html"
        write(out, page)

    root_page = landing_template.render(
        data=data_by_language["en"],
        code="en",
        meta=LANG["en"],
        routes=language_routes("home"),
        chat_initially_open=False,
        canonical=f"{CONFIG['site']['baseUrl']}/",
        photo_src=main_photo,
        animate_main_photo=animate_main_photo,
        tagline=CONFIG["site"]["tagline"],
        left_panel=left_panel,
        talk_pointer=resolve_talk_pointer(CONFIG, "en"),
        chat_language_options=chat_language_options,
        chat_quick_languages=chat_quick_languages,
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
                chat_language_options=chat_language_options,
                chat_quick_languages=chat_quick_languages,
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
    urls = [f"{CONFIG['site']['baseUrl']}/"]
    for code in LANG:
        urls.append(f"{CONFIG['site']['baseUrl']}/{code}/")
        for project in data_by_language[code].get("projects", []):
            urls.append(f"{CONFIG['site']['baseUrl']}/{code}/projects/{project['slug']}/")
    body = [
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>",
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ]
    for url in dict.fromkeys(urls):
        body.append("  <url>")
        body.append(f"    <loc>{url}</loc>")
        if url in {
            f"{CONFIG['site']['baseUrl']}/",
            *(f"{CONFIG['site']['baseUrl']}/{code}/" for code in LANG),
        }:
            for code in LANG:
                body.append(
                    f'    <xhtml:link rel="alternate" hreflang="{code}" '
                    f'href="{CONFIG["site"]["baseUrl"]}/{code}/" />'
                )
            body.append(
                f'    <xhtml:link rel="alternate" hreflang="x-default" '
                f'href="{CONFIG["site"]["baseUrl"]}/" />'
            )
        body.append("  </url>")
    body.append("</urlset>")
    write(DIST / "sitemap.xml", "\n".join(body))


if __name__ == "__main__":
    main()
