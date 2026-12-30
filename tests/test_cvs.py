import json
import unicodedata
from pathlib import Path

from pypdf import PdfReader

ROOT = Path(__file__).resolve().parent.parent
PDF_DIR = ROOT / "resume-data" / "pdf"

EXPECTED = {
    "Tajammul_Shah_1P_Resume_EN.pdf": "Tajammul_Shah_1P_Resume_EN.pdf",
    "Tajammul_Shah_Full_Resume_EN.pdf": "Tajammul_Shah_Full_Resume_EN.pdf",
    "Tajammul_Shah_1P_Resume_DE.pdf": "Tajammul_Shah_1P_Resume_DE.pdf",
    "Tajammul_Shah_Full_Resume_DE.pdf": "Tajammul_Shah_Full_Resume_DE.pdf",
    "Tajammul_Shah_1P_Resume_AR.pdf": "Tajammul_Shah_1P_Resume_AR.pdf",
    "Tajammul_Shah_Full_Resume_AR.pdf": "Tajammul_Shah_Full_Resume_AR.pdf",
}


def test_localized_resume_pdfs_are_complete_single_page_documents():
    for filename in EXPECTED.values():
        path = PDF_DIR / filename
        assert path.is_file() and path.stat().st_size > 10_000
        reader = PdfReader(str(path))
        assert len(reader.pages) >= 1, filename
        total_text = "".join(page.extract_text() or "" for page in reader.pages)
        assert len(total_text) > 1_000, filename
        if "_1P_" in filename:
            assert len(reader.pages) == 1, filename


def test_arabic_pdf_has_requested_name_and_embedded_arabic_fonts():
    reader = PdfReader(str(PDF_DIR / "Tajammul_Shah_1P_Resume_AR.pdf"))
    text = unicodedata.normalize("NFKC", reader.pages[0].extract_text() or "")
    assert "تجمل شاه" in text
    embedded_fonts = []
    for font_ref in reader.pages[0]["/Resources"]["/Font"].get_object().values():
        font = font_ref.get_object()
        descriptor_ref = font.get("/FontDescriptor")
        if descriptor_ref:
            descriptor = descriptor_ref.get_object()
            embedded_fonts.extend(
                descriptor[key] for key in ("/FontFile", "/FontFile2", "/FontFile3")
                if descriptor.get(key)
            )
    assert embedded_fonts


def test_arabic_site_name_is_exactly_requested():
    data = json.loads((ROOT / "resume-data" / "json" / "ar.json").read_text(encoding="utf-8"))
    assert data["name"] == "تجمل شاه"


def test_home_and_project_pages_link_locale_specific_resume_pairs():
    dist = ROOT / "dist"
    pairs = {
        "en": (
            "Tajammul_Shah_1P_Resume_EN.pdf",
            "Tajammul_Shah_Full_Resume_EN.pdf",
            "One-page Résumé",
            "Résumé (Full)",
        ),
        "de": (
            "Tajammul_Shah_1P_Resume_DE.pdf",
            "Tajammul_Shah_Full_Resume_DE.pdf",
            "Einseitiges Résumé",
            "Vollständiger Lebenslauf",
        ),
        "ar": (
            "Tajammul_Shah_1P_Resume_AR.pdf",
            "Tajammul_Shah_Full_Resume_AR.pdf",
            "السيرة الذاتية من صفحة واحدة",
            "السيرة الذاتية الكاملة",
        ),
    }
    for locale, (one, full, one_label, full_label) in pairs.items():
        pages = [
            dist / locale / "index.html",
            dist / locale / "projects" / "vw-e-drive-inverter" / "index.html",
        ]
        for page in pages:
            content = page.read_text(encoding="utf-8")
            assert f"/resume-data/pdf/{one}" in content, page
            assert f"/resume-data/pdf/{full}" in content, page
            assert one_label in content, (page, one_label)
            assert full_label in content, (page, full_label)
            assert "docx" not in content.lower(), page
    root = (dist / "index.html").read_text(encoding="utf-8")
    english = (dist / "en" / "index.html").read_text(encoding="utf-8")
    assert "Tajammul_Shah_1P_Resume_EN.pdf" in root
    assert "Tajammul_Shah_Full_Resume_EN.pdf" in root
    assert "Tajammul_Shah_1P_Resume_EN.pdf" in english
    assert "Tajammul_Shah_Full_Resume_EN.pdf" in english
