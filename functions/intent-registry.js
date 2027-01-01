const GROUPS = {
  employment: [
    "first-employment", "latest-employment", "employer-list", "employment-duration",
    "current-employer", "previous-employer", "employment-history", "employment-start-date",
    "employment-end-date", "role-history", "career-progression", "employment-gap",
    "concurrent-employment", "industry-experience", "company-tenure", "job-change-frequency",
    "professional-experience", "relevant-experience", "management-tenure", "international-experience",
    "employment-range", "employer-at-year", "employment-overlap", "employment-gaps",
    "employer-search", "job-titles"
  ],
  "technical-skills": [
    "ai-experience", "machine-learning-experience", "deep-learning-experience",
    "generative-ai-experience", "llm-experience", "nlp-experience", "python-experience",
    "fastapi-experience", "django-experience", "flask-experience", "java-experience",
    "javascript-experience", "typescript-experience", "react-experience", "nodejs-experience",
    "sql-experience", "nosql-experience", "postgresql-experience", "mongodb-experience",
    "cloud-experience", "aws-experience", "azure-experience", "gcp-experience",
    "docker-experience", "kubernetes-experience", "devops-experience", "cicd-experience",
    "microservices-experience", "system-design-experience", "api-development-experience",
    "software-architecture-experience", "cybersecurity-experience", "data-engineering-experience",
    "data-science-experience", "computer-vision-experience", "robotics-experience",
    "embedded-systems-experience", "iot-experience", "testing-automation-experience",
    "technology-proficiency", "technology-experience-duration", "technology-most-recent-use",
    "technology-project-experience", "professional-technology-experience",
    "technology-ownership", "technology-evidence-type", "technical-skill-experience"
  ],
  "leadership-behavioral": [
    "leadership-qualities", "leadership-experience", "team-management-experience",
    "technical-leadership", "project-leadership", "people-management", "team-building",
    "mentoring-experience", "coaching-experience", "decision-making-ability",
    "problem-solving-ability", "strategic-thinking", "communication-skills",
    "stakeholder-management", "conflict-resolution", "collaboration-skills", "adaptability",
    "critical-thinking", "ownership-mindset", "accountability", "proactive-initiatives",
    "initiative-taking", "innovation-experience", "entrepreneurial-mindset", "change-management",
    "crisis-management", "cross-functional-leadership", "remote-team-management",
    "executive-leadership", "mentoring-junior-employees", "initiative-experience"
  ],
  education: [
    "education-history", "highest-education", "academic-degree", "university-information",
    "field-of-study", "graduation-year", "professional-certifications",
    "technical-certifications", "cloud-certifications", "security-certifications",
    "academic-achievements", "professional-training", "specialized-qualifications",
    "language-proficiency", "multilingual-capabilities"
  ],
  "projects-achievements": [
    "project-experience", "major-projects", "technical-projects", "ai-projects",
    "innovation-projects", "project-complexity", "project-ownership",
    "individual-contributions", "team-contributions", "business-impact",
    "cost-optimization", "performance-improvements", "process-automation",
    "product-development", "research-experience", "patents-and-publications",
    "measurable-achievements", "production-deployment-experience", "scalability-experience",
    "technical-challenges", "project-outcomes", "projects-by-technology", "projects-by-industry",
    "projects-by-role", "projects-by-company", "projects-by-year", "project-details",
    "project-search", "count-projects", "count-ai-projects", "count-ml-projects",
    "count-genai-projects", "count-automation-projects", "count-rpa-projects"
  ],
  "industry-applicability": [
    "defense-industry-applicability", "defense-ai-applicability", "defense-software-engineering",
    "defense-cybersecurity-applicability", "defense-autonomous-systems", "defense-data-analytics",
    "aerospace-industry-applicability", "aerospace-ai-applicability",
    "aerospace-software-engineering", "aerospace-automation",
    "aerospace-predictive-maintenance", "aerospace-data-analytics",
    "medical-industry-applicability", "healthcare-ai-applicability", "medical-data-analytics",
    "medical-computer-vision", "healthcare-automation", "medical-software-engineering",
    "medical-predictive-analytics", "devops-industry-applicability",
    "cloud-engineering-applicability", "infrastructure-automation",
    "cloud-security-applicability", "platform-engineering",
    "site-reliability-engineering", "cloud-architecture",
    "cybersecurity-industry-applicability", "security-automation", "security-ai-applicability",
    "threat-detection-applicability", "security-analytics", "application-security",
    "cloud-security", "ai-industry-applicability", "generative-ai-applicability",
    "llm-application-development", "machine-learning-applicability",
    "computer-vision-applicability", "nlp-applicability", "ai-automation-applicability",
    "ai-research-applicability", "ai-product-development"
  ],
  "career-development": ["career-development", "skill-development", "learning-agility"],
  "candidate-comparison": ["candidate-comparison"],
  "recruitment-suitability": [
    "candidate-suitability", "role-suitability", "job-requirement-match",
    "transferable-skills", "skills-gap"
  ],
  "compensation-availability": ["availability", "compensation", "work-authorization", "location-preference"],
  "other-recruiter-questions": [
    "out-of-scope-question", "clarification-needed", "keyword-search", "semantic-search",
    "skill-search", "certification-search", "certification-date", "education-search", "safe-fallback"
  ]
};

const CATEGORY_NAMES = {
  employment: "Employment",
  "technical-skills": "Technical skills",
  "leadership-behavioral": "Leadership and behavioral",
  education: "Education and qualifications",
  "projects-achievements": "Projects and achievements",
  "industry-applicability": "Industry applicability",
  "career-development": "Career development",
  "candidate-comparison": "Candidate comparison",
  "recruitment-suitability": "Recruitment suitability",
  "compensation-availability": "Compensation and availability",
  "other-recruiter-questions": "Other recruiter questions"
};

const PRIORITY_INTENTS = new Set([
  "first-employment", "latest-employment", "employer-list", "employment-duration",
  "current-employer", "previous-employer", "employment-history", "role-history",
  "professional-experience", "python-experience", "fastapi-experience",
  "leadership-qualities", "leadership-experience", "proactive-initiatives",
  "aerospace-industry-applicability", "medical-industry-applicability",
  "defense-industry-applicability", "devops-industry-applicability",
  "cybersecurity-industry-applicability", "ai-industry-applicability"
]);

function titleFor(id) {
  return id.split("-").map((part) =>
    ["ai", "api", "aws", "gcp", "llm", "nlp", "sql", "iot", "cicd"].includes(part)
      ? part.toUpperCase()
      : part[0].toUpperCase() + part.slice(1)
  ).join(" ");
}

function createIntent(id, category, siblingIds) {
  const name = titleFor(id);
  const negative = siblingIds.find((sibling) => sibling !== id) || "out-of-scope-question";
  const positiveExample = `What documented information is available about ${name.toLocaleLowerCase()}?`;
  const negativeExample = `${titleFor(negative)}: what is documented?`;
  return Object.freeze({
    id,
    name,
    category,
    description: `Questions about documented ${name.toLocaleLowerCase()} evidence.`,
    positiveExamples: [positiveExample],
    negativeExamples: [negativeExample],
    trainingExamples: [
      { question: positiveExample, label: id, kind: "positive" },
      { question: negativeExample, label: negative, kind: "contrast" }
    ],
    requiredEntities: category === "industry-applicability" ? ["industry"] : [],
    optionalEntities: ["company", "jobTitle", "technology", "project", "date", "duration"],
    relatedIntents: siblingIds.filter((sibling) => sibling !== id).slice(0, 5),
    exclusionRules: [
      "Do not infer undocumented candidate facts or treat potential applicability as demonstrated experience.",
      `Use a different intent when the question specifically asks about ${titleFor(negative).toLocaleLowerCase()}.`
    ],
    priority: PRIORITY_INTENTS.has(id) ? 100 : 50,
    version: "1.0.0"
  });
}

export const INTENT_REGISTRY_VERSION = "1.0.0";
export const INTENT_REGISTRY = Object.freeze(Object.entries(GROUPS).flatMap(([category, ids]) =>
  ids.map((id) => createIntent(id, category, ids))
));
export const INTENT_CATEGORIES = Object.freeze(CATEGORY_NAMES);
export const INTENT_BY_ID = new Map(INTENT_REGISTRY.map((intent) => [intent.id, intent]));

export function intentCategory(id) {
  return INTENT_BY_ID.get(id)?.category || "other-recruiter-questions";
}

export function intentMetadata(id) {
  return INTENT_BY_ID.get(id) || null;
}
