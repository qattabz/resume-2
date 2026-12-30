from __future__ import annotations

import argparse
import json
import shutil
from pathlib import Path
from xml.sax.saxutils import escape

import arabic_reshaper
from bidi.algorithm import get_display
from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, KeepTogether


ROOT = Path(__file__).resolve().parent.parent
PDF_DIR = ROOT / "resume-data" / "pdf"
SOURCE_ATTACHMENT = Path(
    r"C:\Users\qatta\.copilot\attachments\90ca718a-bf12-46cf-bf72-54d0c3cfbb41-Tajammul_Shah_1P_Resume.pdf"
)
FULL_EN_SOURCE = Path(
    r"C:\Users\qatta\PyCharmMiscProject\Training\Rogue\My_Project\resume-2\Full_Resume\English\Tajammul_Shah_Resume.pdf"
)
FULL_DE_SOURCE = Path(
    r"C:\Users\qatta\PyCharmMiscProject\Training\Rogue\My_Project\resume-2\Full_Resume\German\Tajammul_Shah_Lebenslauf.pdf"
)
FONT_PATH = Path(r"C:\Windows\Fonts\tahoma.ttf")
FONT_BOLD_PATH = Path(r"C:\Windows\Fonts\tahomabd.ttf")
INK = colors.HexColor("#172724")
MUTED = colors.HexColor("#53615d")
GREEN = colors.HexColor("#315b50")
RUST = colors.HexColor("#9c6041")
RULE = colors.HexColor("#d8dfdc")


TEXT = {
    "de": {
        "name": "Tajammul Shah",
        "headline": "TESTMANAGER | SYSTEMVALIDIERUNG | SOFTWARETEST & VERIFIKATION",
        "location": "Nürnberg, Bayern, Deutschland",
        "permit": "Unbefristete Niederlassungserlaubnis",
        "driving": "Führerschein: Klasse B",
        "profile": "BERUFLICHES PROFIL",
        "summary": (
            "ISTQB-zertifizierter Software-Test- und Verifikationsmanager mit mehr als 15 Jahren Erfahrung in "
            "Embedded-ECU-Software, Systemvalidierung und der Führung international verteilter Teams. Erfahrung "
            "entlang des V-Modells und des gesamten Produktlebenszyklus: Teststrategie und -planung, Aufwands- "
            "und Kostenschätzung, Risikomanagement, Stakeholder-Koordination, Verifikationsnachweise und "
            "Freigabebereitschaft. Fundierte Kenntnisse in funktionaler Sicherheit (ISO 26262), SOTIF "
            "(ISO 21448), Automotive Cybersecurity (ISO/SAE 21434; UN R155/R156), Secure Boot, "
            "Firmware-Updates und Fahrzeugkommunikation."
        ),
        "competencies": "KERNKOMPETENZEN",
        "groups": [
            ("Testmanagement & Führung", "Teststrategie, Testplanung, Führung von Testteams, Ressourcen- und Kostenschätzung, risikobasiertes Testen, Anforderungs-Traceability, Fehler-Lifecycle-Management, Testreporting, Qualitätskennzahlen, Lieferanten- und Kundenkoordination."),
            ("Testautomatisierung & Programmierung", "Python, JavaScript, Embedded C, CAPL, pytest, Playwright, Selenium, Vector CANoe, dSPACE AutomationDesk, MATLAB/Simulink, generative KI (GenAI), Large Language Models (LLMs), LLM-Integration, LangChain, Retrieval-Augmented Generation (RAG), automatisierte Testfallerstellung, Funktionstests."),
            ("API-Entwicklung & Systemintegration", "REST-APIs, API-Entwicklung und -Integration, Flask, FastAPI, Swagger/OpenAPI, Postman, Webservices, Webhooks, JSON, XML, Datenaustausch, Cloud-/Webschnittstellen, Backend-Services, Gateway-Software, Systemschnittstellen, Datenkonsistenz, Software- und Hardwareintegration."),
            ("CI/CD & DevOps", "Jenkins, Git, GitLab, CI/CD-Workflows, automatisierte Testausführung, Build-Automatisierung, Softwareintegration, Continuous Integration, Continuous Deployment, Release-Validierung."),
            ("Embedded Systems & Automotive-Technologien", "AUTOSAR, CAN/CAN FD, LIN, Automotive Ethernet, SPI, I²C, DoIP, UDS-Diagnose (ISO 14229), OBDonUDS, XCP, XETK, HIL, MIL, Netzwerkmanagement, ADAS, SOTIF, Kombiinstrumente."),
            ("Funktionale Sicherheit, Cybersecurity & Governance", "ISO 26262, ASIL-orientierte Verifikation, ISO 21448 (SOTIF), ISO/SAE 21434, FMEA, Fault Injection, Robustheits- und Fuzz-Tests, Safe-State-Validierung, Secure Boot, Root of Trust / Chain of Trust, PKI/X.509, digitale Signaturen, HSM, Anti-Rollback, Secure Flashing, OTA-Sicherheit."),
            ("Tools, Standards & Methoden", "Jira, Confluence, Eclipse, PyCharm, Automotive SPICE, ISO/IEC 29119, V-Modell, anforderungsbasiertes Testen, risikobasiertes Testen, Fehlermanagement."),
        ],
        "experience": "BERUFSERFAHRUNG",
        "jobs": [
            ("Valeo eAutomotive GmbH, Erlangen", "Software Test Engineer", "Mai 2019 – Dez. 2026",
             "Leitung eines achtköpfigen Testteams für VW-Invertersoftware (AUTOSAR und Nicht-AUTOSAR); verantwortlich für Testplanung, Aufwand und Kosten, Nachverfolgung, Risiken und Fortschrittsberichte. Definition automatisierter und manueller Teststrategien; Fachexperte für Kommunikationstests (CAN, CAN FD, XCP, XETK, OSEK-TP, SPI); Entwicklung eines Testfallgenerators und Steuerung von Netzwerkmanagement-, Diagnose- und Funktionstests."),
            ("Elektrobit Automotive GmbH, Erlangen", "Externer Berater (Testmanager)", "Sept. 2018 – Apr. 2019",
             "Koordination eines siebenköpfigen Teams zur Validierung von Cloud-, Webinterface- und Gateway-Software; Planung und Durchführung der System- und Softwareverifikation, Auswertung von Ergebnissen und Pflege der Nachweise für die Kundenabnahme."),
            ("Continental AG, Nürnberg", "Externer Berater", "Dez. 2017 – Aug. 2018",
             "Leitung verteilter Tests und des HIL-Teststand-Lebenszyklus; Integration von Steuergeräten und Konfiguration hydraulischer/PQI-Testaufbauten; Funktions-, Dauer-, Druck-, Durchfluss-, Leckage- und Klimakammertests."),
            ("Cognizant Technology Solutions, Chennai", "Project Associate", "März 2013 – Apr. 2017",
             "Validierung von Fahrzeugfunktionen auf einem dSPACE-Simulator mit 42 Steuergeräten; Entwicklung und Automatisierung von Testfällen, UDS-Diagnose- und Netzwerkmanagementtests; MATLAB/Simulink-MIL-Verifikation und ControlDesk-Konfiguration."),
            ("Magneti Marelli UM", "Software Test Engineer", "Okt. 2012 – März 2013",
             "Test von Kombiinstrumentfunktionen mit OCR/OCV, Vector-Testsystemen sowie CAPL-/CAN-Simulationen."),
            ("Lear Corporation, Mumbai", "Externer Berater", "Sept. 2010 – Okt. 2012",
             "Validierung von Sitzsteuergeräten für Jaguar Land Rover durch anforderungsbasierte Funktions-, Diagnose- und Netzwerktests; Erstellung von Testfällen, Berichten und CAPL-Simulationen."),
        ],
        "education": "AUSBILDUNG, ZERTIFIZIERUNG & SPRACHEN",
        "education_line": "B.Tech., Elektronik & Kommunikation – Jawaharlal Nehru Technological University, 2008",
        "cert_line": "ISTQB Certified Tester – Foundation Level",
        "languages_line": "Sprachen: Englisch (C1), Deutsch (B1)",
        "declaration": "ERKLÄRUNG",
        "declaration_line": "Hiermit erkläre ich, dass alle vorstehenden Angaben nach bestem Wissen und Gewissen wahrheitsgemäß sind.",
        "signature": "Name und Unterschrift: Tajammul Shah",
    },
    "ar": {
        "name": "تجمل شاه",
        "headline": "مدير اختبارات | التحقق من الأنظمة | اختبار البرمجيات والتحقق",
        "location": "نورمبرغ، بافاريا، ألمانيا",
        "permit": "تصريح إقامة دائمة (Niederlassungserlaubnis)",
        "driving": "رخصة قيادة: الفئة B",
        "profile": "الملف المهني",
        "summary": (
            "مدير اختبار وتحقيق برمجيات معتمد من ISTQB، بخبرة تزيد على 15 عاماً في برمجيات وحدات التحكم "
            "الإلكترونية المدمجة (ECU)، والتحقق من الأنظمة، وقيادة فرق عمل دولية موزعة. خبرة عبر نموذج V "
            "ودورة حياة المنتج: استراتيجية الاختبار وتخطيطه، وتقدير الجهد والتكلفة، وإدارة المخاطر، وتنسيق "
            "أصحاب المصلحة، وأدلة التحقق، وجاهزية الإصدار. خبرة قوية في السلامة الوظيفية (ISO 26262)، "
            "وSOTIF (ISO 21448)، والأمن السيبراني للسيارات (ISO/SAE 21434؛ UN R155/R156)، والإقلاع الآمن، "
            "وتحديثات البرامج، واتصالات المركبات."
        ),
        "competencies": "الكفاءات الأساسية",
        "groups": [
            ("إدارة الاختبارات والقيادة", "استراتيجية الاختبار، تخطيط الاختبارات، قيادة فرق الاختبار، تقدير الموارد والتكلفة، الاختبار القائم على المخاطر، تتبع المتطلبات، إدارة دورة حياة العيوب، تقارير الاختبار، مؤشرات الجودة، تنسيق الموردين والعملاء."),
            ("أتمتة الاختبارات والبرمجة", "Python، JavaScript، Embedded C، CAPL، pytest، Playwright، Selenium، Vector CANoe، dSPACE AutomationDesk، MATLAB/Simulink، الذكاء الاصطناعي التوليدي (GenAI)، نماذج اللغة الكبيرة (LLMs)، دمج LLM، LangChain، التوليد المعزز بالاسترجاع (RAG)، تطوير حالات الاختبار آلياً، الاختبار الوظيفي."),
            ("تطوير واجهات API وتكامل الأنظمة", "REST APIs، تطوير واجهات API وتكاملها، Flask، FastAPI، Swagger/OpenAPI، Postman، خدمات الويب، Webhooks، JSON، XML، تبادل البيانات، واجهات السحابة والويب، خدمات الخلفية، برمجيات البوابات، واجهات الأنظمة، اتساق البيانات، تكامل البرمجيات والأجهزة."),
            ("CI/CD وعمليات التطوير", "Jenkins، Git، GitLab، مسارات CI/CD، تنفيذ الاختبارات آلياً، أتمتة البناء، تكامل البرمجيات، التكامل المستمر، النشر المستمر، التحقق من الإصدارات."),
            ("الأنظمة المدمجة وتقنيات السيارات", "AUTOSAR، CAN/CAN FD، LIN، Automotive Ethernet، SPI، I²C، DoIP، تشخيص UDS (ISO 14229)، OBDonUDS، XCP، XETK، HIL، MIL، إدارة الشبكات، ADAS، SOTIF، لوحات العدادات."),
            ("السلامة الوظيفية والأمن السيبراني والحوكمة", "ISO 26262، التحقق الموجّه وفق ASIL، ISO 21448 (SOTIF)، ISO/SAE 21434، FMEA، حقن الأعطال، اختبارات المتانة وFuzz، التحقق من الحالة الآمنة، Secure Boot، جذر الثقة / سلسلة الثقة، PKI/X.509، التوقيعات الرقمية، HSM، منع الرجوع إلى إصدار سابق، التفليش الآمن، أمن OTA."),
            ("الأدوات والمعايير والمنهجيات", "Jira، Confluence، Eclipse، PyCharm، Automotive SPICE، ISO/IEC 29119، نموذج V، الاختبار القائم على المتطلبات، الاختبار القائم على المخاطر، إدارة العيوب."),
        ],
        "experience": "الخبرة المهنية",
        "jobs": [
            ("Valeo eAutomotive GmbH، إرلانغن", "مهندس اختبار برمجيات", "مايو 2019 – ديسمبر 2026",
             "قيادة فريق اختبار من 8 أشخاص لبرمجيات عاكسات VW (بمكونات AUTOSAR وغير AUTOSAR)، مع مسؤولية تخطيط الاختبارات والجهد والتكلفة والمتابعة والمخاطر وتقارير التقدم. وضع استراتيجيات الاختبارات الآلية واليدوية؛ وخبير في اختبار الاتصالات (CAN وCAN FD وXCP وXETK وOSEK-TP وSPI)؛ وتطوير مولّد لحالات الاختبار والإشراف على اختبارات إدارة الشبكات والتشخيص والوظائف."),
            ("Elektrobit Automotive GmbH، إرلانغن", "استشاري خارجي (مدير اختبارات)", "سبتمبر 2018 – أبريل 2019",
             "تنسيق فريق من 7 أشخاص للتحقق من برمجيات السحابة وواجهات الويب والبوابات؛ تخطيط وتنفيذ التحقق النظامي والبرمجي، وتقييم النتائج وحفظ أدلة قبول العميل."),
            ("Continental AG، نورمبرغ", "استشاري خارجي", "ديسمبر 2017 – أغسطس 2018",
             "قيادة الاختبارات الموزعة ودورة حياة منصة HIL؛ دمج وحدات ECU وإعداد اختبارات هيدروليكية/PQI؛ وتنفيذ اختبارات وظيفية وعمرية وضغط وتدفق وتسرب واختبارات غرفة المناخ."),
            ("Cognizant Technology Solutions، تشيناي", "زميل مشروع", "مارس 2013 – أبريل 2017",
             "التحقق من وظائف المركبات باستخدام محاكي dSPACE يضم 42 وحدة ECU؛ تطوير حالات الاختبار وأتمتتها، واختبارات تشخيص UDS وإدارة الشبكات؛ والتحقق MIL باستخدام MATLAB/Simulink وإعداد ControlDesk."),
            ("Magneti Marelli UM", "مهندس اختبار برمجيات", "أكتوبر 2012 – مارس 2013",
             "اختبار وظائف لوحة العدادات باستخدام OCR/OCV وأنظمة اختبار Vector ومحاكاة CAPL/CAN."),
            ("Lear Corporation، مومباي", "استشاري خارجي", "سبتمبر 2010 – أكتوبر 2012",
             "التحقق من وحدات التحكم بمقاعد Jaguar Land Rover من خلال اختبارات وظيفية وتشخيصية وشبكية قائمة على المتطلبات؛ وإعداد حالات الاختبار والتقارير ومحاكاة CAPL."),
        ],
        "education": "التعليم والشهادات واللغات",
        "education_line": "بكالوريوس تكنولوجيا في الإلكترونيات والاتصالات – جامعة جواهرلال نهرو التكنولوجية، 2008",
        "cert_line": "شهادة ISTQB Certified Tester – Foundation Level",
        "languages_line": "اللغات: الإنجليزية (C1)، الألمانية (B1)",
        "declaration": "إقرار",
        "declaration_line": "أقر بأن جميع المعلومات الواردة أعلاه صحيحة حسب علمي واعتقادي.",
        "signature": "الاسم والتوقيع: تجمل شاه",
    },
}


def register_fonts(language: str) -> tuple[str, str]:
    if language == "ar":
        if not FONT_PATH.is_file() or not FONT_BOLD_PATH.is_file():
            raise FileNotFoundError("Tahoma regular and bold fonts are required to embed Arabic glyphs.")
        pdfmetrics.registerFont(TTFont("CVBody", str(FONT_PATH)))
        pdfmetrics.registerFont(TTFont("CVBold", str(FONT_BOLD_PATH)))
        return "CVBody", "CVBold"
    pdfmetrics.registerFont(TTFont("CVBody", str(FONT_PATH)))
    pdfmetrics.registerFont(TTFont("CVBold", str(FONT_BOLD_PATH)))
    return "CVBody", "CVBold"


def display(text: str, language: str) -> str:
    return get_display(arabic_reshaper.reshape(text)) if language == "ar" else text


def make_styles(language: str) -> dict[str, ParagraphStyle]:
    body, bold = register_fonts(language)
    align = TA_RIGHT if language == "ar" else TA_LEFT
    base = getSampleStyleSheet()["Normal"]
    return {
        "name": ParagraphStyle("CVName", parent=base, fontName=bold, fontSize=17, leading=19,
                               textColor=INK, alignment=TA_RIGHT if language == "ar" else TA_LEFT, spaceAfter=2),
        "headline": ParagraphStyle("CVHeadline", parent=base, fontName=bold, fontSize=7.7, leading=9,
                                   textColor=GREEN, alignment=align, spaceAfter=3),
        "contact": ParagraphStyle("CVContact", parent=base, fontName=body, fontSize=6.6, leading=8,
                                  textColor=MUTED, alignment=align),
        "section": ParagraphStyle("CVSection", parent=base, fontName=bold, fontSize=8.1, leading=9.3,
                                  textColor=RUST, alignment=align, spaceBefore=5, spaceAfter=2,
                                  borderColor=RULE, borderWidth=0, borderPadding=0),
        "body": ParagraphStyle("CVBodyText", parent=base, fontName=body, fontSize=6.45, leading=7.55,
                               textColor=INK, alignment=align, spaceAfter=1.2),
        "competency": ParagraphStyle("CVCompetency", parent=base, fontName=body, fontSize=6.25, leading=7.25,
                                     textColor=INK, alignment=align, spaceAfter=1.6),
        "job": ParagraphStyle("CVJob", parent=base, fontName=bold, fontSize=6.55, leading=7.55,
                              textColor=INK, alignment=align, spaceBefore=2, spaceAfter=0.5),
        "signature": ParagraphStyle("CVSignature", parent=base, fontName=body, fontSize=6.2, leading=7.2,
                                    textColor=MUTED, alignment=align, spaceBefore=1),
    }


def para(text: str, style: ParagraphStyle, language: str, markup: bool = False) -> Paragraph:
    content = text if markup else escape(display(text, language))
    return Paragraph(content, style)


def build(language: str, target: Path) -> None:
    data = TEXT[language]
    styles = make_styles(language)
    doc = SimpleDocTemplate(
        str(target), pagesize=A4, rightMargin=27, leftMargin=27,
        topMargin=22, bottomMargin=20, title=f"{data['name']} — 1-page CV",
        author=data["name"], subject=f"Professional résumé ({language.upper()})",
    )
    story = [
        para(data["name"], styles["name"], language),
        para(data["headline"], styles["headline"], language),
        para(
            f"{data['location']}  |  +49 151 29611061  |  shah.tajammul.shah@gmail.com  |  "
            f"linkedin.com/in/tajammul-shah  |  {data['permit']}  |  {data['driving']}",
            styles["contact"], language,
        ),
        Spacer(1, 2),
        para(data["profile"], styles["section"], language),
        para(data["summary"], styles["body"], language),
        para(data["competencies"], styles["section"], language),
    ]
    for title, detail in data["groups"]:
        story.append(para(f"<b>{escape(display(title, language))}:</b> {escape(display(detail, language))}",
                          styles["competency"], language, markup=True))
    story.append(para(data["experience"], styles["section"], language))
    for company, role, period, detail in data["jobs"]:
        story.append(KeepTogether([
            para(f"<b>{escape(display(company, language))} | {escape(display(role, language))}</b>  |  "
                 f"{escape(display(period, language))}", styles["job"], language, markup=True),
            para(detail, styles["body"], language),
        ]))
    story.extend([
        para(data["education"], styles["section"], language),
        para(data["education_line"], styles["body"], language),
        para(f"{data['cert_line']}  |  {data['languages_line']}", styles["body"], language),
        para(data["declaration"], styles["section"], language),
        para(data["declaration_line"], styles["body"], language),
        para(data["signature"], styles["signature"], language),
    ])

    def decorate(canvas, _document):
        canvas.saveState()
        canvas.setStrokeColor(GREEN)
        canvas.setLineWidth(1.4)
        canvas.line(27, A4[1] - 16, A4[0] - 27, A4[1] - 16)
        canvas.restoreState()

    doc.build(story, onFirstPage=decorate)


def build_full_ar(target: Path) -> None:
    source = ROOT / "resume-data" / "json" / "ar.json"
    data = json.loads(source.read_text(encoding="utf-8"))
    styles = make_styles("ar")
    doc = SimpleDocTemplate(
        str(target), pagesize=A4, rightMargin=27, leftMargin=27,
        topMargin=22, bottomMargin=20, title="تجمل شاه — السيرة الذاتية الكاملة",
        author="تجمل شاه", subject="السيرة المهنية الكاملة",
    )
    story = [
        para(data["name"], styles["name"], "ar"),
        para(data["headline"], styles["headline"], "ar"),
        para(
            f"{data['location']}  |  {data['contact']['phone']}  |  {data['contact']['email']}  |  "
            f"{data['contact']['linkedin']}  |  {data['contact']['residence']}  |  {data['contact']['driving']}",
            styles["contact"], "ar",
        ),
        para(TEXT["ar"]["profile"], styles["section"], "ar"),
        para(data["summary"], styles["body"], "ar"),
        para(TEXT["ar"]["competencies"], styles["section"], "ar"),
    ]
    for group in data["competencies"]:
        title = display(group["title"], "ar")
        detail = display("، ".join(group["items"]), "ar")
        story.append(para(f"<b>{escape(title)}:</b> {escape(detail)}",
                          styles["competency"], "ar", markup=True))

    story.append(para(TEXT["ar"]["experience"], styles["section"], "ar"))
    for item in data["experience"]:
        story.append(KeepTogether([
            para(
                f"<b>{escape(display(item['company'], 'ar'))} | {escape(display(item['role'], 'ar'))}</b>  |  "
                f"{escape(display(item['period'], 'ar'))}",
                styles["job"], "ar", markup=True,
            ),
            para(item["location"], styles["body"], "ar"),
            para(item["summary"], styles["body"], "ar"),
        ]))

    story.append(para(data["ui"]["education"], styles["section"], "ar"))
    for item in data["education"]:
        story.append(para(
            f"{item['qualification']} – {item['institution']}, {item['year']}",
            styles["body"], "ar",
        ))
    story.append(para(data["ui"]["certifications"], styles["section"], "ar"))
    for item in data["certifications"]:
        story.append(para(item, styles["body"], "ar"))
    story.append(para(data["ui"]["languages"], styles["section"], "ar"))
    for item in data["languages"]:
        story.append(para(f"{item['name']} ({item['level']})", styles["body"], "ar"))

    story.append(para(data["ui"]["projects"], styles["section"], "ar"))
    for project in data["projects"]:
        story.append(KeepTogether([
            para(
                f"<b>{escape(display(project['title'], 'ar'))}</b>  |  "
                f"{escape(display(project['period'], 'ar'))}",
                styles["job"], "ar", markup=True,
            ),
            para(
                f"{project['company']} | {project['client']} | {project['role']}",
                styles["body"], "ar",
            ),
            para(project["overview"], styles["body"], "ar"),
        ]))

    story.extend([
        para(TEXT["ar"]["declaration"], styles["section"], "ar"),
        para(TEXT["ar"]["declaration_line"], styles["body"], "ar"),
        para(TEXT["ar"]["signature"], styles["signature"], "ar"),
    ])

    def decorate(canvas, _document):
        canvas.saveState()
        canvas.setStrokeColor(GREEN)
        canvas.setLineWidth(1.4)
        canvas.line(27, A4[1] - 16, A4[0] - 27, A4[1] - 16)
        canvas.restoreState()

    doc.build(story, onFirstPage=decorate)


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate verified localized one-page résumé PDFs.")
    parser.add_argument("--source", type=Path, default=SOURCE_ATTACHMENT,
                        help="The original supplied English one-page PDF.")
    args = parser.parse_args()
    if not args.source.is_file():
        raise FileNotFoundError(f"English one-page source PDF not found: {args.source}")
    if len(__import__("pypdf").PdfReader(str(args.source)).pages) != 1:
        raise ValueError("The supplied English resume source must be exactly one page.")

    PDF_DIR.mkdir(parents=True, exist_ok=True)
    english_one = PDF_DIR / "Tajammul_Shah_1P_Resume_EN.pdf"
    shutil.copy2(args.source, english_one)

    if not FULL_EN_SOURCE.is_file():
        raise FileNotFoundError(f"Verified English full résumé not found: {FULL_EN_SOURCE}")
    if not FULL_DE_SOURCE.is_file():
        raise FileNotFoundError(f"Verified German full résumé not found: {FULL_DE_SOURCE}")
    shutil.copy2(FULL_EN_SOURCE, PDF_DIR / "Tajammul_Shah_Full_Resume_EN.pdf")
    shutil.copy2(FULL_DE_SOURCE, PDF_DIR / "Tajammul_Shah_Full_Resume_DE.pdf")

    build("de", PDF_DIR / "Tajammul_Shah_1P_Resume_DE.pdf")
    build("ar", PDF_DIR / "Tajammul_Shah_1P_Resume_AR.pdf")
    build_full_ar(PDF_DIR / "Tajammul_Shah_Full_Resume_AR.pdf")
    for obsolete in (PDF_DIR / "en.pdf", PDF_DIR / "de.pdf"):
        if obsolete.is_file():
            obsolete.unlink()
    print("Preserved/copyed all verified English/German full and one-page PDFs and generated localized Arabic PDFs.")


if __name__ == "__main__":
    main()
