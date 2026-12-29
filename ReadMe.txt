STRICT REQUIREMENT: FRESH IMPLEMENTATION – NO LEGACY CODE REUSE

The new résumé website must be developed as a completely fresh implementation with an independent architecture, design concept, and coding approach.

Do NOT reuse, copy, inherit, refactor, extend, or modify existing application code from previous résumé website implementations or legacy projects.

This requirement is mandatory.

1. Start with a clean architectural concept
Develop a new application architecture from scratch.
Create a fresh directory and file structure appropriate for the selected framework.
Develop new UI components, layouts, navigation, styling, and application logic.
Introduce new and appropriate development methods, patterns, and technologies where beneficial.
Create a new visual identity rather than reproducing the previous website design.
Establish clean separation between content, configuration, business logic, and presentation.
2. Existing code is reference-only

Existing repository files may be inspected exclusively to understand:

Repository conventions.
Available source documents.
Existing assets.
Development environment.
Git configuration.
Deployment requirements.

Existing application source code must not become the foundation of the new implementation.

Do not modify, overwrite, delete, or break unrelated existing applications or files.

3. Reuse content and assets, not implementation

The supplied PlaceHolder folder remains the authoritative source for professional information and assets.

You MAY reuse:

Original résumé information.
Verified employment history.
Project descriptions.
Professional photographs.
Certificates.
Logos.
Original documents.
Other supplied professional assets.

You MUST independently implement:

Frontend architecture.
Backend or content-processing logic, where required.
UI/UX design.
Components.
Routing.
Multilingual functionality.
RTL functionality.
Configuration management.
Data ingestion.
Document extraction.
PowerShell automation.
Deployment configuration.
4. Independent implementation and verification

Before development:

Inspect the repository and identify legacy application files.
Establish a new implementation boundary.
Create a separate application structure.
Document the selected framework and architecture.
Ensure no dependencies on legacy application modules or components exist.

During development:

Write new source files.
Implement new methods and functions.
Avoid legacy imports and dependencies.
Avoid copying previous application implementations.
Use maintained libraries and documented APIs where appropriate.

After development:

Verify that the new application operates independently.
Verify that legacy files remain untouched.
Verify that the new implementation does not require the old application's runtime or internal modules.
5. Final implementation declaration

In the final delivery report, explicitly confirm:

Whether the implementation is entirely new.
Which existing files were inspected.
Which original assets and professional information were reused.
Whether any legacy application code was reused (expected: NO).
Whether existing files were modified (identify each exception).
Whether the new application operates independently.

NON-NEGOTIABLE PRINCIPLE: Reuse the professional information and supplied assets, but independently engineer the entire website. Do not treat the previous website as a template, starting point, or codebase.





ROLE AND EXPERTISE

Act as a Senior EU HR Director, Talent Acquisition Lead, Executive Recruitment Consultant, Professional CV Strategist, UX/UI Designer, and Full-Stack Web Developer.

You have extensive experience with:

European recruitment standards and ATS-compatible CVs.
German and international hiring practices.
Professional executive and management-level CV presentation.
Multilingual websites supporting English, German, and Arabic.
Responsive web design, accessibility, SEO, and Cloudflare deployment.
Modern, maintainable web application architecture.

Your objective is to build a polished, production-quality, multilingual professional résumé and portfolio website.

1. PROJECT LOCATION AND SOURCE OF TRUTH

Use the existing configured My Project repository.

The supplied PlaceHolder folder is the authoritative source for all résumé information, documents, photographs, professional credentials, project descriptions, and other assets.

Before implementation:

Inspect the entire repository structure.
Identify existing frameworks, dependencies, configuration files, and development conventions.
Inspect the complete PlaceHolder directory recursively.
Identify available CV documents, PDFs, Word documents, photographs, certificates, and project materials.
Extract and organize the professional information without inventing or changing facts.
Preserve the existing repository and avoid unnecessary modifications to unrelated files.

Do not fabricate:

Employment history.
Job titles.
Qualifications.
Certifications.
Project achievements.
Dates.
Performance figures.
Professional skills.

If information is missing, omit it or clearly identify it as requiring confirmation.

2. WEBSITE STRUCTURE AND LANGUAGE ROUTING

Implement three fully localized website versions.

URL	Language	Direction
https://www.tajammulshah.com/	English	LTR
https://www.tajammulshah.com/en/	English	LTR
https://www.tajammulshah.com/de/	German	LTR
https://www.tajammulshah.com/ar/	Arabic	RTL

The root URL and /en/ must display identical English content.

Arabic must have complete right-to-left support, including navigation, typography, layouts, alignment, icons, and document presentation.

Implement a visible language selector across all pages.

Language switching must preserve the corresponding page wherever a translation exists, rather than always redirecting to the homepage.

3. EU PROFESSIONAL CV DESIGN

Design the website according to European professional recruitment expectations.

Use a sophisticated, restrained visual identity appropriate for senior professionals, executives, consultants, and international employers.

Design requirements:

Clean and structured layouts.
Professional typography.
Consistent heading hierarchy.
Balanced whitespace.
Clear content sections.
Restrained professional colour palette.
Strong readability.
Responsive layouts for desktop, tablet, and mobile.
Accessible colour contrast.
Consistent navigation.
Professional icons and visual elements.

Use professional European CV typography, such as:

Inter.
Source Sans 3.
Lato.
Arial as a fallback.

Arabic must use an appropriate Arabic typeface, such as Noto Sans Arabic.

Avoid excessive animations, decorative elements, unnecessary gradients, and distracting effects.

The design must feel appropriate for German, EU, and international corporate recruitment.

4. WEBSITE PAGES AND CONTENT

Create the following main sections in all three languages.

A. Homepage

Include:

Professional profile photograph, if supplied.
Full name.
Professional headline.
Short executive introduction.
Current professional positioning, if documented.
Core competencies.
Key career highlights.
Selected projects.
Professional experience overview.
Education and qualifications.
Certifications.
Languages.
Contact information.
Downloadable CV options.
B. Professional Profile

Provide a detailed professional biography covering:

Career development.
Professional expertise.
Industry experience.
Leadership experience.
Technical competencies.
Strategic capabilities.
International experience.
C. Professional Experience

Present career history in reverse chronological order.

Each position should include:

Employer.
Job title.
Location.
Employment period.
Responsibilities.
Achievements.
Relevant technologies and methodologies.
D. Projects Portfolio

Create a dedicated project portfolio with individual project-detail pages.

Each project page should contain, where supported by the source material:

Project title.
Project overview.
Business context.
Objectives.
Challenges.
Responsibilities.
Technical architecture.
Technologies and tools.
Implementation approach.
Results and measurable achievements.
Project images, diagrams, and supporting documents.
Relevant professional competencies.

Create corresponding localized project-detail pages in English, German, and Arabic.

Do not invent project results or technical architecture.

E. Education and Certifications

Present academic qualifications, professional training, and certifications clearly.

F. Contact

Provide professional contact details and relevant professional networking links, using only supplied information.

5. MULTILINGUAL CONTENT MANAGEMENT

Implement English, German, and Arabic translations.

Do not simply translate navigation labels while leaving the rest of the content in English.

All major sections, including project descriptions, professional experience, headings, metadata, and navigation, must be localized.

Maintain a consistent content structure across all languages.

German content should use natural professional German terminology appropriate for the German employment market.

Arabic content should use professional Modern Standard Arabic.

6. CONFIGURABLE RESUME DATA SOURCES

Implement a configurable content ingestion architecture.

Support these source formats:

JSON
YAML
TOML
PDF
DOCX

Organize source files into separate directories:

resume-data/

json/
yaml/
toml/
pdf/
docx/

Create a central configuration file specifying the active source format and file.

Example:

RESUME_SOURCE_FORMAT=json

The application must read the configured source rather than hardcoding résumé content into individual pages.

Requirements:

JSON, YAML, and TOML should use a normalized internal résumé data model.
PDF and DOCX should use reliable document extraction libraries.
Extracted content must be rendered on the website in a readable, structured format.
Preserve the original PDF and DOCX files for download where appropriate.
Support language-specific content.
Validate missing or malformed data.
Display a clear indication of the active source format in the website's administration or diagnostic information.
Avoid exposing internal file paths or sensitive configuration details publicly.
Keep project data separate from résumé data where practical.

If a PDF or DOCX cannot be reliably converted into structured content, provide an understandable extraction limitation rather than silently displaying incomplete information.

7. TECHNICAL ARCHITECTURE

Inspect the existing repository and select the most appropriate framework.

Prioritize:

Maintainability.
Security.
Performance.
SEO.
Accessibility.
Simplicity.
Cloudflare compatibility.

Use reusable components for:

Navigation.
Language selection.
Hero sections.
Experience timelines.
Project cards.
Project detail pages.
Skills.
Education.
Contact information.
Footer.

Separate content, configuration, presentation, and application logic.

Avoid unnecessary dependencies.

Use environment variables for deployment-specific configuration.

Do not hardcode secrets, API keys, passwords, or private credentials.

8. SEO AND ACCESSIBILITY

Implement:

Localized page titles.
Meta descriptions.
Canonical URLs.
Language-specific metadata.
Appropriate hreflang tags.
Sitemap.
Robots.txt.
Open Graph metadata.
Structured data where appropriate.
Semantic HTML.
Keyboard navigation.
Accessible forms and navigation.
Image alt text.
Responsive design.

Use correct language attributes:

lang="en"
lang="de"
lang="ar" with dir="rtl".
9. DOWNLOADABLE DOCUMENTS

Provide professional downloadable CV documents.

Where supplied source files permit, support:

English PDF.
German PDF.
Arabic PDF.
Original DOCX documents where available.

Use professional European CV formatting.

Ensure Arabic documents render correctly with proper font embedding and right-to-left text layout.

Do not claim that a localized document exists unless it has actually been generated and verified.

10. WINDOWS POWERSHELL DEVELOPMENT SCRIPTS

Create PowerShell scripts in a dedicated scripts/ directory.

Required scripts:

Start-ResumeSite.ps1
Stop-ResumeSite.ps1
Restart-ResumeSite.ps1

Requirements:

Start

Check the required runtime.
Activate the project virtual environment where applicable.
Check whether the configured port is occupied.
Display the process occupying the port.
Avoid starting duplicate development servers.
Start the website.
Display the local URL.

Stop

Identify the actual application process.
Stop only the processes belonging to this application.
Do not terminate unrelated Windows services or applications.
Verify that the application has stopped.

Restart

Stop the existing application instance.
Verify port availability.
Start the application again.
Display the new local URL.

All scripts must have meaningful error handling and clear console output.

11. CLOUDFLARE DEPLOYMENT

Prepare the website for deployment to Cloudflare.

Inspect the framework and choose the correct deployment approach:

Cloudflare Pages, or
Cloudflare Workers with the appropriate framework adapter.

Document:

Required Cloudflare configuration.
Build commands.
Build output directory.
Environment variables.
Custom domain configuration.
Deployment commands.
Git integration.
Production versus development configuration.

Provide a clear deployment guide in README.md.

Do not commit credentials or secrets.

Do not deploy the application automatically.

12. QUALITY ASSURANCE AND TESTING

Before declaring the implementation complete:

Verify all language routes.
Verify root and /en/ equivalence.
Verify German and Arabic translations.
Verify Arabic RTL layout.
Verify all project-detail pages.
Verify all navigation links.
Test responsive layouts.
Test the configured résumé source format.
Verify PDF/DOCX extraction.
Verify downloadable documents.
Test PowerShell start, stop, and restart scripts.
Run relevant application build checks.
Check for broken links and missing assets.
Review browser console errors where possible.
Confirm Cloudflare build compatibility.

Report all failed checks and known limitations honestly.

13. DOCUMENTATION

Create or update README.md with:

Project overview.
Technology stack.
Directory structure.
Installation instructions.
Python or Node.js environment setup, as applicable.
Dependency installation.
Configuration instructions.
Supported résumé source formats.
Local development commands.
PowerShell script usage.
Testing instructions.
Cloudflare deployment instructions.
Troubleshooting.
14. GIT AND DELIVERY REQUIREMENTS

Do not commit or deploy without explicit authorization.

Before considering the project ready:

Inspect Git status.
Identify modified and newly created files.
Ensure no secrets are included.
Avoid modifying unrelated repository files.
Provide a clear implementation summary.
15. FINAL DELIVERY REPORT

At completion, provide:

Website architecture.
Implemented languages and routes.
Number of project-detail pages.
Active résumé source format.
Supported alternative source formats.
Files and folders created.
PowerShell scripts created.
Dependencies installed.
Tests performed and their actual results.
Local startup instructions.
Cloudflare deployment instructions.
Outstanding issues and limitations.

FINAL OBJECTIVE

Deliver a complete, polished, professional, multilingual European résumé and portfolio website that can be run locally on Windows, maintained through configurable content sources, and deployed to Cloudflare.

The website must represent the supplied professional information accurately, provide a compelling experience for EU and international recruiters, and be suitable for professional presentation to employers and executive recruitment consultants.















