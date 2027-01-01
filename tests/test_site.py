import json
import sys
import xml.etree.ElementTree as ET
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))
sys.path.insert(0, str(ROOT / "app"))
from build import (
    build_page_navigation,
    resolve_chat_language_options,
    resolve_left_panel,
    resolve_main_photo,
    resolve_navigation_settings,
    resolve_return_to_top_threshold,
    resolve_site_photos,
    resolve_talk_pointer,
)

def test_source_files_exist():
    for language in ("en", "de", "ar"):
        assert (ROOT / "resume-data" / "json" / f"{language}.json").is_file()
    assert (ROOT / "resume-data" / "canonical.json").is_file()
    assert (ROOT / "resume-data" / "search-synonyms.json").is_file()

def test_dist_routes_exist():
    dist = ROOT / "dist"
    for route in ("index.html", "en/index.html", "de/index.html", "ar/index.html",
                  "en/projects/vw-e-drive-inverter/index.html",
                  "de/projects/vw-e-drive-inverter/index.html",
                  "ar/projects/vw-e-drive-inverter/index.html"):
        assert (dist / route).is_file(), route

def test_all_pages_have_complete_site_navigation_and_return_to_top():
    dist = ROOT / "dist"
    languages = ("en", "de", "ar")
    routes = ["/"]
    pages = [("/", dist / "index.html")]
    data_by_language = {
        language: json.loads(
            (ROOT / "resume-data" / "json" / f"{language}.json").read_text(encoding="utf-8")
        )
        for language in languages
    }

    for language in languages:
        route = f"/{language}/"
        routes.append(route)
        pages.append((route, dist / language / "index.html"))
        for project in data_by_language[language]["projects"]:
            route = f"/{language}/projects/{project['slug']}/"
            routes.append(route)
            pages.append((route, dist / language / "projects" / project["slug"] / "index.html"))

    assert len(routes) == len(set(routes))
    for route, path in pages + [("/404.html", dist / "404.html")]:
        html = path.read_text(encoding="utf-8")
        assert 'class="site-navigation"' in html
        assert html.count('class="site-page-link"') == len(routes)
        for listed_route in routes:
            assert f'class="site-page-link" href="{listed_route}"' in html
        if route in routes and route != "/":
            assert f'class="site-page-link" href="{route}" aria-current="page"' in html
        if route in ("/en/", "/de/", "/ar/"):
            assert 'href="#education"' in html
            assert 'href="#certifications"' in html
        if "/projects/" in route:
            assert 'class="project-section-navigation"' in html
            assert 'href="#project-overview"' in html
            assert 'id="project-overview"' in html
            assert "has-current-descendant" in html
        if route not in ("/", "/404.html"):
            assert 'id="page-top"' in html
            minimum_section_links = html.count('<section id="project-') + 2 if "/projects/" in route else 6
            assert html.count('class="section-top-link"') >= minimum_section_links
            if route in ("/en/", "/de/", "/ar/"):
                hero = html.split('<section class="hero">', 1)[1].split("</section>", 1)[0]
                assert 'class="section-top-link"' not in hero
        assert 'data-return-to-top' in html
        assert 'data-show-after="400"' in html
        menu_title = (
            "Lebenslauf" if route.startswith("/de/") else
            "السيرة الذاتية" if route.startswith("/ar/") else
            "Resume"
        )
        menu_summary = html.split("<summary>", 1)[1].split("</summary>", 1)[0]
        assert menu_title in menu_summary
        assert 'class="site-menu-ai-icon"' in menu_summary
        top_label = (
            "Zurück nach oben" if route.startswith("/de/") else
            "العودة إلى الأعلى" if route.startswith("/ar/") else
            "Return to top"
        )
        assert f'aria-label="{top_label}"' in html
        assert 'src="/static/page-navigation.js"' in html
        if route == "/":
            assert f'class="site-page-link" href="{route}" aria-current="page"' in html
            assert '<span class="welcome-nav-note">' not in html
            assert html.index('<a href="/en/" lang="en">EN</a>') < html.index('<a href="/de/" lang="de">DE</a>')
            assert html.index('<a href="/de/" lang="de">DE</a>') < html.index('<a href="/ar/" lang="ar">AR</a>')

    assert resolve_return_to_top_threshold(
        json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))
    ) == 400
    config = json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))
    for invalid in (0, -1, 1.5, True, 5001):
        config["site"]["navigation"]["settings"]["returnToTopThreshold"] = invalid
        with pytest.raises(ValueError, match="returnToTopThreshold"):
            resolve_return_to_top_threshold(config)

def test_resume_menu_is_configurable_and_validates_routes_depth_and_hierarchy():
    from copy import deepcopy
    from build import LANG

    config = json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))
    data_by_language = {
        language: json.loads(
            (ROOT / "resume-data" / "json" / f"{language}.json").read_text(encoding="utf-8")
        )
        for language in LANG
    }

    navigation = build_page_navigation(data_by_language, "/", "en", config)
    assert navigation["labels"]["menu_title"] == "Resume"
    assert [item["id"] for item in navigation["items"]] == [
        "home", "profile-en", "profile-de", "profile-ar"
    ]
    english_profile = navigation["items"][1]
    assert english_profile["path"] == "/en/"
    assert english_profile["children"]
    assert all(not project["children"] for project in english_profile["children"])

    nested = deepcopy(config)
    sample_project = data_by_language["en"]["projects"][0]
    nested["site"]["navigation"]["settings"]["maxMenuLevels"] = 3
    nested["site"]["navigation"]["items"] = [{
        "id": "home",
        "labels": {"en": "Home", "de": "Startseite", "ar": "الرئيسية"},
        "path": "/",
        "children": [{
            "id": "profile",
            "labels": {"en": "Profile", "de": "Profil", "ar": "الملف المهني"},
            "path": "/en/",
            "children": [{
                "id": "project",
                "labels": {"en": "Project", "de": "Projekt", "ar": "مشروع"},
                "path": f"/en/projects/{sample_project['slug']}/",
            }],
        }],
    }]
    nested_menu = build_page_navigation(
        data_by_language,
        f"/en/projects/{sample_project['slug']}/",
        "en",
        nested,
    )
    assert nested_menu["items"][0]["contains_current"]
    assert nested_menu["items"][0]["children"][0]["contains_current"]
    assert nested_menu["items"][0]["children"][0]["children"][0]["current"]

    configurable = deepcopy(config)
    settings = configurable["site"]["navigation"]["settings"]
    settings["menuTitle"]["en"] = "Career"
    settings["maxMenuLevels"] = 1
    configurable["site"]["navigation"]["items"][0]["labels"]["en"] = "Start"
    configurable["site"]["navigation"]["items"].reverse()
    shallow = build_page_navigation(data_by_language, "/", "en", configurable)
    assert shallow["labels"]["menu_title"] == "Career"
    assert shallow["items"][0]["id"] == "profile-ar"
    assert shallow["items"][-1]["label"] == "Start"
    assert all(not item["children"] for item in shallow["items"])

    hidden_profile = deepcopy(config)
    hidden_profile["site"]["navigation"]["items"][1]["visible"] = False
    hidden_menu = build_page_navigation(data_by_language, "/", "en", hidden_profile)
    assert "profile-en" not in {item["id"] for item in hidden_menu["items"]}

    configurable = deepcopy(config)
    english_projects = data_by_language["en"]["projects"]
    slugs = [project["slug"] for project in english_projects]
    configurable["site"]["navigation"]["items"][1]["projectOrder"] = list(reversed(slugs))
    configurable["site"]["navigation"]["items"][1]["hiddenProjects"] = [slugs[0]]
    ordered = build_page_navigation(data_by_language, "/", "en", configurable)
    project_children = ordered["items"][1]["children"]
    assert [item["path"] for item in project_children] == [
        f"/en/projects/{slug}/" for slug in reversed(slugs) if slug != slugs[0]
    ]
    assert f"/en/projects/{slugs[0]}/" not in {
        item["path"] for item in project_children
    }

    invalid = deepcopy(config)
    invalid["site"]["navigation"]["settings"]["maxMenuLevels"] = 9
    with pytest.raises(ValueError, match="maxMenuLevels"):
        resolve_navigation_settings(invalid)

    invalid = deepcopy(config)
    invalid["site"]["navigation"]["items"][1]["path"] = "/missing/"
    with pytest.raises(ValueError, match="generated site route"):
        build_page_navigation(data_by_language, "/", "en", invalid)

    invalid = deepcopy(config)
    home = invalid["site"]["navigation"]["items"][0]
    home["children"] = [home]
    with pytest.raises(ValueError, match="Circular"):
        build_page_navigation(data_by_language, "/", "en", invalid)

def test_configured_profile_and_project_routes_are_used_consistently(monkeypatch):
    from copy import deepcopy
    import build as build_module
    from build import LANG, language_routes

    config = deepcopy(build_module.CONFIG)
    profiles = {"en": "/cv/en/", "de": "/cv/de/", "ar": "/cv/ar/"}
    settings = config["site"]["navigation"]["settings"]
    settings["profilePaths"] = profiles
    settings["projectRouteTemplate"] = "/work/{language}/{slug}/"
    for code, path in profiles.items():
        config["site"]["navigation"]["items"][list(LANG).index(code) + 1]["path"] = path
    monkeypatch.setattr(build_module, "CONFIG", config)

    assert language_routes("home") == profiles
    assert language_routes("project", "sample-project") == {
        code: f"/work/{code}/sample-project/" for code in LANG
    }

def test_configured_photos_are_independent_and_copied_to_dist():
    config = json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))
    assert config["site"]["leftPanel"]["mode"] == "Quotes"
    photos = resolve_site_photos(config)
    main_photo, animated = resolve_main_photo(config, photos)
    assert photos == {
        "main": "/static/welcome-photo.png",
        "en": "/static/profile-photo.png",
        "de": "/static/profile-photo.png",
        "ar": "/static/profile-photo.png",
    }
    root_homepage = (ROOT / "dist" / "index.html").read_text(encoding="utf-8")
    assert '<figure class="welcome-visual">' in root_homepage
    header_home_link = '<a class="site-home-link" href="/" aria-current="page">Home</a>'
    assert root_homepage.count(header_home_link) == 1
    photo_figure = root_homepage.split('<figure class="welcome-visual">', 1)[1].split("</figure>", 1)[0]
    assert '<a class="site-home-link"' not in photo_figure
    root_navigation = root_homepage.split('<nav class="site-navigation"', 1)[1].split("</nav>", 1)[0]
    assert root_navigation.index(header_home_link) < root_navigation.index("<summary>")
    assert 'class="site-home-link"' in root_navigation
    assert 'class="site-home-link"' in (ROOT / "dist" / "en" / "index.html").read_text(encoding="utf-8")
    assert '<img class="welcome-photo" src="/static/welcome-photo.png" alt="Portrait of Tajammul Shah">' in root_homepage
    intro = root_homepage.split('<div class="welcome-intro">', 1)[1].split("</div>\n          <div class=\"welcome-content\">", 1)[0]
    assert intro.index('<figure class="welcome-visual">') < intro.index("<h1>Welcome.")
    assert "<h1>Welcome. Explore<br>Mr. Shah’s<br>expertise.</h1>" in root_homepage
    assert "<h2 class=\"welcome-tagline\">Understanding Intelligence. Engineering the Future.</h2>" in root_homepage
    assert (
        "<p class=\"welcome-tagline-description\">Exploring the intersection of Artificial Intelligence, "
        "Machine Learning, Generative AI, LLMs, AI Agents and Intelligent Automation.</p>" in root_homepage
    )
    assert 'class="welcome-content"' in root_homepage
    assert '<section class="quote-rotator"' in root_homepage
    quote_items = root_homepage.split('<ol id="quote-items" hidden>', 1)[1].split("</ol>", 1)[0]
    assert quote_items.count("<li>") == 10
    assert 'src="/static/quote-rotator.js"' in root_homepage
    assert '<section class="ai-tech-flow"' not in root_homepage
    config = json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))
    assert config["site"]["tagline"]["title"] == "Understanding Intelligence. Engineering the Future."
    assert config["site"]["tagline"]["description"] == (
        "Exploring the intersection of Artificial Intelligence, Machine Learning, Generative AI, "
        "LLMs, AI Agents and Intelligent Automation."
    )
    css = (ROOT / "static" / "site.css").read_text(encoding="utf-8")
    assert ".welcome-layout { width:auto; margin-inline-start:var(--welcome-column-gap);" in css
    assert "--welcome-column-gap:.5cm" in css
    assert "--welcome-reference-gap:clamp(24px,3vw,44px)" in css
    assert ".welcome-layout { grid-template-columns:minmax(0,.265fr) minmax(0,.47fr) minmax(0,.265fr); gap:var(--welcome-column-gap);" in css
    assert ".welcome-layout { --welcome-grid-reference-gap:22px; grid-template-columns:minmax(0,.235fr) minmax(0,.53fr) minmax(0,.235fr);" in css
    assert ".welcome-layout { width:auto; margin-inline:0; grid-template-columns:1fr; gap:24px; }" in css
    assert ".welcome-nav { width:calc(100% - 1cm); max-width:none;" in css
    assert "justify-content:flex-start; gap:1cm; }" in css
    assert ".languages { margin-left:auto; gap:10px; direction:ltr; flex:none; }" in css
    assert ".section-top-link { width:max-content; display:flex;" in css
    assert "--menu-surface:#fff" in css
    assert ".site-menu { position:relative; }" in css
    assert "width:max-content; max-width:var(--menu-panel-max-width,min(440px,calc(100vw - 32px)))" in css
    assert '.site-menu[data-panel-side="left"] .site-menu-panel { left:auto; right:0; }' in css
    assert "width:max-content; max-width:var(--submenu-max-width,min(440px,calc(100vw - 32px)))" in css
    assert '.site-menu-item[data-submenu-side="right"] > .site-submenu { left:calc(100% - 1px); right:auto; }' in css
    assert '.site-menu-item[data-submenu-side="left"] > .site-submenu { left:auto; right:calc(100% - 1px); }' in css
    assert ".site-menu-ai-icon {" in css
    assert ".site-menu-ai-icon {" in css and "background:var(--tint); color:var(--green);" in css
    assert ".site-menu[open] .site-menu-ai-icon { color:var(--accent); background:var(--menu-surface);" in css
    assert ".site-submenu-toggle { flex:none; width:32px;" in css
    assert "color:var(--green); font:inherit; font-size:1rem;" in css
    assert ".welcome-arrow { color:var(--green);" in css
    assert ".quote-rotator { min-width:0; grid-column:1; grid-row:1; align-self:center; min-height:280px;" in css
    assert "data-left-panel-mode" not in root_homepage
    assert "data-left-panel-mode" not in css
    assert ".welcome-copy { min-width:0; grid-column:2; grid-row:1; }" in css
    assert ".ai-tech-flow { min-width:0; grid-column:1; grid-row:1;" in css
    assert ".welcome-copy,.ai-tech-flow,.quote-rotator { grid-column:1; grid-row:auto; }" in css
    assert "@keyframes binary-scroll" in css
    assert "@keyframes neural-signal" in css
    assert "@keyframes tokenize" in css
    assert "@keyframes agent-link" in css
    assert ".ai-tech-flow * { animation:none !important; scroll-behavior:auto !important; }" in css
    assert main_photo == "/static/welcome-photo.png"
    assert not animated
    assert (ROOT / "dist" / "static" / "welcome-photo.png").is_file()
    assert (ROOT / "dist" / "static" / "profile-photo.png").is_file()
    for language in ("en", "de", "ar"):
        homepage = (ROOT / "dist" / language / "index.html").read_text(encoding="utf-8")
        assert '<img src="/static/profile-photo.png"' in homepage

def test_main_photo_config_supports_animation_or_safe_still_path():
    config = json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))
    photos = resolve_site_photos(config)
    config["site"]["mainPhotoPresentation"] = "photoAnimation"
    assert resolve_main_photo(config, photos) == ("/static/welcome-photo.png", True)

    config["site"]["mainPhotoPresentation"] = "../outside.png"
    try:
        resolve_main_photo(config, photos)
    except ValueError as error:
        assert "stay within the static directory" in str(error)
    else:
        raise AssertionError("Unsafe main photo path should fail")

def test_left_panel_config_selects_animation_or_ten_rotating_quotes():
    from copy import deepcopy
    from jinja2 import Environment, FileSystemLoader, select_autoescape
    from build import LANG, language_routes

    config = json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))
    panel = resolve_left_panel(config)
    data_by_language = {
        language: json.loads(
            (ROOT / "resume-data" / "json" / f"{language}.json").read_text(encoding="utf-8")
        )
        for language in LANG
    }
    navigation = build_page_navigation(data_by_language, "/", "en", config)
    assert panel["mode"] == "quotes"
    assert panel["quote_interval_seconds"] == 5
    assert len(panel["quotes"]) == 10

    config["site"]["leftPanel"]["mode"] = "quotes"
    config["site"]["leftPanel"]["quoteIntervalSeconds"] = 7
    config["site"]["tagline"] = {"title": "Configured title", "description": "Configured description"}
    panel = resolve_left_panel(config)
    env = Environment(loader=FileSystemLoader(str(ROOT / "templates")), autoescape=select_autoescape(["html", "xml"]))
    env.globals["base_url"] = config["site"]["baseUrl"]
    env.globals["lang"] = LANG
    def render_page(panel_config):
        return env.get_template("welcome.html").render(
            data=json.loads((ROOT / "resume-data" / "json" / "en.json").read_text(encoding="utf-8")),
            code="en",
            meta=LANG["en"],
            routes=language_routes("home"),
            chat_initially_open=False,
            canonical=f'{config["site"]["baseUrl"]}/',
            photo_src="/static/welcome-photo.png",
            animate_main_photo=False,
            tagline=config["site"]["tagline"],
            left_panel=panel_config,
            page_navigation=navigation,
            talk_pointer=resolve_talk_pointer(config, "en"),
        )

    page = render_page(panel)
    assert '<section class="quote-rotator"' in page
    assert 'data-interval-ms="7000"' in page
    assert '<h2 class="welcome-tagline">Configured title</h2>' in page
    assert '<p class="welcome-tagline-description">Configured description</p>' in page
    assert 'src="/static/quote-rotator.js"' in page
    assert 'src="/static/ai-flow.js"' not in page
    quote_items = page.split('<ol id="quote-items" hidden>', 1)[1].split("</ol>", 1)[0]
    assert quote_items.count("<li>") == 10

    config["site"]["leftPanel"]["mode"] = "Animation"
    animation_page = render_page(resolve_left_panel(config))
    assert '<section class="ai-tech-flow"' in animation_page
    assert 'id="ai-flow-toggle"' in animation_page
    assert 'src="/static/ai-flow.js"' in animation_page
    assert '<section class="quote-rotator"' not in animation_page

    invalid = deepcopy(config)
    invalid["site"]["leftPanel"]["mode"] = "Poster"
    try:
        resolve_left_panel(invalid)
    except ValueError as error:
        assert "'Animation' or 'Quotes'" in str(error)
    else:
        raise AssertionError("The left panel mode must be Animation or Quotes")

    invalid = deepcopy(config)
    invalid["site"]["leftPanel"]["quotes"].pop()
    try:
        resolve_left_panel(invalid)
    except ValueError as error:
        assert "exactly 10 non-empty strings" in str(error)
    else:
        raise AssertionError("The quote panel must have exactly 10 quotes")

    invalid = deepcopy(config)
    invalid["site"]["leftPanel"]["quoteIntervalSeconds"] = 0
    try:
        resolve_left_panel(invalid)
    except ValueError as error:
        assert "positive whole number" in str(error)
    else:
        raise AssertionError("The quote interval must be a positive whole number")

def test_photo_config_accepts_other_image_extensions_and_rejects_unsafe_or_invalid_paths(tmp_path):
    from copy import deepcopy

    static = tmp_path / "static"
    static.mkdir()
    for filename in ("main.jpg", "en.jpeg", "de.webp", "ar.svg"):
        (static / filename).write_bytes(b"image")
    config = {
        "site": {
            "photos": {
                "main": "main.jpg",
                "en": "en.jpeg",
                "de": "de.webp",
                "ar": "ar.svg",
            }
        }
    }
    assert resolve_site_photos(config, static) == {
        "main": "/static/main.jpg",
        "en": "/static/en.jpeg",
        "de": "/static/de.webp",
        "ar": "/static/ar.svg",
    }

    for invalid, message in (
        ("../outside.png", "stay within the static directory"),
        ("missing.png", "does not resolve to a file"),
        ("photo.txt", "recognized browser image format"),
    ):
        invalid_config = deepcopy(config)
        invalid_config["site"]["photos"]["main"] = invalid
        if invalid == "photo.txt":
            (static / invalid).write_text("not an image", encoding="utf-8")
        try:
            resolve_site_photos(invalid_config, static)
        except ValueError as error:
            assert message in str(error)
        else:
            raise AssertionError(f"Expected invalid photo path {invalid!r} to fail")

def test_chat_widget_in_every_language_and_project_route():
    dist = ROOT / "dist"
    root_homepage = (dist / "index.html").read_text(encoding="utf-8")
    english_resume = (dist / "en" / "index.html").read_text(encoding="utf-8")
    assert "<title>Welcome" in root_homepage
    assert "welcome-language-cards" in root_homepage
    assert "Explore the profile" in root_homepage
    assert "Prefer to ask directly?" in root_homepage
    assert 'data-open-on-load="false"' in root_homepage
    assert 'aria-expanded="false"' in root_homepage
    assert 'id="recruiter-chat-panel"' in root_homepage
    assert 'id="chat-talk-pointer"' in root_homepage
    assert 'aria-describedby="chat-talk-pointer"' in root_homepage
    assert 'data-pointer-hide-after-click="true"' in root_homepage
    assert '<option value="auto">' in root_homepage
    assert '<figure class="welcome-visual">' in root_homepage
    assert '<img class="welcome-photo" src="/static/welcome-photo.png"' in root_homepage
    assert 'data-language-choice="ar"' in root_homepage
    assert 'href="/en/" lang="en"' in root_homepage
    assert 'href="/de/" lang="de"' in root_homepage
    assert 'href="/ar/" lang="ar"' in root_homepage
    arabic_card = root_homepage.split('class="welcome-language-card" href="/ar/" lang="ar"', 1)[1].split("</a>", 1)[0]
    assert '<span class="welcome-arrow" aria-hidden="true">→</span>' in arabic_card
    assert '<link rel="canonical" href="https://www.tajammulshah.com/">' in root_homepage
    assert '<link rel="canonical" href="https://www.tajammulshah.com/en/">' in english_resume
    assert '<h1>Tajammul Shah</h1>' in english_resume
    assert 'id="profile"' in english_resume
    assert 'id="experience"' in english_resume
    assert "welcome-language-cards" not in english_resume
    assert "chat-ai-art" not in root_homepage
    assert "chat-ai-art" not in english_resume
    assert 'class="chat-welcome"' in root_homepage
    for language in ("en", "de", "ar"):
        homepage = (dist / language / "index.html").read_text(encoding="utf-8")
        project = (dist / language / "projects/vw-e-drive-inverter/index.html").read_text(encoding="utf-8")
        assert 'class="recruiter-chat"' in homepage
        assert 'class="recruiter-chat"' in project
        assert 'data-open-on-load="false"' in homepage
        assert 'data-open-on-load="false"' in project
        assert 'id="chat-talk-pointer"' in homepage
        assert 'aria-describedby="chat-talk-pointer"' in homepage
        assert 'data-pointer-hide-after-click="true"' in homepage
        assert 'id="chat-talk-pointer"' not in project
        assert '<img src="/static/profile-photo.png"' in homepage
        assert (
            'alt="Portrait of Tajammul Shah"' in homepage if language == "en" else
            'alt="Porträt von Tajammul Shah"' in homepage if language == "de" else
            'alt="صورة شخصية للسيد شاه"' in homepage
        )
        assert 'class="chat-language-choice"' in homepage
        assert '<button type="button" data-language-choice="en" aria-label="English">EN</button>' in homepage
        assert '<button type="button" data-language-choice="de" aria-label="Deutsch">DE</button>' in homepage
        assert '<button type="button" data-language-choice="ar" aria-label="العربية">AR</button>' in homepage
        assert "chat-ai-art" not in homepage
    assert 'dir="rtl"' in (dist / "ar" / "index.html").read_text(encoding="utf-8")
    assert (dist / "resume-data/json/ar.json").is_file()
    assert (dist / "resume-data/canonical.json").is_file()
    assert (dist / "resume-data/search-synonyms.json").is_file()
    assert (dist / "static/profile-photo.png").is_file()

def test_chat_language_options_are_configurable_and_rendered():
    config = json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))
    options, quick_options = resolve_chat_language_options(config)
    assert options[0] == {"value": "auto", "label": "Auto"}
    assert {item["value"] for item in options} >= {
        "auto", "en", "de", "ar", "zh", "yue", "fr", "es", "ru", "ur", "hi"
    }
    assert [(item["value"], item["label"]) for item in quick_options] == [
        ("en", "EN"), ("de", "DE"), ("ar", "AR")
    ]

    custom = json.loads(json.dumps(config))
    custom["site"]["chat"] = {
        "languageOptions": [
            {"value": "auto", "label": "Detect"},
            {"value": "en", "label": "English (custom)"}
        ],
        "quickLanguageOptions": [{"value": "en", "label": "EN"}]
    }
    custom_options, custom_quick = resolve_chat_language_options(custom)
    assert custom_options[0]["label"] == "Detect"
    assert custom_quick == [{
        "value": "en",
        "label": "EN",
        "aria_label": "English (custom)"
    }]
    with pytest.raises(ValueError, match="Duplicate chat language option"):
        custom["site"]["chat"]["languageOptions"].append({"value": "en", "label": "Duplicate"})
        resolve_chat_language_options(custom)

    homepage = (ROOT / "dist" / "index.html").read_text(encoding="utf-8")
    assert '<option value="auto">Auto</option>' in homepage
    assert "Auto — match my message" not in homepage
    assert 'Welcome! I’m glad you’re here. I can help you explore Mr. Shah’s documented expertise, professional experience and projects.' in homepage
    assert "Choose English, Deutsch or العربية—or ask me anything about his work." not in (
        ROOT / "dist" / "static" / "chat.js"
    ).read_text(encoding="utf-8")

def test_talk_pointer_configuration_localizes_and_validates_behavior():
    from copy import deepcopy

    config = json.loads((ROOT / "resume.config.json").read_text(encoding="utf-8"))
    assert resolve_talk_pointer(config, "en")["description"] == "Click here to get assistance"
    assert resolve_talk_pointer(config, "de")["description"] == "Klicken Sie hier, um Hilfe zu erhalten"
    assert resolve_talk_pointer(config, "ar")["description"] == "اضغط هنا للحصول على المساعدة"
    assert resolve_talk_pointer(config, "ar")["position"] == "auto"
    assert resolve_talk_pointer(config, "en")["hide_after_click"] is True

    custom = deepcopy(config)
    custom["site"]["talkPointer"]["description"] = "Ask us for help"
    custom["site"]["talkPointer"]["animation"] = "none"
    custom["site"]["talkPointer"]["position"] = "left"
    assert resolve_talk_pointer(custom, "de")["description"] == "Ask us for help"
    assert resolve_talk_pointer(custom, "en")["animation"] == "none"
    assert resolve_talk_pointer(custom, "en")["position"] == "left"

    invalid = deepcopy(config)
    invalid["site"]["talkPointer"]["animation"] = "wiggle"
    try:
        resolve_talk_pointer(invalid, "en")
    except ValueError as error:
        assert "'bounce', 'pulse', or 'none'" in str(error)
    else:
        raise AssertionError("Unsupported pointer animation must fail")

def test_sitemap_lists_welcome_hub_and_resume_routes_once_with_language_alternates():
    sitemap = ET.parse(ROOT / "dist" / "sitemap.xml").getroot()
    namespace = {
        "sm": "http://www.sitemaps.org/schemas/sitemap/0.9",
        "xhtml": "http://www.w3.org/1999/xhtml",
    }
    locs = [node.text for node in sitemap.findall("sm:url/sm:loc", namespace)]
    assert locs.count("https://www.tajammulshah.com/") == 1
    assert locs.count("https://www.tajammulshah.com/en/") == 1
    root_url = sitemap.find("sm:url[sm:loc='https://www.tajammulshah.com/']", namespace)
    assert root_url is not None
    alternates = {
        item.attrib["hreflang"]: item.attrib["href"]
        for item in root_url.findall("xhtml:link", namespace)
    }
    assert alternates == {
        "en": "https://www.tajammulshah.com/en/",
        "de": "https://www.tajammulshah.com/de/",
        "ar": "https://www.tajammulshah.com/ar/",
        "x-default": "https://www.tajammulshah.com/",
    }

def test_json_data_is_structured():
    for language in ("en", "de", "ar"):
        data = json.loads((ROOT / "resume-data" / "json" / f"{language}.json").read_text(encoding="utf-8"))
        assert data["name"]
        assert len(data["projects"]) == 6
