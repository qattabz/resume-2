import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT))

def test_source_files_exist():
    for language in ("en", "de", "ar"):
        assert (ROOT / "resume-data" / "json" / f"{language}.json").is_file()

def test_dist_routes_exist():
    dist = ROOT / "dist"
    for route in ("index.html", "en/index.html", "de/index.html", "ar/index.html",
                  "en/projects/vw-e-drive-inverter/index.html",
                  "de/projects/vw-e-drive-inverter/index.html",
                  "ar/projects/vw-e-drive-inverter/index.html"):
        assert (dist / route).is_file(), route

def test_json_data_is_structured():
    for language in ("en", "de", "ar"):
        data = json.loads((ROOT / "resume-data" / "json" / f"{language}.json").read_text(encoding="utf-8"))
        assert data["name"]
        assert len(data["projects"]) == 6
