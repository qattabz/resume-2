from __future__ import annotations

import re
import unicodedata
from typing import Any


LANGUAGES = ("en", "de", "ar")
MONTHS = {
    "january": 1, "jan": 1, "januar": 1, "يناير": 1,
    "february": 2, "feb": 2, "februar": 2, "فبراير": 2,
    "march": 3, "mar": 3, "märz": 3, "maerz": 3, "مارس": 3,
    "april": 4, "apr": 4, "أبريل": 4,
    "may": 5, "mai": 5, "مايو": 5,
    "june": 6, "jun": 6, "juni": 6, "يونيو": 6,
    "july": 7, "jul": 7, "juli": 7, "يوليو": 7,
    "august": 8, "aug": 8, "أغسطس": 8,
    "september": 9, "sep": 9, "sept": 9, "سبتمبر": 9,
    "october": 10, "oct": 10, "oktober": 10, "أكتوبر": 10,
    "november": 11, "nov": 11, "نوفمبر": 11,
    "december": 12, "dec": 12, "dezember": 12, "ديسمبر": 12,
}
MONTH_PATTERN = "|".join(sorted((re.escape(name) for name in MONTHS), key=len, reverse=True))


def _text(value: Any) -> str:
    return value.strip() if isinstance(value, str) else ""


def _slug(value: str) -> str:
    normalized = unicodedata.normalize("NFKD", value).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", normalized).strip("-") or "unknown"


def _source_refs(source_paths: dict[str, str]) -> list[dict[str, str]]:
    return [{"language": language, "path": source_paths[language]} for language in LANGUAGES if source_paths.get(language)]


def _parse_period(period: str) -> tuple[dict[str, Any] | None, dict[str, Any] | None, str]:
    if not period:
        return None, None, "unknown"
    year_only = re.fullmatch(r"\s*(\d{4})\s*[-–—]\s*(\d{4})\s*", period)
    if year_only:
        return (
            {"year": int(year_only.group(1)), "month": None, "precision": "year"},
            {"year": int(year_only.group(2)), "month": None, "precision": "year"},
            "year",
        )
    match = re.fullmatch(
        rf"\s*({MONTH_PATTERN})\s+(\d{{4}})\s*[-–—]\s*({MONTH_PATTERN})\s+(\d{{4}})\s*",
        period,
        re.IGNORECASE,
    )
    if match:
        start_month = MONTHS[match.group(1).lower()]
        end_month = MONTHS[match.group(3).lower()]
        return (
            {"year": int(match.group(2)), "month": start_month, "precision": "month"},
            {"year": int(match.group(4)), "month": end_month, "precision": "month"},
            "month",
        )
    start_year = re.search(r"(\d{4})", period)
    if start_year and re.search(r"present|current|ongoing|heute|aktuell|حتى الآن|مستمر", period, re.IGNORECASE):
        return (
            {"year": int(start_year.group(1)), "month": None, "precision": "year"},
            None,
            "year",
        )
    return None, None, "unknown"


def _categories(languages: dict[str, dict[str, Any]]) -> list[str]:
    text = " ".join(
        _text(value)
        for language in LANGUAGES
        for value in (
            languages[language].get("title"),
            languages[language].get("overview"),
            languages[language].get("role"),
            *(languages[language].get("responsibilities") or []),
            *(languages[language].get("technologies") or []),
        )
    ).lower()
    categories: set[str] = set()
    if re.search(r"\b(artificial intelligence|machine learning|generative ai)\b|künstliche intelligenz|maschinelles lernen|generative ki|الذكاء الاصطناعي|تعلم الآلة|الذكاء التوليدي", text):
        categories.add("artificial-intelligence")
    if re.search(r"\b(machine learning|maschinelles lernen)\b|تعلم الآلة", text):
        categories.add("machine-learning")
    if re.search(r"\b(generative ai|generative ki)\b|الذكاء التوليدي", text):
        categories.add("generative-ai")
    if re.search(r"\b(robotic process automation|rpa)\b|robotergestützte prozessautomatisierung|أتمتة العمليات الروبوتية", text):
        categories.add("rpa")
        categories.add("automation")
    elif re.search(r"\b(test automation|automate|automationdesk|automation)\b|testautomatisierung|automatisierung|أتمتة الاختبارات|الأتمتة", text):
        categories.add("automation")
    if re.search(r"\b(vehicle|automotive|ecu|inverter|car|vw|porsche|jaguar|land rover|fiat|chrysler|jatco)\b|fahrzeug|automotive|steuergerät|مركبة|سيارة|مركبات", text):
        categories.update(("automotive", "software-validation"))
    if re.search(r"\b(cloud|software over.the.air|sota)\b|cloud-dienste|الخدمات السحابية", text):
        categories.add("cloud-computing")
    if re.search(r"\b(test manager|test leadership|team leadership)\b|testmanager|testleitung|teamführung|مدير اختبارات|قيادة فريق", text):
        categories.add("project-management")
    return sorted(categories)


def build_canonical(data_by_language: dict[str, dict[str, Any]], source_paths: dict[str, str]) -> dict[str, Any]:
    """Normalize all ingested source formats into stable, cross-language records."""
    references = _source_refs(source_paths)
    english = data_by_language.get("en") or {}
    locales = {language: data_by_language.get(language) or {} for language in LANGUAGES}
    model: dict[str, Any] = {
        "schemaVersion": 1,
        "sourceReferences": references,
        "profile": {
            "id": "profile:main",
            "sourceReferences": references,
            "localized": {
                language: {
                    "name": locales[language].get("name", ""),
                    "headline": locales[language].get("headline", ""),
                    "location": locales[language].get("location", ""),
                    "summary": locales[language].get("summary", ""),
                    "contact": locales[language].get("contact", {}),
                }
                for language in LANGUAGES
            },
        },
        "companies": [],
        "employment": [],
        "projects": [],
        "skills": [],
        "education": [],
        "certifications": [],
        "languages": [],
        "categories": [],
        "industries": [],
        "achievements": [],
    }

    project_locales = {
        language: {item.get("slug"): item for item in locales[language].get("projects", []) if item.get("slug")}
        for language in LANGUAGES
    }
    experience_locales = {
        language: {
            item.get("project_slug"): item
            for item in locales[language].get("experience", [])
            if item.get("project_slug")
        }
        for language in LANGUAGES
    }

    company_ids: dict[str, str] = {}
    for exp in english.get("experience", []):
        name = _text(exp.get("company"))
        if not name:
            continue
        company_id = f"company:{_slug(name)}"
        company_ids[exp.get("project_slug", company_id)] = company_id
        if any(item["id"] == company_id for item in model["companies"]):
            continue
        localized_names = {
            language: _text(experience_locales[language].get(exp.get("project_slug"), {}).get("company")) or name
            for language in LANGUAGES
        }
        model["companies"].append({
            "id": company_id,
            "names": localized_names,
            "sourceReferences": references,
        })

    for index, exp in enumerate(english.get("experience", [])):
        slug = exp.get("project_slug")
        localized_exp = {language: experience_locales[language].get(slug, {}) for language in LANGUAGES}
        project_id = f"project:{slug}" if slug else None
        start_date, end_date, precision = _parse_period(_text(exp.get("period")))
        employment_id = f"employment:{slug or _slug(exp.get('company', str(index)))}"
        model["employment"].append({
            "id": employment_id,
            "companyId": company_ids.get(slug, f"company:{_slug(_text(exp.get('company')))}"),
            "projectId": project_id,
            "startDate": start_date,
            "endDate": end_date,
            "datePrecision": precision,
            "sourceReferences": references,
            "localized": {
                language: {
                    "company": _text(localized_exp[language].get("company")),
                    "role": _text(localized_exp[language].get("role")),
                    "period": _text(localized_exp[language].get("period")),
                    "location": _text(localized_exp[language].get("location")),
                    "summary": _text(localized_exp[language].get("summary")),
                }
                for language in LANGUAGES
            },
        })

    competency_names: dict[str, dict[str, str]] = {}
    competency_categories: dict[str, str] = {}
    for group_index, group in enumerate(english.get("competencies", [])):
        category_id = f"skill-category:{_slug(group.get('title', str(group_index)))}"
        model["categories"].append({
            "id": category_id,
            "type": "skill",
            "labels": {
                language: _text((locales[language].get("competencies") or [{}] * (group_index + 1))[group_index].get("title"))
                if len(locales[language].get("competencies", [])) > group_index else _text(group.get("title"))
                for language in LANGUAGES
            },
        })
        for item_index, name in enumerate(group.get("items", [])):
            localized = {}
            for language in LANGUAGES:
                groups = locales[language].get("competencies", [])
                items = groups[group_index].get("items", []) if len(groups) > group_index else []
                localized[language] = _text(items[item_index]) if len(items) > item_index else _text(name)
            key = _slug(_text(name))
            competency_names[key] = localized
            competency_categories[key] = category_id

    for slug, project in project_locales["en"].items():
        localized = {language: project_locales[language].get(slug, {}) for language in LANGUAGES}
        localized_project = {
            language: {
                "title": _text(localized[language].get("title")),
                "company": _text(localized[language].get("company")),
                "client": _text(localized[language].get("client")),
                "period": _text(localized[language].get("period")),
                "role": _text(localized[language].get("role")),
                "overview": _text(localized[language].get("overview")),
                "responsibilities": localized[language].get("responsibilities", []),
                "technologies": localized[language].get("technologies", []),
            }
            for language in LANGUAGES
        }
        project_skills: set[str] = set()
        english_technologies = project.get("technologies", [])
        for technology_index, technology in enumerate(english_technologies):
            localized_names = {}
            for language in LANGUAGES:
                localized_technologies = localized[language].get("technologies", [])
                localized_names[language] = _text(
                    localized_technologies[technology_index]
                    if len(localized_technologies) > technology_index else technology
                )
            skill_key = _slug(_text(technology))
            if skill_key in competency_names:
                names = competency_names[skill_key]
                for language in LANGUAGES:
                    if localized_names[language]:
                        names[language] = localized_names[language]
            else:
                competency_names[skill_key] = localized_names
            project_skills.add(f"skill:{skill_key}")
        start_date, end_date, precision = _parse_period(_text(project.get("period")))
        project_categories = _categories(localized_project)
        client_names = {language: _text(localized[language].get("client")) for language in LANGUAGES}
        client_key = _slug(_text(project.get("client")))
        client_id = f"company:{client_key}" if client_key else None
        if client_id and not any(company["id"] == client_id for company in model["companies"]):
            model["companies"].append({
                "id": client_id,
                "names": client_names,
                "sourceReferences": references,
            })
        model["projects"].append({
            "id": f"project:{slug}",
            "slug": slug,
            "categoryIds": [f"project-category:{category}" for category in project_categories],
            "industryIds": ["industry:automotive"] if "automotive" in project_categories else [],
            "skillIds": sorted(project_skills),
            "companyId": company_ids.get(slug),
            "clientId": client_id,
            "startDate": start_date,
            "endDate": end_date,
            "datePrecision": precision,
            "sourceReferences": references,
            "localized": localized_project,
        })

    taxonomy_labels = {
        "artificial-intelligence": ("Artificial Intelligence", "Künstliche Intelligenz", "الذكاء الاصطناعي"),
        "machine-learning": ("Machine Learning", "Maschinelles Lernen", "تعلم الآلة"),
        "generative-ai": ("Generative AI", "Generative KI", "الذكاء الاصطناعي التوليدي"),
        "rpa": ("Robotic Process Automation", "Roboterprozessautomatisierung", "أتمتة العمليات الروبوتية"),
        "automation": ("Automation", "Automatisierung", "الأتمتة"),
        "automotive": ("Automotive", "Automobil", "السيارات"),
        "software-validation": ("Software validation", "Softwarevalidierung", "التحقق من البرمجيات"),
        "cloud-computing": ("Cloud computing", "Cloud Computing", "الحوسبة السحابية"),
        "project-management": ("Project management", "Projektmanagement", "إدارة المشاريع"),
    }
    used_categories = sorted({category for item in model["projects"] for category in item["categoryIds"]})
    model["categories"].extend({
        "id": category,
        "type": "project",
        "labels": dict(zip(LANGUAGES, taxonomy_labels[category.removeprefix("project-category:")])),
    } for category in used_categories)
    if any("automotive" in item["industryIds"] for item in model["projects"]):
        model["industries"].append({
            "id": "industry:automotive",
            "labels": dict(zip(LANGUAGES, taxonomy_labels["automotive"])),
            "sourceReferences": references,
        })

    # Attach experience and project evidence to each normalized skill without duplicating records.
    technology_aliases: dict[str, set[str]] = {}
    for slug, project in project_locales["en"].items():
        for technology in project.get("technologies", []):
            technology_aliases.setdefault(_slug(_text(technology)), set()).add(f"project:{slug}")
    for skill_key, names in competency_names.items():
        project_ids = set(technology_aliases.get(skill_key, set()))
        name_tokens = {_slug(value) for value in names.values() if value}
        for technology_key, refs in technology_aliases.items():
            if technology_key in name_tokens:
                project_ids.update(refs)
        model["skills"].append({
            "id": f"skill:{skill_key}",
            "categoryId": competency_categories.get(skill_key),
            "names": names,
            "projectIds": sorted(project_ids),
            "sourceReferences": references,
        })

    for index, item in enumerate(english.get("education", [])):
        model["education"].append({
            "id": f"education:{_slug(item.get('qualification', str(index)))}",
            "sourceReferences": references,
            "localized": {
                language: {
                    "qualification": (locales[language].get("education") or [{}] * (index + 1))[index].get("qualification", "")
                    if len(locales[language].get("education", [])) > index else _text(item.get("qualification")),
                    "institution": (locales[language].get("education") or [{}] * (index + 1))[index].get("institution", "")
                    if len(locales[language].get("education", [])) > index else _text(item.get("institution")),
                    "year": (locales[language].get("education") or [{}] * (index + 1))[index].get("year", "")
                    if len(locales[language].get("education", [])) > index else _text(item.get("year")),
                }
                for language in LANGUAGES
            },
        })

    for index, name in enumerate(english.get("certifications", [])):
        model["certifications"].append({
            "id": f"certification:{_slug(_text(name))}",
            "sourceReferences": references,
            "localized": {
                language: _text(locales[language].get("certifications", [])[index])
                if len(locales[language].get("certifications", [])) > index else _text(name)
                for language in LANGUAGES
            },
        })

    language_name_keys = {
        "english": "english", "englisch": "english", "الإنجليزية": "english",
        "german": "german", "deutsch": "german", "الألمانية": "german",
        "arabic": "arabic", "العربية": "arabic",
        "urdu": "urdu", "الأوردية": "urdu",
    }
    for item in english.get("languages", []):
        key = _slug(_text(item.get("name")))
        canonical_name = language_name_keys.get(_text(item.get("name")).lower(), key)
        localized = {}
        for language in LANGUAGES:
            entries = locales[language].get("languages", [])
            match = next((
                entry for entry in entries
                if language_name_keys.get(_text(entry.get("name")).lower(), _slug(_text(entry.get("name")))) == canonical_name
            ), None)
            localized[language] = {
                "name": _text(match.get("name")) if match else _text(item.get("name")),
                "level": _text(match.get("level")) if match else _text(item.get("level")),
            }
        model["languages"].append({
            "id": f"language:{canonical_name}",
            "sourceReferences": references,
            "localized": localized,
        })

    return model
