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
DEFAULT_PROFILE_PATHS = {"en": "/en/", "de": "/de/", "ar": "/ar/"}
DEFAULT_PROJECT_ROUTE_TEMPLATE = "/{language}/projects/{slug}/"
NAVIGATION_LABEL_FIELDS = (
    "menuTitle",
    "siteLabel",
    "homeLabel",
    "backLabel",
    "expandLabel",
    "returnToTopLabel",
)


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
    navigation = CONFIG["site"].get("navigation", {})
    settings = navigation.get("settings", {})
    for code in LANG:
        if page_type == "home":
            routes[code] = settings.get("profilePaths", DEFAULT_PROFILE_PATHS).get(code, f"/{code}/")
        else:
            routes[code] = project_route(code, slug or "")
    return routes


def project_route(language: str, slug: str, settings: dict | None = None) -> str:
    if not isinstance(slug, str) or not slug or any(char in slug for char in ("/", "\\", "?", "#")) or slug in (".", ".."):
        raise ValueError(f"Invalid project slug for generated route: {slug!r}")
    if settings is None:
        template = CONFIG["site"]["navigation"]["settings"].get(
            "projectRouteTemplate", DEFAULT_PROJECT_ROUTE_TEMPLATE
        )
    else:
        template = settings["project_route_template"]
    return template.format(language=language, slug=slug)


def route_output_path(route: str) -> Path:
    parts = route.strip("/").split("/")
    if not route.startswith("/") or not route.endswith("/") or not parts or any(part in ("", ".", "..") for part in parts):
        raise ValueError(f"Invalid generated route path: {route!r}")
    return DIST.joinpath(*parts, "index.html")


def resolve_return_to_top_threshold(config: dict) -> int:
    threshold = config.get("site", {}).get("navigation", {}).get("settings", {}).get("returnToTopThreshold")
    if type(threshold) is not int or not 1 <= threshold <= 5000:
        raise ValueError("site.navigation.settings.returnToTopThreshold must be a whole number between 1 and 5000.")
    return threshold


def resolve_navigation_settings(config: dict) -> dict:
    navigation = config.get("site", {}).get("navigation")
    if not isinstance(navigation, dict):
        raise ValueError("site.navigation must be configured.")
    settings = navigation.get("settings")
    if not isinstance(settings, dict):
        raise ValueError("site.navigation.settings must be configured.")

    labels = {}
    for key in NAVIGATION_LABEL_FIELDS:
        translations = settings.get(key)
        if not isinstance(translations, dict) or any(
            not isinstance(translations.get(code), str) or not translations[code].strip()
            for code in LANG
        ):
            raise ValueError(f"site.navigation.settings.{key} must have non-empty labels for every language.")
        labels[key] = translations

    max_levels = settings.get("maxMenuLevels")
    if type(max_levels) is not int or not 1 <= max_levels <= 8:
        raise ValueError("site.navigation.settings.maxMenuLevels must be a whole number between 1 and 8.")
    hover_delay = settings.get("hoverDelayMs", 150)
    close_delay = settings.get("closeDelayMs", 200)
    if type(hover_delay) is not int or not 0 <= hover_delay <= 2000:
        raise ValueError("site.navigation.settings.hoverDelayMs must be a whole number between 0 and 2000.")
    if type(close_delay) is not int or not 0 <= close_delay <= 2000:
        raise ValueError("site.navigation.settings.closeDelayMs must be a whole number between 0 and 2000.")
    for key in ("openOnHover", "highlightActivePage", "enableMobileNavigation"):
        if not isinstance(settings.get(key), bool):
            raise ValueError(f"site.navigation.settings.{key} must be a boolean.")

    project_template = settings.get("projectRouteTemplate")
    if not isinstance(project_template, str):
        raise ValueError("site.navigation.settings.projectRouteTemplate must be a route template.")
    if "{language}" not in project_template or "{slug}" not in project_template:
        raise ValueError("projectRouteTemplate must include {language} and {slug}.")
    try:
        sample_route = project_template.format(language="en", slug="sample-project")
    except (KeyError, ValueError, IndexError) as error:
        raise ValueError("projectRouteTemplate must use only {language} and {slug}.") from error
    if (
        not sample_route.startswith("/") or not sample_route.endswith("/") or
        "?" in sample_route or "#" in sample_route or "\\" in sample_route or
        any(part in (".", "..") for part in sample_route.strip("/").split("/"))
    ):
        raise ValueError("projectRouteTemplate must produce a safe absolute path ending in '/'.")

    profile_paths = settings.get("profilePaths")
    if not isinstance(profile_paths, dict) or set(profile_paths) != set(LANG):
        raise ValueError("site.navigation.settings.profilePaths must define one route for every language.")
    paths = list(profile_paths.values())
    if any(not isinstance(path, str) for path in paths) or len(set(paths)) != len(paths) or any(
        not path.startswith("/") or not path.endswith("/") or path == "/" or
        "\\" in path or "?" in path or "#" in path or
        any(part in ("", ".", "..") for part in path.strip("/").split("/"))
        for path in paths
    ):
        raise ValueError("profilePaths must contain unique safe absolute routes ending in '/'.")

    threshold = resolve_return_to_top_threshold(config)
    return {
        "labels": labels,
        "max_menu_levels": max_levels,
        "open_on_hover": settings["openOnHover"],
        "hover_delay_ms": hover_delay,
        "close_delay_ms": close_delay,
        "highlight_active_page": settings["highlightActivePage"],
        "enable_mobile_navigation": settings["enableMobileNavigation"],
        "return_to_top_threshold": threshold,
        "project_route_template": project_template,
        "profile_paths": profile_paths,
        "items": navigation.get("items"),
    }


def build_page_navigation(data_by_language: dict, current_path: str, language: str, config: dict) -> dict:
    settings = resolve_navigation_settings(config)
    raw_items = settings["items"]
    if not isinstance(raw_items, list) or not raw_items:
        raise ValueError("site.navigation.items must be a non-empty list.")

    routes = {"/", *settings["profile_paths"].values()}
    project_slugs = {
        code: {project["slug"] for project in data_by_language[code].get("projects", [])}
        for code in LANG
    }
    for code, slugs in project_slugs.items():
        routes.update(project_route(code, slug, settings) for slug in slugs)

    item_ids = set()
    item_paths = set()
    visited_objects = {}

    def expand_items(items: list, ancestors: set[int] | None = None) -> list:
        if ancestors is None:
            ancestors = set()
        expanded = []
        for item in items:
            if not isinstance(item, dict):
                raise ValueError("Every site.navigation item must be an object.")
            identity = id(item)
            if identity in ancestors:
                raise ValueError("Circular site.navigation item hierarchy.")
            if identity in visited_objects:
                raise ValueError("A site.navigation item cannot be reused in multiple menu positions.")
            visited_objects[identity] = item

            item_id = item.get("id")
            path = item.get("path")
            if not isinstance(item_id, str) or not item_id.strip() or item_id in item_ids:
                raise ValueError("Navigation item IDs must be non-empty and unique.")
            if not isinstance(path, str) or path not in routes:
                raise ValueError(f"Navigation item {item_id!r} must target a generated site route.")
            if path in item_paths:
                raise ValueError(f"Duplicate navigation destination: {path}")
            item_ids.add(item_id)
            item_paths.add(path)

            visible = item.get("visible", True)
            if not isinstance(visible, bool):
                raise ValueError(f"Navigation item {item_id!r} visible must be a boolean.")
            labels = item.get("labels")
            if not isinstance(labels, dict) or any(
                not isinstance(labels.get(code), str) or not labels[code].strip()
                for code in LANG
            ):
                raise ValueError(f"Navigation item {item_id!r} needs a non-empty label for every language.")

            children = item.get("children", [])
            source = item.get("childrenSource")
            if not isinstance(children, list):
                raise ValueError(f"Navigation item {item_id!r} children must be a list.")
            if source is not None and (source != "projects" or children):
                raise ValueError(f"Navigation item {item_id!r} has an invalid childrenSource.")
            if source == "projects":
                project_language = item.get("projectLanguage")
                if project_language not in LANG:
                    raise ValueError(f"Navigation item {item_id!r} has an unsupported projectLanguage.")
                projects = data_by_language[project_language].get("projects", [])
                slugs = [project["slug"] for project in projects]
                order = item.get("projectOrder", [])
                hidden = item.get("hiddenProjects", [])
                if (
                    not isinstance(order, list) or
                    any(not isinstance(slug, str) for slug in order) or
                    len(order) != len(set(order)) or any(slug not in slugs for slug in order) or
                    not isinstance(hidden, list) or
                    any(not isinstance(slug, str) for slug in hidden) or
                    len(hidden) != len(set(hidden)) or any(slug not in slugs for slug in hidden)
                ):
                    raise ValueError(f"Navigation item {item_id!r} has invalid project ordering or visibility.")
                by_slug = {project["slug"]: project for project in projects}
                ordered_slugs = order + [slug for slug in slugs if slug not in order]
                children = [
                    {
                        "id": f"project-{project_language}-{slug}",
                        "labels": {
                            code: next(
                                (candidate["title"] for candidate in data_by_language[code].get("projects", [])
                                 if candidate["slug"] == slug),
                                by_slug[slug]["title"],
                            )
                            for code in LANG
                        },
                        "path": project_route(project_language, slug, settings),
                        "visible": slug not in hidden,
                        "children": [],
                    }
                    for slug in ordered_slugs
                ]

            next_ancestors = ancestors | {identity}
            children = expand_items(children, next_ancestors) if children else []
            if visible:
                expanded.append({
                    "id": item_id,
                    "labels": labels,
                    "label": labels[language],
                    "path": path,
                    "visible": visible,
                    "children": children,
                })
        return expanded

    expanded_items = expand_items(raw_items)

    def limit_levels(items: list, depth: int) -> list:
        result = []
        for item in items:
            children = limit_levels(item["children"], depth + 1) if depth < settings["max_menu_levels"] else []
            current = item["path"] == current_path
            contains_current = current or any(child["contains_current"] for child in children)
            result.append({
                "id": item["id"],
                "label": item["label"],
                "path": item["path"],
                "current": current,
                "contains_current": contains_current,
                "children": children,
            })
        return result

    localized_labels = settings["labels"]
    return {
        "items": limit_levels(expanded_items, 1),
        "labels": {
            "menu_title": localized_labels["menuTitle"][language],
            "site": localized_labels["siteLabel"][language],
            "home": localized_labels["homeLabel"][language],
            "back": localized_labels["backLabel"][language],
            "expand": localized_labels["expandLabel"][language],
            "return_to_top": localized_labels["returnToTopLabel"][language],
        },
        "settings": {
            "max_menu_levels": settings["max_menu_levels"],
            "open_on_hover": settings["open_on_hover"],
            "hover_delay_ms": settings["hover_delay_ms"],
            "close_delay_ms": settings["close_delay_ms"],
            "highlight_active_page": settings["highlight_active_page"],
            "enable_mobile_navigation": settings["enable_mobile_navigation"],
            "return_to_top_threshold": settings["return_to_top_threshold"],
        },
        "home_current": current_path == "/",
    }


def main() -> None:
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
    build_page_navigation(data_by_language, "/", "en", CONFIG)

    if DIST.exists():
        shutil.rmtree(DIST)
    DIST.mkdir(parents=True)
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
            canonical=f"{CONFIG['site']['baseUrl']}{routes[code]}",
            page_navigation=build_page_navigation(
                data_by_language, routes[code], code, CONFIG
            ),
            project_routes={project["slug"]: language_routes("project", project["slug"])[code]
                            for project in data.get("projects", [])},
            photo_src=photos[code],
            talk_pointer=resolve_talk_pointer(CONFIG, code),
            chat_language_options=chat_language_options,
            chat_quick_languages=chat_quick_languages,
        )
        out = route_output_path(routes[code])
        write(out, page)

    root_page = landing_template.render(
        data=data_by_language["en"],
        code="en",
        meta=LANG["en"],
        routes=language_routes("home"),
        chat_initially_open=False,
        canonical=f"{CONFIG['site']['baseUrl']}/",
        page_navigation=build_page_navigation(
            data_by_language, "/", "en", CONFIG
        ),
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
                canonical=f"{CONFIG['site']['baseUrl']}{routes[code]}",
                page_navigation=build_page_navigation(
                    data_by_language, routes[code], code, CONFIG
                ),
                chat_language_options=chat_language_options,
                chat_quick_languages=chat_quick_languages,
            )
            write(route_output_path(routes[code]), page)

    shutil.copytree(ROOT / "static", DIST / "static", dirs_exist_ok=True)
    shutil.copytree(ROOT / "resume-data" / "json", DIST / "resume-data" / "json", dirs_exist_ok=True)
    write(DIST / "resume-data" / "canonical.json", json.dumps(canonical, ensure_ascii=False, indent=2) + "\n")
    shutil.copy2(ROOT / "resume-data" / "search-synonyms.json", DIST / "resume-data" / "search-synonyms.json")
    for source_dir in (ROOT / "resume-data" / "pdf", ROOT / "resume-data" / "docx"):
        if source_dir.exists():
            shutil.copytree(source_dir, DIST / "resume-data" / source_dir.name, dirs_exist_ok=True)

    generate_sitemap(data_by_language)
    write(DIST / "robots.txt", "User-agent: *\nAllow: /\n\nSitemap: https://www.tajammulshah.com/sitemap.xml\n")
    write(
        DIST / "404.html",
        env.get_template("404.html").render(
            base_url=CONFIG["site"]["baseUrl"],
            page_navigation=build_page_navigation(
                data_by_language, "/404.html", "en", CONFIG
            ),
        ),
    )

    print(f"Built 1 root page, 3 language homepages, and "
          f"{sum(len(d.get('projects', [])) for d in data_by_language.values())} project-detail pages.")


def generate_sitemap(data_by_language: dict) -> None:
    urls = [f"{CONFIG['site']['baseUrl']}/"]
    profile_routes = language_routes("home")
    for code in LANG:
        urls.append(f"{CONFIG['site']['baseUrl']}{profile_routes[code]}")
        for project in data_by_language[code].get("projects", []):
            urls.append(f"{CONFIG['site']['baseUrl']}{language_routes('project', project['slug'])[code]}")
    body = [
        "<?xml version=\"1.0\" encoding=\"UTF-8\"?>",
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ]
    for url in dict.fromkeys(urls):
        body.append("  <url>")
        body.append(f"    <loc>{url}</loc>")
        if url in {f"{CONFIG['site']['baseUrl']}/", *(
            f"{CONFIG['site']['baseUrl']}{profile_routes[code]}" for code in LANG
        )}:
            for code in LANG:
                body.append(
                    f'    <xhtml:link rel="alternate" hreflang="{code}" '
                    f'href="{CONFIG["site"]["baseUrl"]}{profile_routes[code]}" />'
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
