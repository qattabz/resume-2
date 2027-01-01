import { INTENT_BY_ID, INTENT_REGISTRY, INTENT_REGISTRY_VERSION, intentCategory } from "./intent-registry.js";

// Default message when information is not found
// const UNKNOWN = {
//   en: "I'd be happy to help, but I couldn't find enough documented information about that in Mr.Shah's portfolio. You can explore his profile or contact him for further details.",
//   de: "Ich helfe Ihnen gerne weiter. Zu diesem Thema konnte ich jedoch keine ausreichenden Informationen im dokumentierten Profil finden. Weitere Informationen erhalten Sie über sein Profil oder direkt auf Anfrage.",
//   ar: "يسعدني مساعدتك، ولكن لم أجد معلومات موثقة كافية حول هذا الموضوع في الملف المهني لتجمّل. يمكنك استكشاف ملفه المهني أو التواصل معه للحصول على مزيد من التفاصيل."
// };





  const UNKNOWN = {
    en: "I'd be happy to help you explore this further. However, I couldn't find enough supporting information about this particular topic in Mr. Shah's documented professional profile. You are welcome to ask about another aspect of his experience, projects, or technical skills.",

    de: "Sehr gerne unterstütze ich Sie dabei. Zu diesem speziellen Thema konnte ich jedoch nicht genügend Informationen im dokumentierten beruflichen Profil von Herrn Shah finden. Sie können mich gerne zu seinen weiteren Erfahrungen, Projekten oder technischen Kompetenzen fragen.",

    ar: "يسعدني مساعدتك في استكشاف هذا الموضوع بشكل أكبر. ومع ذلك، لم أجد معلومات موثقة كافية حول هذا الجانب تحديداً في الملف المهني للسيد شاه. يمكنك سؤالي عن خبراته الأخرى أو مشاريعه أو مهاراته التقنية."
};
















const TEXT = {
  en: {
  projects: (count) =>
    `Mr. Shah's résumé documents ${count} project${count === 1 ? "" : "s"}.`,

  ai: (count) =>
    `${count} documented project${count === 1 ? "" : "s"} mention AI, machine learning, or generative AI.`,

  machineLearning: (count) =>
    `${count} documented project${count === 1 ? "" : "s"} mention machine learning.`,

  generativeAi: (count) =>
    `${count} documented project${count === 1 ? "" : "s"} mention generative AI.`,

  automation: (count) =>
    `${count} documented project${count === 1 ? "" : "s"} mention automation.`,

  rpa: (count) =>
    `${count} documented project${count === 1 ? "" : "s"} mention robotic process automation (RPA).`,

  employerYear: (year) => `Documented employment records covering ${year}:`,

  range: (from, to) => `Documented employment records overlapping ${from}–${to}:`,

  latest: (row) =>
    `According to the résumé, Mr. Shah's most recent documented position is ${row.role} at ${row.company} (${row.period}).`,

  employers: (rows) =>
    `Here is an overview of Mr. Shah's documented professional experience:\n${rows.join("\n")}`,

  jobTitles: (rows) =>
    `The professional roles listed in Mr. Shah's résumé are:\n${rows.join("\n")}`,

  technology: (name, projects) => projects.length
    ? `Mr. Shah's résumé links ${name} to these ${projects.length === 1 ? "project" : "projects"}:\n${projects.map(item =>
        `• ${item.title} — ${item.company} (${item.period})`
      ).join("\n")}\nThis project evidence does not by itself establish a duration or professional-use level.`
    : `${name} is listed among Mr. Shah's documented skills, but the résumé does not link it to a specific project or state its duration or professional-use level.`,

  found: (records) =>
    `Here is the relevant information from Mr. Shah's professional profile:\n${records.join("\n")}`,

  durations: (rows) => `Approximate documented employment durations, based on the source date precision:\n${rows.join("\n")}`,

  gaps: (rows) => `Intervals not covered by dated employment records:\n${rows.join("\n")}`,

  noGaps: "No gaps are evident between the dated employment records; missing or partial dates may limit this comparison.",

  overlap: (rows) => `Documented employment periods overlap:\n${rows.join("\n")}`,

  noOverlap: "No overlapping employment periods can be established from the recorded dates.",

  incompleteDates: "Some employment dates are missing or too imprecise to verify this fully.",

  overlapNote: "The résumé records dates at month-level precision; the overlapping month is shown without inferring a day.",

  qualifications: (rows) => `Documented qualifications:\n${rows.join("\n")}`,

  certificationDateUnknown: (rows) => `The supplied records do not document a date for these certifications:\n${rows.join("\n")}`,

  evidenceLabel: "Supporting information"
  },















  // en: {
  //   projects: (count) => `${count} unique documented project${count === 1 ? "" : "s"} are in the résumé.`,
  //   ai: (count) => `${count} project${count === 1 ? "" : "s"} explicitly document AI, machine learning, or generative AI.`,
  //   machineLearning: (count) => `${count} project${count === 1 ? "" : "s"} explicitly document machine learning.`,
  //   generativeAi: (count) => `${count} project${count === 1 ? "" : "s"} explicitly document generative AI.`,
  //   automation: (count) => `${count} unique project${count === 1 ? "" : "s"} explicitly document automation.`,
  //   rpa: (count) => `${count} unique project${count === 1 ? "" : "s"} explicitly document robotic process automation (RPA).`,
  //   employerYear: (year, rows) => `Employment records covering ${year}:`,
  //   range: (from, to, rows) => `Employment records overlapping ${from}–${to}:`,
  //   latest: (row) => `The most recent documented position is ${row.role} at ${row.company} (${row.period}).`,
  //   employers: (rows) => `Documented employers and positions:\n${rows.join("\n")}`,
  //   jobTitles: (rows) => `Documented job titles:\n${rows.join("\n")}`,
  //   durations: (rows) => `Documented employment durations (approximate, using the source date precision):\n${rows.join("\n")}`,
  //   gaps: (rows) => `Uncovered intervals between dated employment records:\n${rows.join("\n")}`,
  //   noGaps: "No gaps are evident between the dated employment records; missing or partial dates may limit this comparison.",
  //   overlap: (rows) => `Documented employment periods overlap:\n${rows.join("\n")}`,
  //   technology: (name, projects) => projects.length
  //     ? `${name} is documented in ${projects.length} project${projects.length === 1 ? "" : "s"}:\n${projects.map((item) => `• ${item.title} — ${item.company} (${item.period})`).join("\n")}`
  //     : `${name} is listed as a documented skill; no project-specific use is recorded.`,
  //   found: (records) => `Relevant documented records:\n${records.join("\n")}`,
  //   noOverlap: "No overlapping employment periods can be established from the recorded dates.",
  //   incompleteDates: "Some employment dates are missing or too imprecise to verify this fully.",
  //   overlapNote: "The résumé records have month-level dates; the overlapping month is shown without inferring a day.",
  //   qualifications: (rows) => `Documented qualifications:\n${rows.join("\n")}`,
  //   certificationDateUnknown: (rows) => `The supplied records do not document a date for these certifications:\n${rows.join("\n")}`,
  //   evidenceLabel: "Evidence"
  // },
  de: {
    projects: (count) => `${count} eindeutige Projekte sind im Lebenslauf dokumentiert.`,
    ai: (count) => `${count} Projekte dokumentieren ausdrücklich KI, maschinelles Lernen oder generative KI.`,
    machineLearning: (count) => `${count} Projekte dokumentieren ausdrücklich maschinelles Lernen.`,
    generativeAi: (count) => `${count} Projekte dokumentieren ausdrücklich generative KI.`,
    automation: (count) => `${count} eindeutige Projekte dokumentieren ausdrücklich Automatisierung.`,
    rpa: (count) => `${count} eindeutige Projekte dokumentieren ausdrücklich robotergestützte Prozessautomatisierung (RPA).`,
    employerYear: (year) => `Berufliche Stationen, die ${year} umfassen:`,
    range: (from, to) => `Berufliche Stationen im Zeitraum ${from}–${to}:`,
    latest: (row) => `Die jüngste dokumentierte Position ist ${row.role} bei ${row.company} (${row.period}).`,
    employers: (rows) => `Dokumentierte Arbeitgeber und Positionen:\n${rows.join("\n")}`,
    jobTitles: (rows) => `Dokumentierte Berufsbezeichnungen:\n${rows.join("\n")}`,
    durations: (rows) => `Dokumentierte Beschäftigungsdauer (ungefähr, entsprechend der Datumsgenauigkeit der Quelle):\n${rows.join("\n")}`,
    gaps: (rows) => `Nicht abgedeckte Zeiträume zwischen datierten Beschäftigungen:\n${rows.join("\n")}`,
    noGaps: "Zwischen den datierten Beschäftigungen sind keine Lücken erkennbar; fehlende oder unvollständige Daten können den Vergleich einschränken.",
    overlap: (rows) => `Dokumentierte Beschäftigungszeiträume überschneiden sich:\n${rows.join("\n")}`,
    technology: (name, projects) => projects.length
      ? `${name} ist im Lebenslauf mit ${projects.length} ${projects.length === 1 ? "Projekt" : "Projekten"} verknüpft:\n${projects.map((item) => `• ${item.title} — ${item.company} (${item.period})`).join("\n")}\nDies belegt für sich genommen weder eine bestimmte Dauer noch ein Niveau der beruflichen Anwendung.`
      : `${name} ist als Kompetenz aufgeführt, aber der Lebenslauf verknüpft die Technologie mit keinem bestimmten Projekt und nennt weder Dauer noch berufliches Anwendungsniveau.`,
    found: (records) => `Relevante dokumentierte Einträge:\n${records.join("\n")}`,
    noOverlap: "Aus den erfassten Zeiträumen lässt sich keine Überschneidung belegen.",
    incompleteDates: "Einige Beschäftigungsdaten fehlen oder sind zu ungenau, um dies vollständig zu verifizieren.",
    overlapNote: "Die Lebenslaufdaten sind monatsgenau; ein überlappender Monat wird ohne Annahmen zum Tag genannt.",
    qualifications: (rows) => `Dokumentierte Qualifikationen:\n${rows.join("\n")}`,
    certificationDateUnknown: (rows) => `Die bereitgestellten Unterlagen nennen kein Datum für diese Zertifizierungen:\n${rows.join("\n")}`,
    evidenceLabel: "Belege"
  },
  ar: {
    projects: (count) => `عدد المشاريع الفريدة الموثقة في السيرة الذاتية: ${count}.`,
    ai: (count) => `عدد المشاريع التي توثق صراحةً الذكاء الاصطناعي أو تعلم الآلة أو الذكاء التوليدي: ${count}.`,
    machineLearning: (count) => `عدد المشاريع التي توثق تعلم الآلة صراحةً: ${count}.`,
    generativeAi: (count) => `عدد المشاريع التي توثق الذكاء الاصطناعي التوليدي صراحةً: ${count}.`,
    automation: (count) => `عدد المشاريع الفريدة التي توثق الأتمتة صراحةً: ${count}.`,
    rpa: (count) => `عدد المشاريع الفريدة التي توثق أتمتة العمليات الروبوتية (RPA) صراحةً: ${count}.`,
    employerYear: (year) => `سجلات العمل التي تشمل عام ${year}:`,
    range: (from, to) => `سجلات العمل المتداخلة مع الفترة ${from}–${to}:`,
    latest: (row) => `أحدث منصب موثق هو ${row.role} لدى ${row.company} (${row.period}).`,
    employers: (rows) => `جهات العمل والمناصب الموثقة:\n${rows.join("\n")}`,
    jobTitles: (rows) => `المسميات الوظيفية الموثقة:\n${rows.join("\n")}`,
    durations: (rows) => `مدد العمل الموثقة (تقريبية وفق دقة التواريخ في المصدر):\n${rows.join("\n")}`,
    gaps: (rows) => `الفترات غير المغطاة بين سجلات العمل المؤرخة:\n${rows.join("\n")}`,
    noGaps: "لا تظهر فجوات بين فترات العمل المؤرخة؛ وقد تحد التواريخ المفقودة أو غير المكتملة من المقارنة.",
    overlap: (rows) => `توجد فترات عمل موثقة متداخلة:\n${rows.join("\n")}`,
    technology: (name, projects) => projects.length
      ? `يربط السجل ${name} بـ ${projects.length} من المشاريع:\n${projects.map((item) => `• ${item.title} — ${item.company} (${item.period})`).join("\n")}\nولا يثبت ذلك وحده مدة الخبرة أو مستوى الاستخدام المهني.`
      : `تقنية ${name} مدرجة ضمن المهارات الموثقة، لكن السيرة الذاتية لا تربطها بمشروع محدد ولا تذكر مدتها أو مستوى استخدامها المهني.`,
    found: (records) => `السجلات الموثقة ذات الصلة:\n${records.join("\n")}`,
    noOverlap: "لا يمكن إثبات تداخل فترات العمل من التواريخ المسجلة.",
    incompleteDates: "بعض تواريخ العمل مفقودة أو غير دقيقة بما يكفي للتحقق الكامل.",
    overlapNote: "التواريخ المسجلة دقيقة على مستوى الشهر؛ لا نفترض يوماً غير موثق.",
    qualifications: (rows) => `المؤهلات الموثقة:\n${rows.join("\n")}`,
    certificationDateUnknown: (rows) => `لا تذكر السجلات المقدمة تاريخاً لهذه الشهادات:\n${rows.join("\n")}`,
    evidenceLabel: "الأدلة"
  }
};

const STOP = {
  en: new Set("a an and are as at about by for from he his how in is me of on or tell the what when where which who with worked work".split(" ")),
  de: new Set("aber als am an auch auf aus bei das der des die ein eine für hat im in ist mit nach oder und von war was welche wer wie zu".split(" ")),
  ar: new Set("ما ماذا متى أين كيف هل هو هي عن في من على إلى و أو".split(" "))
};

function normalize(value) {
  return String(value || "").normalize("NFKC").toLocaleLowerCase()
    .replace(/[٠-٩]/gu, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
    .replace(/[\u064b-\u065f\u0670]/gu, "")
    .replace(/[أإآ]/gu, "ا").replace(/ى/gu, "ي")
    .replace(/ß/gu, "ss")
    .replace(/[^\p{L}\p{N}]+/gu, " ").replace(/\s+/gu, " ").trim();
}

function languageOf(question, requested) {
  if (/\p{Script=Arabic}/u.test(question)) return "ar";
  const text = normalize(question);
  if (/\b(welche|welcher|welches|wie|wo|wer|arbeitgeber|berufserfahrung|zwischen|projekte|kenntnisse|zertifizierung)\b/u.test(text) ||
      /\b(ist|sind|hat|haben|dokumentiert)\b/u.test(text) ||
      /[äöüß]/iu.test(question)) return "de";
  return ["en", "de", "ar"].includes(requested) ? requested : "en";
}

function tokens(value, language) {
  return normalize(value).split(" ").filter((part) => part && !STOP[language]?.has(part));
}

function hasPhrase(question, phrase) {
  const haystack = ` ${normalize(question)} `;
  const needle = normalize(phrase);
  return Boolean(needle && haystack.includes(` ${needle} `));
}

function matchedConcepts(question, config) {
  const matched = new Set();
  for (const concept of config.concepts || []) {
    for (const aliases of Object.values(concept.aliases || {})) {
      if (aliases.some((alias) => hasPhrase(question, alias))) {
        matched.add(concept.id);
        break;
      }
    }
  }
  return matched;
}

function linkFor(record, language) {
  if (record.type === "project") return `/${language}/projects/${record.slug}/`;
  if (record.type === "employment") return `${language === "en" ? "" : `/${language}`}/#experience`.replace(/^\/#/, "/#");
  if (record.type === "skill" || record.type === "skill-category") return `${language === "en" ? "" : `/${language}`}/#profile`.replace(/^\/#/, "/#");
  if (record.type === "education" || record.type === "certification" || record.type === "language") return `${language === "en" ? "" : `/${language}`}/#education`.replace(/^\/#/, "/#");
  return language === "en" ? "/#profile" : `/${language}/#profile`;
}

function makeDocuments(model, config, language) {
  const docs = [];
  const textFrom = (parts) => (Array.isArray(parts) ? parts : [parts])
    .flat(Infinity)
    .filter((part) => typeof part === "string" && part.trim())
    .join(". ");
  const add = (record, type, title, body, searchText, href = null, fields = {}) => {
    const localizedTitles = typeof title === "object" ? title : { [language]: title };
    const allTitles = Object.values(localizedTitles).filter(Boolean);
    const sourceReferences = record.sourceReferences || model.sourceReferences || [];
    docs.push({
      id: record.id,
      type,
      slug: record.slug,
      title: localizedTitles[language] || allTitles[0] || record.id,
      titleAliases: allTitles,
      body: textFrom(body),
      searchText: textFrom(searchText),
      href: href || linkFor({ ...record, type }, language),
      sourceReferences,
      fields,
      categories: record.categoryIds || [],
      skillIds: record.skillIds || [],
      startDate: record.startDate,
      endDate: record.endDate,
      datePrecision: record.datePrecision
    });
  };
  const profile = model.profile;
  const profileTitles = Object.fromEntries(["en", "de", "ar"].map((lang) =>
    [lang, profile.localized?.[lang]?.headline || profile.localized?.[lang]?.name]
  ));
  const profileSearchFields = (entry) => [entry.headline, entry.summary, entry.location];
  const profileDisplayFields = (entry) => [entry.summary, entry.location];
  add(profile, "profile", profileTitles, profileDisplayFields(profile.localized?.[language] || {}),
    Object.values(profile.localized || {}).flatMap(profileSearchFields));

  for (const item of model.employment || []) {
    const localized = item.localized || {};
    const title = Object.fromEntries(["en", "de", "ar"].map((lang) =>
      [lang, `${localized[lang]?.role || ""} — ${localized[lang]?.company || ""}`]
    ));
    const employmentSearchFields = (entry) => [entry.company, entry.role, entry.period, entry.location, entry.summary];
    const employmentDisplayFields = (entry) => [entry.period, entry.location, entry.summary];
    add(item, "employment", title, employmentDisplayFields(localized[language] || {}),
      Object.values(localized).flatMap(employmentSearchFields), null,
      { employmentId: item.id, companyId: item.companyId, projectId: item.projectId });
  }
  for (const item of model.projects || []) {
    const localized = item.localized || {};
    const title = Object.fromEntries(["en", "de", "ar"].map((lang) => [lang, localized[lang]?.title || item.slug]));
    const projectFields = (entry) => [
      entry.title, entry.company, entry.client, entry.role, entry.period, entry.overview,
      ...(entry.responsibilities || []), ...(entry.technologies || [])
    ];
    const projectBody = (entry) => [
      entry.company, entry.client, entry.role, entry.period, entry.overview,
      ...(entry.responsibilities || []), ...(entry.technologies || [])
    ];
    add(item, "project", title, projectBody(localized[language] || {}),
      Object.values(localized).flatMap(projectFields), null, {
        projectId: item.id, companyId: item.companyId,
        companyNames: Object.values(localized).flatMap((entry) => [entry.company, entry.client]),
        roleNames: Object.values(localized).map((entry) => entry.role).filter(Boolean)
      });
  }
  for (const item of model.companies || []) {
    add(item, "company", item.names, item.names?.[language], Object.values(item.names || {}),
      null, { companyId: item.id });
  }
  const categories = new Map((model.categories || []).map((item) => [item.id, item]));
  const groupedSkills = new Map();
  for (const item of model.skills || []) {
    add(item, "skill", item.names, item.names?.[language], Object.values(item.names || {}), null, {
      skillId: item.id, categoryId: item.categoryId, projectIds: item.projectIds || []
    });
    if (item.categoryId) {
      if (!groupedSkills.has(item.categoryId)) groupedSkills.set(item.categoryId, []);
      groupedSkills.get(item.categoryId).push(item);
    }
  }
  for (const [categoryId, skills] of groupedSkills) {
    const category = categories.get(categoryId);
    const labels = category?.labels || {};
    add({ id: categoryId, sourceReferences: model.sourceReferences }, "skill-category", labels, labels[language],
      [...Object.values(labels), ...skills.flatMap((item) => Object.values(item.names || {}))],
      null,
      { skillIds: skills.map((item) => item.id) });
  }
  for (const item of model.education || []) {
    const localized = item.localized || {};
    const educationFields = (entry) => [entry.qualification, entry.institution, entry.year];
    add(item, "education", Object.fromEntries(["en", "de", "ar"].map((lang) => [lang, localized[lang]?.qualification])),
      [localized[language]?.institution, localized[language]?.year],
      Object.values(localized).flatMap(educationFields));
  }
  for (const item of model.certifications || []) add(item, "certification", item.localized, "",
    Object.values(item.localized || {}));
  for (const item of model.languages || []) {
    const localized = item.localized || {};
    const languageFields = (entry) => [entry.name, entry.level];
    add(item, "language", Object.fromEntries(["en", "de", "ar"].map((lang) => [lang, localized[lang]?.name])),
      localized[language]?.level, Object.values(localized).flatMap(languageFields));
  }
  for (const item of model.industries || []) add(item, "industry", item.labels, item.labels?.[language],
    Object.values(item.labels || {}));
  return docs;
}

function toDocTokens(text, language) {
  return normalize(text).split(" ").filter((part) => part && !STOP[language]?.has(part));
}

function expandTerms(question, config, language) {
  const terms = new Set(tokens(question, language));
  for (const concept of config.concepts || []) {
    const aliases = Object.values(concept.aliases || {}).flat();
    if (!aliases.some((alias) => hasPhrase(question, alias))) continue;
    terms.add(normalize(concept.id));
    for (const alias of aliases) for (const token of tokens(alias, language)) terms.add(token);
  }
  for (const group of config.technologyAliases || []) {
    const aliases = [group.canonical, ...(group.aliases || [])];
    if (aliases.some((alias) => hasPhrase(question, alias))) {
      for (const alias of aliases) for (const token of tokens(alias, language)) terms.add(token);
    }
  }
  return [...terms];
}

function bm25(docs, queryTerms, question) {
  const documentTokens = docs.map((doc) =>
    toDocTokens(`${doc.titleAliases.join(" ")} ${doc.searchText}`, "en")
  );
  const avgLength = documentTokens.reduce((sum, list) => sum + list.length, 0) / Math.max(1, docs.length);
  return docs.map((doc, index) => {
    const list = documentTokens[index];
    const frequencies = new Map();
    for (const token of list) frequencies.set(token, (frequencies.get(token) || 0) + 1);
    let score = 0;
    for (const term of queryTerms) {
      let frequency = frequencies.get(term) || 0;
      if (!frequency && term.length >= 4) {
        frequency = [...frequencies.keys()].reduce((count, token) =>
          count + (token.length >= 4 && (token.startsWith(term) || term.startsWith(token)) ? frequencies.get(token) * 0.3 : 0), 0);
      }
      if (!frequency) continue;
      const df = documentTokens.reduce((count, tokensInDoc) => count + (tokensInDoc.includes(term) ? 1 : 0), 0);
      const idf = Math.log(1 + (docs.length - df + 0.5) / (df + 0.5));
      score += idf * ((frequency * 2.2) / (frequency + 1.2 * (0.25 + 0.75 * list.length / Math.max(1, avgLength))));
    }
    if (doc.titleAliases.some((title) => hasPhrase(question, title))) score += 12;
    if (doc.searchText && hasPhrase(doc.searchText, question)) score += 8;
    for (const entityName of doc.fields.companyNames || []) if (entityName && hasPhrase(question, entityName)) score += 10;
    return { ...doc, score: Number(score.toFixed(4)) };
  });
}

function clausesFor(question) {
  const parts = String(question).split(/(?<!-\s)\s+(AND|OR|UND|ODER|أو)\s+/iu);
  if (parts.length < 3) return { operator: null, clauses: [question] };
  const operator = ["or", "oder", "أو"].includes(normalize(parts[1])) ? "OR" : "AND";
  return { operator, clauses: parts.filter((_, index) => index % 2 === 0).map((part) => part.trim()) };
}

function yearsIn(question) {
  const normalized = String(question).replace(/[٠-٩]/gu, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  return [...new Set((normalized.match(/\b\d{4}\b/gu) || []).map(Number))].sort((a, b) => a - b);
}

function findSkillMentions(model, config, question) {
  const found = new Map();
  for (const skill of model.skills || []) {
    const aliases = [skill.names?.en, skill.names?.de, skill.names?.ar].filter(Boolean);
    for (const group of config.technologyAliases || []) {
      if (aliases.some((name) => normalize(name) === normalize(group.canonical))) aliases.push(...group.aliases);
    }
    if (aliases.some((alias) => {
      if (normalize(alias) === "can" && !/\bCAN\b/u.test(question) && !hasPhrase(question, "CAN bus")) return false;
      return hasPhrase(question, alias);
    })) found.set(skill.id, skill);
  }
  return [...found.values()];
}

function mentionedCompanyTokens(model, question) {
  const names = [
    ...(model.companies || []).flatMap((item) => Object.values(item.names || {})),
    ...(model.projects || []).flatMap((item) => Object.values(item.localized || {}).flatMap((entry) => [entry.company, entry.client]))
  ].filter(Boolean);
  const known = new Set(names.flatMap((name) => normalize(name).split(" ")).filter((token) => token.length >= 5));
  return [...known].filter((token) => hasPhrase(question, token));
}

function findProjectMentions(model, question, config = {}) {
  return (model.projects || []).filter((project) => {
    const texts = Object.values(project.localized || {}).flatMap((entry) =>
      [entry.title, entry.company, entry.client, entry.role, project.slug]
    ).filter(Boolean);
    const aliases = (config.projectAliases || [])
      .filter((item) => item.projectId === project.id)
      .flatMap((item) => Object.values(item.aliases || {}).flat());
    return [...texts, ...aliases].some((text) => hasPhrase(question, text));
  });
}

const INDUSTRY_ALIASES = [
  { id: "defense", aliases: ["defense", "defence", "military", "verteidigung", "wehrtechnik", "الدفاع", "عسكري"] },
  { id: "aerospace", aliases: ["aerospace", "aeronautics", "aviation", "space industry", "luftfahrt", "raumfahrt", "الفضاء", "الطيران"] },
  { id: "medical", aliases: ["medical", "healthcare", "health care", "medicine", "medizin", "gesundheitswesen", "الرعاية الصحية", "القطاع الطبي", "الصحة"] },
  { id: "devops", aliases: ["devops", "cloud engineering", "cloud infrastructure", "platform engineering", "site reliability", "cloud", "cloud computing", "cloud engineering", "cloud computing", "السحابة"] },
  { id: "cybersecurity", aliases: ["cybersecurity", "cyber security", "information security", "application security", "cybersicherheit", "informationssicherheit", "الأمن السيبراني", "الأمن المعلوماتي"] },
  { id: "ai", aliases: ["artificial intelligence industry", "ai industry", "machine learning industry", "artificial intelligence", "machine learning", "generative ai", "künstliche intelligenz", "الذكاء الاصطناعي", "تعلم الآلة"] }
];

const INDUSTRY_GUIDANCE = {
  defense: {
    skills: ["embedded", "safety", "security", "test", "verification", "hil", "automation"],
    roles: {
      en: "embedded-software verification or safety-critical systems test roles",
      de: "Verifikation eingebetteter Software oder Tests sicherheitskritischer Systeme",
      ar: "أدوار التحقق من البرمجيات المضمنة أو اختبار الأنظمة الحرجة للسلامة"
    },
    applications: {
      en: "verification, validation, embedded systems, and safety/security testing",
      de: "Verifikation, Validierung, eingebettete Systeme sowie Safety- und Security-Tests",
      ar: "التحقق والتصديق والأنظمة المضمنة واختبارات السلامة والأمن"
    }
  },
  aerospace: {
    skills: ["embedded", "safety", "test", "verification", "hil", "automation", "systems"],
    roles: {
      en: "embedded-systems verification, systems testing, or test-automation roles",
      de: "Verifikation eingebetteter Systeme, Systemtests oder Testautomatisierung",
      ar: "أدوار التحقق من الأنظمة المضمنة أو اختبار الأنظمة أو أتمتة الاختبار"
    },
    applications: {
      en: "systems verification, test automation, safety-oriented validation, and predictive-maintenance data workflows",
      de: "Systemverifikation, Testautomatisierung, sicherheitsorientierte Validierung und Datenabläufe für vorausschauende Wartung",
      ar: "التحقق من الأنظمة وأتمتة الاختبار والتحقق الموجه للسلامة وتدفقات بيانات الصيانة التنبؤية"
    }
  },
  medical: {
    skills: ["test", "verification", "automation", "software", "python", "api"],
    roles: {
      en: "software quality, verification, validation, or test-automation roles—not clinical roles",
      de: "Softwarequalität, Verifikation, Validierung oder Testautomatisierung – keine klinischen Tätigkeiten",
      ar: "أدوار جودة البرمجيات أو التحقق أو التصديق أو أتمتة الاختبار، وليس أدواراً سريرية"
    },
    applications: {
      en: "software verification, quality assurance, traceability, and test automation",
      de: "Softwareverifikation, Qualitätssicherung, Rückverfolgbarkeit und Testautomatisierung",
      ar: "التحقق من البرمجيات وضمان الجودة وإمكانية التتبع وأتمتة الاختبار"
    }
  },
  devops: {
    skills: ["jenkins", "git", "python", "test", "automation", "api", "cloud"],
    roles: {
      en: "CI/CD quality engineering, test automation, or platform-validation roles",
      de: "CI/CD-Qualitätssicherung, Testautomatisierung oder Plattformvalidierung",
      ar: "أدوار جودة CI/CD أو أتمتة الاختبار أو التحقق من المنصات"
    },
    applications: {
      en: "pipeline validation, automated testing, release verification, and infrastructure workflows",
      de: "Pipeline-Validierung, automatisierte Tests, Release-Verifikation und Infrastrukturabläufe",
      ar: "التحقق من خطوط التنفيذ والاختبار الآلي والتحقق من الإصدارات وسير عمل البنية التحتية"
    }
  },
  cybersecurity: {
    skills: ["security", "cyber", "iso-sae-21434", "pki", "hsm", "secure-boot", "fuzz"],
    roles: {
      en: "product-security verification, security testing, or embedded cybersecurity validation",
      de: "Produktsicherheitsverifikation, Security-Tests oder Validierung eingebetteter Cybersicherheit",
      ar: "أدوار التحقق من أمن المنتجات أو اختبار الأمن أو التحقق من الأمن السيبراني للأنظمة المضمنة"
    },
    applications: {
      en: "security verification, secure boot, cryptographic key handling, and robustness testing",
      de: "Security-Verifikation, Secure Boot, kryptografische Schlüsselverwaltung und Robustheitstests",
      ar: "التحقق الأمني والإقلاع الآمن وإدارة المفاتيح المشفرة واختبارات المتانة"
    }
  },
  ai: {
    skills: ["python", "api", "automation", "test", "javascript", "data"],
    roles: {
      en: "AI application quality engineering, integration testing, or automation roles; AI model-development experience is not established",
      de: "Qualitätssicherung für KI-Anwendungen, Integrationstests oder Automatisierung; Erfahrung in der KI-Modellentwicklung ist nicht belegt",
      ar: "أدوار جودة تطبيقات الذكاء الاصطناعي أو اختبار التكامل أو الأتمتة؛ ولا تثبت خبرة تطوير النماذج"
    },
    applications: {
      en: "testing AI-enabled software, validating APIs and workflows, and automating repeatable checks",
      de: "Testen KI-gestützter Software, Validierung von APIs und Abläufen sowie Automatisierung wiederholbarer Prüfungen",
      ar: "اختبار البرمجيات المدعومة بالذكاء الاصطناعي والتحقق من واجهات البرمجة وسير العمل وأتمتة الفحوصات المتكررة"
    }
  }
};

function extractIndustries(question, model = {}) {
  const matched = INDUSTRY_ALIASES.filter((industry) =>
    industry.aliases.some((alias) => hasPhrase(question, alias))
  );
  const canonical = (model.industries || []).filter((industry) =>
    Object.values(industry.labels || {}).some((label) => hasPhrase(question, label))
  );
  for (const item of canonical) {
    const id = String(item.id || "").replace(/^industry:/u, "");
    if (!matched.some((industry) => industry.id === id)) matched.push({ id, aliases: Object.values(item.labels || {}) });
  }
  return matched;
}

function industryIntent(industryId, concepts, question) {
  const normalized = normalize(question);
  const specific = {
    defense: [
      [/\b(ai|llm|machine learning|generative ai)\b/u, "defense-ai-applicability"],
      [/\b(cybersecurity|cyber security|security)\b/u, "defense-cybersecurity-applicability"],
      [/\b(software engineering|software development)\b/u, "defense-software-engineering"],
      [/\b(autonomous|autonomy|robotics)\b/u, "defense-autonomous-systems"],
      [/\b(data analytics|analytics|data science)\b/u, "defense-data-analytics"]
    ],
    aerospace: [
      [/\b(ai|llm|machine learning|generative ai)\b/u, "aerospace-ai-applicability"],
      [/\b(software engineering|software development)\b/u, "aerospace-software-engineering"],
      [/\b(automation|automated)\b/u, "aerospace-automation"],
      [/\b(predictive maintenance|maintenance analytics)\b/u, "aerospace-predictive-maintenance"],
      [/\b(data analytics|analytics|data science)\b/u, "aerospace-data-analytics"]
    ],
    medical: [
      [/\b(ai|llm|machine learning|generative ai)\b/u, "healthcare-ai-applicability"],
      [/\b(data analytics|analytics|data science)\b/u, "medical-data-analytics"],
      [/\b(computer vision|image analysis)\b/u, "medical-computer-vision"],
      [/\b(automation|automated)\b/u, "healthcare-automation"],
      [/\b(software engineering|software development)\b/u, "medical-software-engineering"],
      [/\b(predictive analytics|predictive maintenance)\b/u, "medical-predictive-analytics"]
    ],
    cybersecurity: [
      [/\b(ai|llm|machine learning)\b/u, "security-ai-applicability"],
      [/\b(threat detection|threat analysis)\b/u, "threat-detection-applicability"],
      [/\b(data analytics|security analytics|analytics)\b/u, "security-analytics"],
      [/\b(application security|appsec)\b/u, "application-security"],
      [/\bcloud security\b/u, "cloud-security"],
      [/\b(automation|automated)\b/u, "security-automation"]
    ],
    ai: [
      [/\b(generative ai|genai)\b/u, "generative-ai-applicability"],
      [/\b(llm|large language model)\b/u, "llm-application-development"],
      [/\b(machine learning)\b/u, "machine-learning-applicability"],
      [/\b(computer vision)\b/u, "computer-vision-applicability"],
      [/\b(nlp|natural language processing)\b/u, "nlp-applicability"],
      [/\b(automation|automated)\b/u, "ai-automation-applicability"],
      [/\b(research)\b/u, "ai-research-applicability"],
      [/\b(product development|product)\b/u, "ai-product-development"]
    ]
  };
  if (specific[industryId]) {
    const match = specific[industryId].find(([pattern]) => pattern.test(normalized));
    if (match) return match[1];
  }
  if (industryId === "devops" && /\bcloud\b/u.test(normalized)) return "cloud-engineering-applicability";
  if (industryId === "devops" && /\b(automation|infrastructure)\b/u.test(normalized)) return "infrastructure-automation";
  if (industryId === "devops" && /\b(security)\b/u.test(normalized)) return "cloud-security-applicability";
  if (industryId === "devops" && /\bplatform\b/u.test(normalized)) return "platform-engineering";
  if (industryId === "devops" && /\b(reliability|sre)\b/u.test(normalized)) return "site-reliability-engineering";
  if (industryId === "defense" && concepts.has("artificial-intelligence")) return "defense-ai-applicability";
  if (industryId === "aerospace" && concepts.has("artificial-intelligence")) return "aerospace-ai-applicability";
  if (industryId === "medical" && concepts.has("artificial-intelligence")) return "healthcare-ai-applicability";
  if (industryId === "cybersecurity") return "cybersecurity-industry-applicability";
  if (industryId === "devops") return "devops-industry-applicability";
  if (industryId === "ai") return "ai-industry-applicability";
  return `${industryId}-industry-applicability`;
}

function splitQuestionClauses(question) {
  return String(question).split(/[,;]|\b(?:and|or|oder)\b|(?<!-\s)\bund\b|\s+أو\s+/iu)
    .map((part) => part.trim())
    .filter((part) => part.split(/\s+/u).length >= 4);
}

function contextualizeFollowup(question, model, config, history = []) {
  if (!Array.isArray(history) || question.trim().split(/\s+/u).length > 5) return question;
  const current = extractEntities(model, question, config);
  if (Object.values(current).some((value) => Array.isArray(value) && value.length)) return question;
  const priorUserQuestions = history.filter((item) => item?.role === "user" && typeof item.content === "string").slice(-3);
  for (let index = priorUserQuestions.length - 1; index >= 0; index -= 1) {
    const entities = extractEntities(model, priorUserQuestions[index].content, config);
    const carried = [
      ...entities.technologies,
      ...entities.companies,
      ...entities.jobTitles,
      ...entities.projects,
      ...entities.certifications,
      ...entities.industries
    ];
    if (carried.length) return `${question} ${[...new Set(carried)].join(" ")}`;
  }
  return question;
}

function extractEntities(model, question, config = {}) {
  const skills = findSkillMentions(model, config, question);
  const companyNames = [
    ...(model.companies || []).flatMap((item) => Object.values(item.names || {})),
    ...(model.employment || []).flatMap((item) => Object.values(item.localized || {}).map((entry) => entry.company))
  ].filter(Boolean);
  const jobTitles = (model.employment || []).flatMap((item) =>
    Object.values(item.localized || {}).map((entry) => entry.role).filter(Boolean)
  );
  const projectNames = (model.projects || []).flatMap((item) =>
    Object.values(item.localized || {}).map((entry) => entry.title).filter(Boolean)
  );
  const certificationNames = (model.certifications || []).flatMap((item) => Object.values(item.localized || {})).filter(Boolean);
  const profileNames = Object.values(model.profile?.localized || {}).map((entry) => entry.name).filter(Boolean);
  const years = yearsIn(question);
  const normalized = normalize(question);
  const dateMatches = normalized.match(/\b(?:19|20)\d{2}(?:[-/]\d{1,2})?\b/gu) || [];
  const durationMatches = normalized.match(/\b\d+(?:\.\d+)?\s*(?:years?|yrs?|months?|weeks?|jahre?n?|monate?n?|سنوات|سنة|أشهر|شهر)\b/gu) || [];
  const levels = ["beginner", "intermediate", "advanced", "expert", "junior", "senior", "einsteiger", "fortgeschritten", "experte", "مبتدئ", "متوسط", "متقدم"]
    .filter((level) => hasPhrase(question, level));
  const leadership = ["team management", "people management", "technical leadership", "project leadership", "mentoring", "coaching", "teamführung", "teamleitung", "قيادة الفريق", "إدارة الفريق"]
    .filter((term) => hasPhrase(question, term));
  const unique = (values) => [...new Set(values)];

  return {
    candidates: unique(profileNames.filter((name) => hasPhrase(question, name))),
    companies: unique(companyNames.filter((name) => hasPhrase(question, name))),
    jobTitles: unique(jobTitles.filter((title) => hasPhrase(question, title))),
    technologies: unique(skills.map((skill) => skill.names?.en || skill.id)),
    technologyIds: unique(skills.map((skill) => skill.id)),
    industries: extractIndustries(question, model).map(({ id }) => id),
    dates: unique(dateMatches.length ? dateMatches : years.map(String)),
    durations: unique(durationMatches),
    experienceLevels: levels,
    projects: unique(projectNames.filter((name) => hasPhrase(question, name))),
    certifications: unique(certificationNames.filter((name) => hasPhrase(question, name))),
    leadershipResponsibilities: unique(leadership)
  };
}

function skillExperienceIntent(skill) {
  const slug = skill.id.replace(/^skill:/u, "");
  const aliases = {
    "embedded-c": "embedded-systems-experience",
    "test-automation": "testing-automation-experience",
    "dspace-automationdesk": "technical-skill-experience",
    "git-gitlab": "technical-skill-experience",
    "fastapi": "fastapi-experience",
    "python": "python-experience"
  };
  const candidate = aliases[slug] || `${slug}-experience`;
  return INTENT_BY_ID.has(candidate) ? candidate : "technical-skill-experience";
}

function classifySingle(question, model, config, language) {
  const concepts = matchedConcepts(question, config);
  const years = yearsIn(question);
  const skills = findSkillMentions(model, config, question);
  const projects = findProjectMentions(model, question, config);
  const companyTokens = mentionedCompanyTokens(model, question);
  const industries = extractIndustries(question, model);
  const countRequested = concepts.has("count") || /\b(how many|total|anzahl|gesamtzahl)\b|كم عدد|إجمالي/iu.test(normalize(question));
  const employment = concepts.has("employment") || concepts.has("company") || companyTokens.length > 0;
  const normalized = normalize(question);
  const firstJobRequested = concepts.has("first-employment") ||
    /\b(first|earliest|initial|starting)\b.{0,40}\b(job|company|employer|position|role|work|career)\b/iu.test(question) ||
    /\b(begin|start|started)\b.{0,30}\b(career|profession|work)\b/iu.test(question) ||
    /أول.{0,20}(وظيفة|عمل|منصب)|بدأ.{0,20}مسيرته/iu.test(question);
  const employmentStartRequested = /\b(when|what date|what year).{0,35}\b(start|started|begin|began|join|joined)\b|\b(start date|employment start)\b/iu.test(normalized) ||
    /wann.{0,40}(begann|beginnt|startete|trat.{0,12}ein)|beschäftigungsbeginn|eintrittsdatum/iu.test(normalized) ||
    /متى.{0,40}(بدأ|التحق)|تاريخ بدء العمل|تاريخ بداية العمل/u.test(question);
  const employmentEndRequested = /\b(when|what date|what year).{0,35}\b(end|ended|leave|left)\b|\b(end date|employment end)\b/iu.test(normalized) ||
    /wann.{0,40}(endete|beendete|verließ)|beschäftigungsende|austrittsdatum/iu.test(normalized) ||
    /متى.{0,40}(انتهى|غادر)|تاريخ انتهاء العمل|تاريخ نهاية العمل/u.test(question);
  const currentEmployerRequested = /\b(current employer|currently employed|where does .{0,20} work now|where is .{0,20} working now|works at present|present employer)\b/iu.test(normalized) ||
    /\b(derzeitige[rn]? arbeitgeber|aktuelle[rn]? arbeitgeber|aktuell beschäftigt|arbeitet .{0,20} aktuell|arbeitet .{0,20} jetzt)\b/iu.test(normalized) ||
    /جهة العمل الحالية|أين يعمل.{0,10}(الآن|حالياً)|يعمل.{0,10}(الآن|حالياً)/u.test(question);
  const previousEmployerRequested = /\b(previous employer|employer before|immediately before|previous company)\b/iu.test(normalized) ||
    /\b(vorherige[rn]? arbeitgeber|arbeitgeber davor)\b/iu.test(normalized) || /جهة العمل السابقة|صاحب العمل السابق/u.test(question);
  const historyRequested = /\b(complete|full|entire|chronological)\b.{0,25}\b(employment|career|work)\s+history\b/iu.test(normalized) ||
    /\b(complete employment history|all employment records)\b/iu.test(normalized) ||
    /\b(vollständig[\p{L}]*|gesamt[\p{L}]*)\b.{0,40}\b(beruflich[\p{L}]*\s+(laufbahn|werdegang|historie)|beschäftigungshistorie)\b/iu.test(normalized) ||
    /السجل الوظيفي الكامل|التاريخ المهني الكامل|التاريخ الوظيفي الكامل/u.test(question);
  const roleHistoryRequested = /\b(previous job titles|role history|previous roles|career roles)\b/iu.test(normalized) ||
    /\b(frühere positionen|beruflicher werdegang)\b/iu.test(normalized) || /المسميات الوظيفية السابقة|المناصب السابقة/u.test(question);
  const careerProgressionRequested = /\b(career.{0,20}(progress|progressed|growth|developed)|role progression|professional growth)\b|karriereentwicklung|berufliche entwicklung|التدرج المهني|التطور الوظيفي/iu.test(normalized) ||
    /karriere.{0,24}(entwickelt|entwicklung)|berufliche[nr]? entwicklung|beruflichen werdegang/iu.test(normalized) ||
    /تطور.{0,20}(المسيرة المهنية|المسار المهني)|تطورت.{0,20}مسيرته المهنية/u.test(question);
  const teamManagementRequested = /\b(team management|people management|managed (?:a |an |the )?team|managed direct reports)\b|teamführung|teamleitung|إدارة الفريق/iu.test(normalized);
  const teamLeadershipRequested = /\bled.{0,30}\bengineering teams?\b|engineering team leadership|قيادة الفريق/iu.test(normalized);
  const projectLeadershipRequested = /\b(project leadership|led (?:a )?project|led.{0,20}technical projects?|managed (?:a )?project team)\b|projektleitung|قيادة المشروع/iu.test(normalized);
  const technicalLeadershipRequested = /\b(technical leadership|led technical teams?|technical team lead)\b|technische führung|القيادة التقنية/iu.test(normalized);
  const totalExperienceRequested = /\b(total|overall|all|entire|professional)\b.{0,30}\b(years?|duration)\b.{0,25}\b(experience|work|career|employment)\b/iu.test(normalized) ||
    /\b(how many years).{0,50}\b(working professionally|professional experience|career|(?:he|she|they)\s+work(?:ed|ing)?)\b/iu.test(normalized) ||
    /\bhow long\b.{0,60}\b(working professionally|professionally|career|overall)\b/iu.test(normalized) ||
    /\b(gesamte|gesamten|berufliche)\b.{0,30}\b(berufserfahrung|beschäftigungsdauer)\b/iu.test(normalized) ||
    /إجمالي.{0,30}(الخبرة|سنوات العمل)|سنوات الخبرة المهنية/u.test(question);
  const asksApplicability = /\b(apply|applicable|transfer|transferable|benefit|use|used|useful|suitable|fit|potential|could|would)\b/iu.test(normalized) ||
    ["einsetzen", "übertragbar", "anwendbar", "geeignet", "nutzen", "übertragen"].some((term) => hasPhrase(question, term)) ||
    ["يمكن تطبيق", "يمكن استخدام", "يمكن نقل", "الاستفادة", "تفيد", "ملائم", "قابل للتطبيق"].some((term) => hasPhrase(question, term));

  if (firstJobRequested) {
    return {
      intent: "first-employment",
      confidence: 1,
      concepts,
      years,
      skills,
      projects
    };
  }

  if (employmentStartRequested && employment) {
    return { intent: "employment-start-date", confidence: 1, concepts, years, skills, projects, companyTokens };
  }
  if (employmentEndRequested && employment) {
    return { intent: "employment-end-date", confidence: 1, concepts, years, skills, projects, companyTokens };
  }

  if (currentEmployerRequested) return { intent: "current-employer", confidence: 1, concepts, years, skills, projects };
  if (previousEmployerRequested) return { intent: "previous-employer", confidence: 1, concepts, years, skills, projects };
  if (historyRequested) return { intent: "employment-history", confidence: 1, concepts, years, skills, projects };
  if (roleHistoryRequested) return { intent: "role-history", confidence: 1, concepts, years, skills, projects };
  if (careerProgressionRequested) return { intent: "career-progression", confidence: 0.9, concepts, years, skills, projects };
  if (teamManagementRequested) return { intent: "team-management-experience", confidence: 0.95, concepts, years, skills, projects };
  if (projectLeadershipRequested) return { intent: "project-leadership", confidence: 0.95, concepts, years, skills, projects };
  if (technicalLeadershipRequested) return { intent: "technical-leadership", confidence: 0.95, concepts, years, skills, projects };
  if (teamLeadershipRequested) return { intent: "leadership-experience", confidence: 0.95, concepts, years, skills, projects };

  const projectContext = concepts.has("project") || projects.length > 0;
  const hasExperience = concepts.has("experience") ||
    /\b(experience|experienced|erfahrung|worked|used|deployed|deployment|hands on|hands-on)\b|خبرة|خبرته|الخبرة|استخدم/iu.test(normalize(question));
  if (industries.length && asksApplicability) {
    return { intent: industryIntent(industries[0].id, concepts, question), confidence: 0.92, concepts, years, skills, projects, industries };
  }
  if (concepts.has("ai-experience") || (concepts.has("artificial-intelligence") && hasExperience)) {
    return { intent: "ai-experience", confidence: 1, concepts, years, skills, projects };
  }
  if (skills.length && hasExperience) {
    return { intent: skillExperienceIntent(skills[0]), confidence: 1, concepts, years, skills, projects };
  }
  if (hasExperience && /\b(production|production-ready|live deployment|in production|deployed|deployment)\b|produktivbetrieb/iu.test(normalized)) {
    return { intent: "production-deployment-experience", confidence: 0.9, concepts, years, skills, projects };
  }
  if (skills.length && (/\b(proficien\w*|skill level|how good|expertise level|kompetenzniveau|kenntnisstand)\b/iu.test(normalized) ||
      ["wie gut", "kenntnisstand", "kompetenzniveau"].some((term) => hasPhrase(question, term)) ||
      /مستوى.{0,16}(المهارة|الخبرة|إتقانه|إتقان|كفاءته|الكفاءة)/u.test(question))) {
    return { intent: "technology-proficiency", confidence: 0.9, concepts, years, skills, projects };
  }
  if (skills.length && /\b(how many years|years of experience|duration of experience|seit wann)\b|سنوات.{0,15}خبرة/iu.test(normalized)) {
    return { intent: "technology-experience-duration", confidence: 0.9, concepts, years, skills, projects };
  }
  if (totalExperienceRequested && !skills.length) {
    return { intent: "professional-experience", confidence: 0.95, concepts, years, skills, projects };
  }
  if (concepts.has("proactive-initiative")) {
    return { intent: "initiative-experience", confidence: 1, concepts, years, skills, projects };
  }
  if (concepts.has("leadership-qualities")) {
    return { intent: "leadership-qualities", confidence: 1, concepts, years, skills, projects };
  }
  if (concepts.has("leadership-experience") || (concepts.has("leadership") && hasExperience)) {
    return { intent: "leadership-experience", confidence: 1, concepts, years, skills, projects };
  }
  if (countRequested && concepts.has("machine-learning")) {
    return { intent: "count-ml-projects", confidence: 1, concepts, years, skills, projects };
  }

  if (countRequested && concepts.has("generative-ai")) {
    return { intent: "count-genai-projects", confidence: 1, concepts, years, skills, projects };
  }
  if (countRequested && concepts.has("artificial-intelligence")) {
    return { intent: "count-ai-projects", confidence: 1, concepts, years, skills, projects };
  }
  if (countRequested && concepts.has("rpa")) return { intent: "count-rpa-projects", confidence: 1, concepts, years, skills, projects };
  if (countRequested && concepts.has("automation")) return { intent: "count-automation-projects", confidence: 1, concepts, years, skills, projects };
  if (countRequested && projectContext) return { intent: "count-projects", confidence: 1, concepts, years, skills, projects };
  if (concepts.has("overlap")) return { intent: "employment-overlap", confidence: 1, concepts, years, skills, projects };
  if (concepts.has("employment-gap")) return { intent: "employment-gaps", confidence: 1, concepts, years, skills, projects };
  if (concepts.has("duration") && (employment || !projectContext)) {
    return { intent: "employment-duration", confidence: 1, concepts, years, skills, projects, companyTokens };
  }
  if (concepts.has("latest") && (employment || concepts.has("role"))) return { intent: "latest-employment", confidence: 1, concepts, years, skills, projects };
  if (years.length >= 2 && employment) {
    return { intent: "employment-range", confidence: 1, concepts, years, skills, projects, companyTokens };
  }
  if (years.length === 1 && employment) return { intent: "employer-at-year", confidence: 1, concepts, years, skills, projects, companyTokens };
  if (concepts.has("certification") && concepts.has("date")) {
    return { intent: "certification-date", confidence: 1, concepts, years, skills, projects };
  }
  if (/\s+(AND|OR|UND|ODER|و|أو)\s+/iu.test(question)) {
    return { intent: "keyword-search", confidence: 1, concepts, years, skills, projects };
  }
  if (projectContext && skills.length) return { intent: "projects-by-technology", confidence: 1, concepts, years, skills, projects };
  if (projectContext && (concepts.has("industry") || /automotive|automobil|السيارات/iu.test(normalize(question)))) {
    return { intent: "projects-by-industry", confidence: 1, concepts, years, skills, projects };
  }
  if (projectContext && (concepts.has("role") || concepts.has("leadership"))) {
    return { intent: "projects-by-role", confidence: 1, concepts, years, skills, projects };
  }
  if (projectContext && (concepts.has("company") || companyTokens.length)) {
    return { intent: "projects-by-company", confidence: 1, concepts, years, skills, projects, companyTokens };
  }
  if (projectContext && years.length) return { intent: "projects-by-year", confidence: 1, concepts, years, skills, projects };
  if (projects.length) return { intent: "project-details", confidence: 1, concepts, years, skills, projects };
  if (skills.length || concepts.has("skill") || concepts.has("technology")) {
    return { intent: "skill-search", confidence: skills.length ? 1 : 0.9, concepts, years, skills, projects };
  }
  if (concepts.has("certification")) return { intent: "certification-search", confidence: 1, concepts, years, skills, projects };
  if (concepts.has("education") || /\b(qualifications?|degrees?|university|education|academic background)\b|qualifikationen|abschluss|ausbildung|المؤهلات|التعليم|الشهادات/iu.test(normalized)) {
    return { intent: "education-search", confidence: 1, concepts, years, skills, projects };
  }
  if (concepts.has("role")) return { intent: "job-titles", confidence: 1, concepts, years, skills, projects };
  if (concepts.has("employer-list") ||
      (employment && /\b(list|all|previous|former|past)\b|frühere|bisherige|جميع|السابقة/iu.test(normalize(question)))) {
    return { intent: "employer-list", confidence: 1, concepts, years, skills, projects };
  }
  if (concepts.has("company") || (years.length && employment)) return { intent: "employer-search", confidence: 0.95, concepts, years, skills, projects };
  if (employment || concepts.has("role") || concepts.has("leadership")) return { intent: "employment-search", confidence: 0.9, concepts, years, skills, projects };
  if (concepts.has("project")) return { intent: "project-search", confidence: 0.85, concepts, years, skills, projects };
  return { intent: "semantic-search", confidence: 0.35, concepts, years, skills, projects, ambiguous: true, language };
}

function classify(question, model, config, language, history = []) {
  const effectiveQuestion = contextualizeFollowup(question, model, config, history);
  const contextUsed = effectiveQuestion !== question;
  const primary = classifySingle(effectiveQuestion, model, config, language);
  const entities = extractEntities(model, effectiveQuestion, config);
  const detected = [primary.intent];
  for (const clause of splitQuestionClauses(effectiveQuestion)) {
    const match = classifySingle(clause, model, config, language);
    if (match.confidence >= 0.65 && !["semantic-search", "keyword-search"].includes(match.intent)) detected.push(match.intent);
  }
  const hasExperience = /\b(experience|experienced|worked|used|berufserfahrung|erfahrung)\b|خبرة|استخدم/iu.test(normalize(effectiveQuestion));
  if (hasExperience && primary.skills.length > 1) {
    detected.push(...primary.skills.map(skillExperienceIntent));
  }
  if (/\b(production|production-ready|live deployment|in production|produktivbetrieb)\b/iu.test(normalize(effectiveQuestion)) && hasExperience) {
    detected.push("production-deployment-experience");
  }
  if (/\b(how many years|years of experience|duration of experience)\b|سنوات.{0,15}خبرة/iu.test(normalize(effectiveQuestion)) && primary.skills.length) {
    detected.push("technology-experience-duration");
  }
  const industryMatches = primary.industries || extractIndustries(effectiveQuestion, model);
  if (industryMatches.length && /\b(apply|applied|application|applications|applicable|transfer|transferable|benefit|use|used|suitable|fit|potential|could|would)\b/iu.test(normalize(effectiveQuestion))) {
    detected.push(...industryMatches.map((industry) => industryIntent(industry.id, primary.concepts, effectiveQuestion)));
  }
  const intents = [...new Set(detected.filter((id) => INTENT_BY_ID.has(id)))];
  return {
    ...primary,
    intents: intents.length ? intents : ["semantic-search"],
    intentCategory: intentCategory(primary.intent),
    intentCategories: [...new Set(intents.map(intentCategory))],
    confidenceBand: primary.confidence >= 0.85 ? "high" : primary.confidence >= 0.65 ? "medium" : "low",
    contextUsed,
    entities
  };
}

function monthValue(date, edge) {
  if (!date || !Number.isInteger(date.year)) return null;
  return date.year * 12 + (date.month || (edge === "start" ? 1 : 12));
}

const MONTH_NAMES = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  de: ["Januar", "Februar", "März", "April", "Mai", "Juni", "Juli", "August", "September", "Oktober", "November", "Dezember"],
  ar: ["يناير", "فبراير", "مارس", "أبريل", "مايو", "يونيو", "يوليو", "أغسطس", "سبتمبر", "أكتوبر", "نوفمبر", "ديسمبر"]
};

function monthYear(date, language) {
  if (!Number.isInteger(date?.year)) return null;
  const month = Number.isInteger(date.month) ? MONTH_NAMES[language]?.[date.month - 1] : null;
  return month ? `${month} ${date.year}` : String(date.year);
}

function formatEmployment(item, language) {
  const row = item.localized?.[language] || item.localized?.en || {};
  return {
    id: item.id,
    company: row.company || "—",
    role: row.role || "—",
    period: row.period || "—",
    start: monthValue(item.startDate, "start"),
    end: item.endDate ? monthValue(item.endDate, "end") : Number.POSITIVE_INFINITY,
    precision: item.datePrecision || "unknown",
    href: `${language === "en" ? "" : `/${language}`}/#experience`.replace(/^\/#/, "/#"),
    sourceReferences: item.sourceReferences || []
  };
}

function displayProject(project, language) {
  const entry = project.localized?.[language] || project.localized?.en || {};
  return {
    id: project.id,
    title: entry.title || project.slug,
    company: entry.company || "",
    period: entry.period || "",
    role: entry.role || "",
    overview: entry.overview || "",
    href: `/${language}/projects/${project.slug}/`,
    sourceReferences: project.sourceReferences || []
  };
}

function sortAndUnique(items) {
  const seen = new Set();
  return items.filter((item) => !seen.has(item.id) && seen.add(item.id));
}

function documentSummary(item, limit = 360) {
  const body = String(item.body || "").trim();
  if (!body || normalize(body) === normalize(item.title)) return item.title;
  return `${item.title}: ${body.slice(0, limit)}`;
}

const CURRENT_EMPLOYMENT_UNKNOWN = {
  en: "The supplied résumé records do not explicitly identify a current employer. The latest dated position is not proof of current employment.",
  de: "Der bereitgestellte Lebenslauf kennzeichnet keinen aktuellen Arbeitgeber ausdrücklich. Die jüngste datierte Position belegt keine aktuelle Beschäftigung.",
  ar: "لا يحدد السجل المقدم جهة عمل حالية صراحةً. ولا يثبت أحدث منصب مؤرخ استمرار العمل حالياً."
};

function isExplicitlyCurrent(item) {
  if (item.isCurrent === true || item.current === true || item.status === "current") return true;
  return Object.values(item.localized || {}).some((entry) =>
    /\b(present|current|ongoing|heute|gegenwart)\b|حتى الآن|حالياً/iu.test(entry.period || "")
  );
}

function industryApplicabilityAnswer(model, language, requestedIndustries) {
  const evidence = [];
  const sections = [];
  const industryName = (id) => ({
    defense: { en: "defense", de: "Verteidigung", ar: "الدفاع" },
    aerospace: { en: "aerospace", de: "Luft- und Raumfahrt", ar: "الطيران والفضاء" },
    medical: { en: "medical and healthcare", de: "Medizin und Gesundheitswesen", ar: "الطب والرعاية الصحية" },
    devops: { en: "DevOps and cloud", de: "DevOps und Cloud", ar: "DevOps والسحابة" },
    cybersecurity: { en: "cybersecurity", de: "Cybersicherheit", ar: "الأمن السيبراني" },
    ai: { en: "AI", de: "KI", ar: "الذكاء الاصطناعي" }
  }[id]?.[language] || id);
  const directIndustryIds = new Set((model.industries || []).map((industry) => industry.id));

  for (const industry of requestedIndustries) {
    const id = industry.id;
    const guidance = INDUSTRY_GUIDANCE[id];
    if (!guidance) continue;
    const relevantSkills = (model.skills || []).filter((skill) => {
      const searchable = normalize(`${skill.id} ${Object.values(skill.names || {}).join(" ")}`);
      return guidance.skills.some((term) => searchable.includes(normalize(term)));
    });
    const relevantSkillIds = new Set(relevantSkills.map((skill) => skill.id));
    const relevantProjects = (model.projects || []).filter((project) =>
      (project.skillIds || []).some((skillId) => relevantSkillIds.has(skillId)) ||
      (project.industryIds || []).some((industryId) => normalize(industryId).includes(normalize(id)))
    );
    const relevantProjectIds = new Set(relevantProjects.map((project) => project.id));
    const relevantEmployment = (model.employment || []).filter((item) =>
      relevantProjectIds.has(item.projectId) ||
      (item.industryIds || []).some((industryId) => normalize(industryId).includes(normalize(id)))
    );
    const name = industryName(id);
    const skillLabels = relevantSkills.map((skill) => skill.names?.[language] || skill.names?.en).filter(Boolean);
    const projectLabels = relevantProjects.map((project) => project.localized?.[language]?.title || project.slug);
    const directlyDocumented = directIndustryIds.has(`industry:${id}`) ||
      relevantProjects.some((project) => (project.industryIds || []).includes(`industry:${id}`)) ||
      relevantEmployment.some((item) => (item.industryIds || []).includes(`industry:${id}`));
    const details = language === "en"
      ? [
        directlyDocumented
          ? `Documented ${name} experience: ${projectLabels.join(", ") || "see the linked employment evidence"}.`
          : `The résumé does not document employment in ${name}; this is a transferability assessment, not a claim of prior industry experience.`,
        `Relevant documented skills: ${skillLabels.join(", ") || "no direct skill match was identified"}.`,
        projectLabels.length ? `Related documented projects: ${projectLabels.join(", ")}.` : "",
        `Potential applications: ${guidance.applications.en}.`,
        `Potential roles to explore: ${guidance.roles.en}.`,
        "Evidence alignment is limited to the listed résumé overlap. A role-specific suitability estimate or skills gap cannot be established without the job requirements."
      ]
      : language === "de"
        ? [
          directlyDocumented
            ? `Dokumentierte Erfahrung in ${name}: ${projectLabels.join(", ") || "siehe verknüpfte Beschäftigungsnachweise"}.`
            : `Der Lebenslauf dokumentiert keine Beschäftigung in ${name}; dies ist eine Einschätzung der Übertragbarkeit und kein Nachweis früherer Branchenerfahrung.`,
          `Relevante dokumentierte Kompetenzen: ${skillLabels.join(", ") || "keine direkte Kompetenzübereinstimmung festgestellt"}.`,
          projectLabels.length ? `Verwandte dokumentierte Projekte: ${projectLabels.join(", ")}.` : "",
          `Mögliche Anwendungsbereiche: ${guidance.applications.de}.`,
          `Mögliche Rollen: ${guidance.roles.de}.`,
          "Die Übereinstimmung beschränkt sich auf die genannten Lebenslaufbelege. Eine rollenspezifische Eignung oder Kompetenzlücke lässt sich ohne Stellenanforderungen nicht bestimmen."
        ]
        : [
          directlyDocumented
            ? `الخبرة الموثقة في ${name}: ${projectLabels.join("، ") || "راجع أدلة العمل المرتبطة"}.`
            : `لا توثق السيرة الذاتية عملاً في مجال ${name}؛ هذا تقييم لقابلية نقل المهارات وليس ادعاءً بخبرة سابقة في المجال.`,
          `المهارات الموثقة ذات الصلة: ${skillLabels.join("، ") || "لم يُحدّد تطابق مباشر للمهارات"}.`,
          projectLabels.length ? `المشاريع الموثقة ذات الصلة: ${projectLabels.join("، ")}.` : "",
          `تطبيقات محتملة: ${guidance.applications.ar}.`,
          `أدوار محتملة للاستكشاف: ${guidance.roles.ar}.`,
          "يقتصر التوافق على الأدلة المذكورة في السيرة الذاتية. ولا يمكن تقدير الملاءمة لوظيفة محددة أو فجوات المهارات دون متطلبات الوظيفة."
        ];
    sections.push(details.filter(Boolean).join("\n"));
    evidence.push(
      ...relevantSkills.map((skill) => ({ ...skill, title: skill.names?.[language] || skill.names?.en, type: "skill" })),
      ...relevantProjects.map((project) => ({ ...displayProject(project, language), type: "project" })),
      ...relevantEmployment.map((item) => ({ ...formatEmployment(item, language), type: "employment" }))
    );
  }
  return { answer: sections.join("\n\n"), evidence: sortAndUnique(evidence) };
}

function responseForSingle(model, config, question, requestedLanguage = "en") {
  const language = languageOf(question, requestedLanguage);
  const text = TEXT[language];
  const intent = classify(question, model, config, language);
  const documents = makeDocuments(model, config, language);
  const parts = clausesFor(question);
  let ranked = bm25(documents, expandTerms(question, config, language), question)
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || a.id.localeCompare(b.id));
  if (parts.operator) {
    const clauseMatches = parts.clauses.map((clause) =>
      new Set(bm25(documents, expandTerms(clause, config, language), clause)
        .filter((item) => item.score > 0).map((item) => item.id))
    );
    ranked = ranked.filter((item) => parts.operator === "AND"
      ? clauseMatches.every((set) => set.has(item.id))
      : clauseMatches.some((set) => set.has(item.id)));
  }

  const projects = model.projects || [];
  const employment = model.employment || [];
  let answer = "";
  let evidence = [];
  let explicitLinks = [];
  const selectProjects = (filter) => sortAndUnique(projects.filter(filter).map((project) => ({
    ...displayProject(project, language), type: "project", categoryIds: project.categoryIds || []
  })));
  const selectEmployment = (filter) => sortAndUnique(employment.filter(filter).map((item) => ({
    ...formatEmployment(item, language), type: "employment"
  })));
  const namedProjectIds = new Set(intent.projects.map((project) => project.id));
  const companyMatches = (row) => !(intent.companyTokens || []).length ||
    intent.companyTokens.some((token) => hasPhrase(row.company, token));





  if (intent.intent === "first-employment") {

    const first = selectEmployment(() => true)
      .filter(item => item.start !== null)
      .sort((a, b) => a.start - b.start)[0];

    if (first) {
      answer = language === "en"
        ? `Mr. Shah's earliest documented professional position was ${first.role} at ${first.company} (${first.period}).`
        : language === "de"
          ? `Die früheste dokumentierte berufliche Position von Herrn Shah war ${first.role} bei ${first.company} (${first.period}).`
          : `أقدم منصب مهني موثق للسيد شاه هو ${first.role} لدى ${first.company} (${first.period}).`;

      evidence = [first];
    } else {
      answer = UNKNOWN[language];
    }

  }

  if (intent.intent === "employment-start-date" || intent.intent === "employment-end-date") {
    const isStartDate = intent.intent === "employment-start-date";
    const selected = employment.filter((item) => companyMatches(formatEmployment(item, language)));
    const label = isStartDate
      ? language === "en" ? "Documented employment start dates:"
        : language === "de" ? "Dokumentierte Beschäftigungsbeginne:" : "تواريخ بدء العمل الموثقة:"
      : language === "en" ? "Documented employment end dates:"
        : language === "de" ? "Dokumentierte Beschäftigungsenden:" : "تواريخ انتهاء العمل الموثقة:";
    const notRecorded = language === "en" ? "not documented"
      : language === "de" ? "nicht dokumentiert" : "غير موثق";
    const rows = selected.map((item) => {
      const row = formatEmployment(item, language);
      const date = monthYear(isStartDate ? item.startDate : item.endDate, language) || notRecorded;
      return `• ${row.company} — ${row.role}: ${date}`;
    });
    answer = rows.length ? `${label}\n${rows.join("\n")}` : UNKNOWN[language];
    evidence = selected.map((item) => ({ ...formatEmployment(item, language), type: "employment" }));
  } else if (intent.intent === "current-employer") {
    const current = employment.filter(isExplicitlyCurrent).map((item) => formatEmployment(item, language));
    if (current.length) {
      answer = text.employers(current.map((item) => `• ${item.company} — ${item.role} (${item.period})`));
      evidence = current;
    } else answer = CURRENT_EMPLOYMENT_UNKNOWN[language];
  } else if (intent.intent === "previous-employer") {
    const current = employment.filter(isExplicitlyCurrent);
    const currentStart = Math.min(...current.map((item) => monthValue(item.startDate, "start")).filter(Number.isFinite));
    const previous = Number.isFinite(currentStart)
      ? employment.filter((item) => monthValue(item.endDate, "end") !== null && monthValue(item.endDate, "end") < currentStart)
        .sort((a, b) => monthValue(b.endDate, "end") - monthValue(a.endDate, "end"))[0]
      : null;
    if (previous) {
      const row = formatEmployment(previous, language);
      answer = `• ${row.company} — ${row.role} (${row.period})`;
      evidence = [row];
    } else answer = CURRENT_EMPLOYMENT_UNKNOWN[language];
  } else if (intent.intent === "employment-history" || intent.intent === "role-history") {
    const ordered = selectEmployment(() => true).sort((a, b) => (a.start ?? Infinity) - (b.start ?? Infinity));
    const rows = intent.intent === "role-history"
      ? [...new Set(ordered.map((item) => item.role))].map((role) => `• ${role}`)
      : ordered.map((item) => `• ${item.company} — ${item.role} (${item.period})`);
    answer = rows.length
      ? (intent.intent === "role-history" ? text.jobTitles(rows) : text.employers(rows))
      : UNKNOWN[language];
    evidence = ordered;
  } else if (intent.intent === "career-progression") {
    const ordered = selectEmployment(() => true).sort((a, b) => (a.start ?? Infinity) - (b.start ?? Infinity));
    answer = ordered.length
      ? language === "en"
        ? `Chronological sequence of documented positions (titles only; no unrecorded promotion or seniority is inferred):\n${ordered.map((item) => `• ${item.role} — ${item.company} (${item.period})`).join("\n")}`
        : language === "de"
          ? `Chronologische Folge der dokumentierten Positionen (nur Titel; nicht belegte Beförderungen oder Hierarchiestufen werden nicht abgeleitet):\n${ordered.map((item) => `• ${item.role} — ${item.company} (${item.period})`).join("\n")}`
          : `التسلسل الزمني للمناصب الموثقة (المسميات فقط؛ لا نستنتج ترقية أو مستوى وظيفياً غير موثق):\n${ordered.map((item) => `• ${item.role} — ${item.company} (${item.period})`).join("\n")}`
      : UNKNOWN[language];
    evidence = ordered;
  } else if (intent.intent === "professional-experience") {
    const rows = selectEmployment(() => true).filter((item) => item.start !== null && Number.isFinite(item.end))
      .sort((a, b) => a.start - b.start);
    const currentMonth = new Date().getUTCFullYear() * 12 + new Date().getUTCMonth() + 1;
    const intervals = rows.map((item) => [item.start, Math.min(item.end, currentMonth)]);
    const merged = [];
    for (const interval of intervals) {
      const previous = merged.at(-1);
      if (previous && interval[0] <= previous[1] + 1) previous[1] = Math.max(previous[1], interval[1]);
      else merged.push([...interval]);
    }
    const months = merged.reduce((total, [start, end]) => total + Math.max(0, end - start + 1), 0);
    if (months) {
      const years = Math.floor(months / 12);
      const remainder = months % 12;
      const futureDatesCapped = rows.some((item) => item.end > currentMonth);
      answer = language === "en"
        ? `The dated résumé records cover approximately ${years} years and ${remainder} months of non-overlapping professional employment through the current month${futureDatesCapped ? "; future-dated record endpoints were capped at the current month" : ""}. This is a timeline calculation, not confirmation of current employment.`
        : language === "de"
          ? `Die datierten Lebenslaufeinträge umfassen ungefähr ${years} Jahre und ${remainder} Monate nicht überlappende Berufstätigkeit bis zum aktuellen Monat${futureDatesCapped ? "; zukünftige Enddaten wurden auf den aktuellen Monat begrenzt" : ""}. Diese Zeitraumberechnung bestätigt keine aktuelle Beschäftigung.`
          : `تغطي سجلات السيرة الذاتية المؤرخة نحو ${years} سنة و${remainder} شهراً من العمل المهني غير المتداخل حتى الشهر الحالي${futureDatesCapped ? "؛ وقد حُدّدت تواريخ الانتهاء المستقبلية عند الشهر الحالي" : ""}. هذا حساب زمني ولا يؤكد استمرار العمل حالياً.`;
      evidence = rows;
    } else answer = UNKNOWN[language];
  } else if (intent.intent === "technology-proficiency" || intent.intent === "technology-experience-duration") {
    const skillNames = intent.skills.map((skill) => skill.names?.[language] || skill.names?.en).filter(Boolean);
    const hasLevel = intent.skills.some((skill) => skill.proficiency || skill.level);
    const hasDuration = intent.skills.some((skill) => skill.duration || skill.yearsOfExperience);
    if (intent.intent === "technology-proficiency" && hasLevel) {
      answer = text.found(intent.skills.map((skill) => `• ${skill.names?.[language] || skill.names?.en}: ${skill.proficiency?.[language] || skill.level}`));
    } else if (intent.intent === "technology-experience-duration" && hasDuration) {
      answer = text.found(intent.skills.map((skill) => `• ${skill.names?.[language] || skill.names?.en}: ${skill.duration || skill.yearsOfExperience}`));
    } else {
      answer = language === "en"
        ? `${skillNames.join(", ") || "The requested technology"} ${skillNames.length === 1 ? "is" : "are"} listed, but the résumé does not document a proficiency level or technology-specific duration.`
        : language === "de"
          ? `${skillNames.join(", ") || "Die angefragte Technologie"} ${skillNames.length === 1 ? "ist" : "sind"} aufgeführt, aber der Lebenslauf dokumentiert weder ein Kompetenzniveau noch eine technologiespezifische Dauer.`
          : `${skillNames.join("، ") || "التقنية المطلوبة"} مدرجة، لكن السيرة الذاتية لا توثق مستوى الإتقان أو مدة استخدام هذه التقنية تحديداً.`;
    }
    evidence = intent.skills;
  } else if (intent.intentCategory === "industry-applicability") {
    const applicable = industryApplicabilityAnswer(model, language, intent.industries || extractIndustries(question, model));
    answer = applicable.answer || UNKNOWN[language];
    evidence = applicable.evidence;
  } else if (intent.intent === "production-deployment-experience") {
    const matches = ranked.filter((item) => item.type === "project" &&
      /\b(production|deployed|deployment|live system|released)\b/iu.test(`${item.body} ${item.searchText}`));
    answer = matches.length
      ? text.found(matches.map((item) => `• ${documentSummary(item)}`))
      : language === "en"
        ? "The supplied records do not establish production deployment for the technology or project asked about."
        : language === "de"
          ? "Die bereitgestellten Unterlagen belegen keinen Produktionseinsatz für die angefragte Technologie oder das Projekt."
          : "لا تثبت السجلات المقدمة نشر التقنية أو المشروع المطلوب في بيئة إنتاج.";
    evidence = matches;
  }

  if (intent.intent === "count-projects") {
    const unique = new Set(projects.map((item) => item.id));
    answer = text.projects(unique.size);
    evidence = projects.map((item) => ({ id: item.id, title: item.localized?.[language]?.title, href: `/${language}/projects/${item.slug}/`, sourceReferences: item.sourceReferences }));
  } else if (intent.intent === "ai-experience") {
    const aiCategories = [
      "project-category:artificial-intelligence",
      "project-category:machine-learning",
      "project-category:generative-ai"
    ];
    const matches = selectProjects((project) =>
      (project.categoryIds || []).some((id) => aiCategories.includes(id))
    );
    answer = matches.length
      ? `${text.ai(matches.length)}\n${matches.map((item) => `• ${item.title} — ${item.company}`).join("\n")}`
      : UNKNOWN[language];
    evidence = matches;
  } else if (intent.intent === "leadership-qualities") {
    const leadershipIds = ["skill-category:test-management-leadership", "skill:team-leadership"];
    const list = leadershipIds.map((id) => documents.find((item) => item.id === id)).filter(Boolean);
    answer = list.length ? text.found(list.map((item) => `• ${documentSummary(item)}`)) : UNKNOWN[language];
    evidence = list;
  } else if (["leadership-experience", "team-management-experience", "technical-leadership", "project-leadership"].includes(intent.intent)) {
    const skill = (model.skills || []).find((item) => item.id === "skill:team-leadership");
    const role = employment.find((item) =>
      Object.values(item.localized || {}).some((entry) => /manager|leiter|مدير/iu.test(entry.role || ""))
    );
    if (skill && role) {
      const skillName = skill.names?.[language] || skill.names?.en;
      const roleRow = formatEmployment(role, language);
      answer = language === "en"
        ? `Mr. Shah's résumé lists ${skillName} and documents his ${roleRow.role} role at ${roleRow.company} (${roleRow.period}). Team size is not stated.`
        : language === "de"
          ? `Im Lebenslauf von Herrn Shah sind ${skillName} und seine Position als ${roleRow.role} bei ${roleRow.company} (${roleRow.period}) dokumentiert. Teamgröße unklar.`
          : `يوثق ملف السيد شاه مهارة ${skillName} ومنصبه ${roleRow.role} لدى ${roleRow.company} (${roleRow.period}). ولا يذكر حجم الفريق.`;
      evidence = [
        { ...skill, title: skillName, href: linkFor({ ...skill, type: "skill" }, language) },
        { ...roleRow, type: "employment" }
      ];
    } else {
      answer = UNKNOWN[language];
    }
  } else if (intent.intent === "initiative-experience") {
    const list = ranked.filter((item) => /initiati|eigeninitiative|مبادرة/iu.test(item.searchText)).slice(0, 4);
    answer = list.length ? text.found(list.map((item) => `• ${documentSummary(item)}`)) : UNKNOWN[language];
    evidence = list;
  } else if (intent.intent === "keyword-search") {
    const list = ranked.slice(0, 4);
    answer = list.length ? text.found(list.map((item) => `• ${documentSummary(item)}`)) : UNKNOWN[language];
    evidence = list;
  } else if ([
    "count-ai-projects", "count-ml-projects", "count-genai-projects",
    "count-automation-projects", "count-rpa-projects"
  ].includes(intent.intent)) {
    const category = intent.intent === "count-ai-projects"
      ? ["artificial-intelligence", "machine-learning", "generative-ai"].map((id) => `project-category:${id}`)
      : intent.intent === "count-ml-projects" ? ["project-category:machine-learning"]
        : intent.intent === "count-genai-projects" ? ["project-category:generative-ai"]
          : intent.intent === "count-rpa-projects" ? ["project-category:rpa"] : ["project-category:automation"];
    const matches = selectProjects((project) => category.some((id) => (project.categoryIds || []).includes(id)));
    const countText = {
      "count-ai-projects": text.ai,
      "count-ml-projects": text.machineLearning,
      "count-genai-projects": text.generativeAi,
      "count-rpa-projects": text.rpa,
      "count-automation-projects": text.automation
    }[intent.intent];
    answer = countText(matches.length);
    evidence = matches.map((item) => ({ id: item.id, title: item.title, href: item.href, sourceReferences: item.sourceReferences }));
    if (!matches.length) evidence = projects.map((item) => ({
      id: item.id, title: item.localized?.[language]?.title || item.slug,
      href: `/${language}/projects/${item.slug}/`, sourceReferences: item.sourceReferences
    }));
  } else if (intent.intent === "employer-at-year") {
    const year = intent.years[0];
    const yearStart = year * 12 + 1;
    const yearEnd = year * 12 + 12;
    const matches = selectEmployment((item) => {
      const start = monthValue(item.startDate, "start");
      const end = item.endDate ? monthValue(item.endDate, "end") : Number.POSITIVE_INFINITY;
      return companyMatches(formatEmployment(item, language)) && start !== null && start <= yearEnd && end >= yearStart;
    });
    const unknownDates = employment.some((item) => !item.startDate || item.datePrecision !== "month");
    if (matches.length) {
      answer = `${text.employerYear(year)}\n${matches.map((row) => `• ${row.company} — ${row.role} (${row.period})`).join("\n")}`;
      const overlaps = matches.length > 1 && matches.some((a, index) => matches.slice(index + 1).some((b) => a.start <= b.end && b.start <= a.end));
      if (overlaps) {
        const coarseDates = matches.some((item) => item.precision !== "month");
        answer += `\n${coarseDates ? text.incompleteDates : text.overlapNote}`;
      }
      if (unknownDates) answer += `\n${text.incompleteDates}`;
    } else answer = unknownDates ? `${UNKNOWN[language]} ${text.incompleteDates}` : UNKNOWN[language];
    evidence = matches;
  } else if (intent.intent === "employment-range") {
    const [from, to] = intent.years;
    const low = from * 12 + 1;
    const high = to * 12 + 12;
    const matches = selectEmployment((item) => {
      const start = monthValue(item.startDate, "start");
      const end = item.endDate ? monthValue(item.endDate, "end") : Number.POSITIVE_INFINITY;
      return companyMatches(formatEmployment(item, language)) && start !== null && start <= high && end >= low;
    });
    answer = matches.length
      ? `${text.range(from, to)}\n${matches.map((row) => `• ${row.company} — ${row.role} (${row.period})`).join("\n")}`
      : UNKNOWN[language];
    if (employment.some((item) => !item.startDate || item.datePrecision !== "month")) answer += `\n${text.incompleteDates}`;
    evidence = matches;
  } else if (intent.intent === "employment-overlap") {
    const year = intent.years[0];
    const rows = employment.map((item) => formatEmployment(item, language)).filter((item) => item.start !== null);
    const overlaps = [];
    for (let i = 0; i < rows.length; i += 1) {
      for (let j = i + 1; j < rows.length; j += 1) {
        const start = Math.max(rows[i].start, rows[j].start);
        const end = Math.min(rows[i].end, rows[j].end);
        const inYear = year === undefined || (start <= year * 12 + 12 && end >= year * 12 + 1);
        if (start <= end && inYear) overlaps.push([rows[i], rows[j], start, end]);
      }
    }
    const coarseDates = overlaps.some(([a, b]) => a.precision !== "month" || b.precision !== "month");
    answer = overlaps.length
      ? `${text.overlap(overlaps.map(([a, b, start, end]) => {
        const month = (value) => `${Math.floor((value - 1) / 12)}-${String(((value - 1) % 12) + 1).padStart(2, "0")}`;
        const year = (value) => String(Math.floor((value - 1) / 12));
        const interval = a.precision === "month" && b.precision === "month"
          ? `${month(start)}${start === end ? "" : `–${month(end)}`}`
          : `${year(start)}${year(start) === year(end) ? "" : `–${year(end)}`}`;
        return `• ${a.company} / ${b.company} (${interval})`;
      }))}\n${coarseDates ? text.incompleteDates : text.overlapNote}`
      : text.noOverlap;
    evidence = overlaps.flatMap(([a, b]) => [a, b]);
  } else if (intent.intent === "latest-employment") {
    const latest = selectEmployment((item) => item.startDate).sort((a, b) => b.start - a.start)[0];
    if (latest) {
      answer = text.latest(latest);
      evidence = [latest];
    } else answer = UNKNOWN[language];
  } else if (intent.intent === "employment-duration") {
    const matches = selectEmployment((item) => companyMatches(formatEmployment(item, language)));
    const now = new Date();
    const currentMonth = now.getUTCFullYear() * 12 + now.getUTCMonth() + 1;
    const durationRows = matches.map((item) => {
      if (item.start === null || item.end === null) return `• ${item.company} — ${item.role}: ${UNKNOWN[language]}`;
      const ongoing = item.end === Number.POSITIVE_INFINITY;
      const elapsed = Math.max(0, (ongoing ? currentMonth : item.end) - item.start + 1);
      const years = Math.floor(elapsed / 12);
      const months = elapsed % 12;
      const yearPrecision = item.precision !== "month";
      const length = language === "en" ? `${yearPrecision ? `about ${Math.floor(elapsed / 12)} years` : `${years} years, ${months} months`}${ongoing ? " to date" : ""}`
        : language === "de" ? `${yearPrecision ? `ungefähr ${Math.floor(elapsed / 12)} Jahre` : `${years} Jahre, ${months} Monate`}${ongoing ? " bis heute" : ""}`
          : `${yearPrecision ? `نحو ${Math.floor(elapsed / 12)} سنة` : `${years} سنة و${months} شهر`}${ongoing ? " حتى الآن" : ""}`;
      return `• ${item.company} — ${item.role}: ${length} (${item.period})`;
    });
    answer = durationRows.length ? text.durations(durationRows) : UNKNOWN[language];
    if (matches.some((item) => item.precision === "unknown")) answer += `\n${text.incompleteDates}`;
    evidence = matches;
  } else if (intent.intent === "employment-gaps") {
    const records = employment.map((item) => ({ ...formatEmployment(item, language), precision: item.datePrecision }))
      .filter((item) => item.start !== null)
      .sort((a, b) => a.start - b.start);
    const gaps = [];
    let previous = null;
    for (const current of records) {
      if (previous && previous.precision === "month" && current.precision === "month" &&
          previous.end !== Number.POSITIVE_INFINITY && current.start > previous.end + 1) {
        const start = previous.end + 1;
        const end = current.start - 1;
        const fmt = (value) => `${Math.floor((value - 1) / 12)}-${String(((value - 1) % 12) + 1).padStart(2, "0")}`;
        gaps.push({ start, end, before: previous, after: current, label: `${fmt(start)}${start === end ? "" : `–${fmt(end)}`}` });
      }
      if (!previous || current.end > previous.end) previous = current;
    }
    if (intent.years.length) {
      const year = intent.years[0];
      for (let index = gaps.length - 1; index >= 0; index -= 1) {
        if (gaps[index].end < year * 12 + 1 || gaps[index].start > year * 12 + 12) gaps.splice(index, 1);
      }
    }
    answer = gaps.length ? text.gaps(gaps.map((gap) => `• ${gap.label}: ${gap.before.company} → ${gap.after.company}`)) : text.noGaps;
    if (employment.some((item) => !item.startDate || item.datePrecision !== "month")) answer += `\n${text.incompleteDates}`;
    evidence = gaps.flatMap((gap) => [gap.before, gap.after]);
  } else if (intent.intent === "employer-list") {
    const matches = selectEmployment(() => true);
    answer = matches.length ? text.employers(matches.map((item) => `• ${item.company} — ${item.role} (${item.period})`)) : UNKNOWN[language];
    evidence = matches;
  } else if (intent.intent === "job-titles") {
    const matches = selectEmployment(() => true);
    const roles = [...new Set(matches.map((item) => item.role))];
    answer = roles.length ? text.jobTitles(roles.map((role) => `• ${role}`)) : UNKNOWN[language];
    evidence = matches;
  } else if (intent.intent === "employer-search") {
    const matches = selectEmployment((item) => companyMatches(formatEmployment(item, language)));
    answer = matches.length ? text.employers(matches.map((item) => `• ${item.company} — ${item.role} (${item.period})`)) : UNKNOWN[language];
    evidence = matches;
  } else if ([
    "projects-by-technology", "skill-search", "python-experience", "fastapi-experience"
  ].includes(intent.intent)) {
    const skills = intent.skills.length ? intent.skills : (model.skills || []).filter((skill) => {
      const names = Object.values(skill.names || {});
      return names.some((name) => hasPhrase(question, name));
    });
    const skillIds = new Set(skills.map((skill) => skill.id));
    const matches = selectProjects((project) =>
      project.skillIds?.some((id) => skillIds.has(id)) ||
      (intent.projects.length && namedProjectIds.has(project.id))
    );
    const name = skills.map((skill) => skill.names?.[language] || skill.names?.en).filter(Boolean).join(", ");
    if (matches.length || skills.length) {
      answer = text.technology(name || (language === "en" ? "That skill" : language === "de" ? "Diese Kompetenz" : "هذه المهارة"), matches);
      if (/\b(how many years|years of experience|duration of experience|seit wann)\b|سنوات.{0,15}خبرة/iu.test(normalize(question))) {
        answer += language === "en"
          ? "\nThe résumé does not document a technology-specific number of years."
          : language === "de"
            ? "\nDer Lebenslauf dokumentiert keine technologiespezifische Anzahl von Jahren."
            : "\nلا توثق السيرة الذاتية عدداً محدداً من سنوات الخبرة بهذه التقنية.";
      }
      if (/\b(production|in production|production-ready|prod)\b|produktivbetrieb/iu.test(normalize(question))) {
        answer += language === "en"
          ? "\nThe retrieved résumé records do not establish production deployment."
          : language === "de"
            ? "\nDie abgerufenen Lebenslaufeinträge belegen keinen Produktionseinsatz."
            : "\nلا تثبت سجلات السيرة الذاتية المسترجعة النشر في بيئة إنتاج.";
      }
      evidence = [...skills.map((skill) => ({ id: skill.id, title: skill.names?.[language] || skill.names?.en, href: language === "en" ? "/#profile" : `/${language}/#profile`, sourceReferences: skill.sourceReferences })), ...matches];
    }
  } else if (intent.intent === "projects-by-industry") {
    const matches = selectProjects((project) => (project.industryIds || []).includes("industry:automotive"));
    answer = text.found(matches.map((item) => `• ${item.title} — ${item.company} (${item.period})`));
    evidence = matches;
  } else if (intent.intent === "projects-by-role") {
    const matches = selectProjects((project) => namedProjectIds.has(project.id) || intent.skills.some((skill) => project.skillIds?.includes(skill.id)));
    answer = matches.length ? text.found(matches.map((item) => `• ${item.title} — ${item.role}`)) : "";
    evidence = matches;
  } else if (intent.intent === "projects-by-company") {
    const matches = selectProjects((project) => namedProjectIds.has(project.id) ||
      Object.values(project.localized || {}).some((entry) => [entry.company, entry.client].some((name) =>
        name && (hasPhrase(question, name) || (intent.companyTokens || []).some((token) => hasPhrase(name, token)))
      )));
    answer = matches.length ? text.found(matches.map((item) => `• ${item.title} — ${item.company}`)) : "";
    evidence = matches;
  } else if (intent.intent === "projects-by-year") {
    const year = intent.years[0];
    const matches = selectProjects((project) => {
      const start = monthValue(project.startDate, "start");
      const end = project.endDate ? monthValue(project.endDate, "end") : Number.POSITIVE_INFINITY;
      return (start !== null && start <= year * 12 + 12 && end >= year * 12 + 1) || namedProjectIds.has(project.id);
    });
    answer = matches.length ? text.found(matches.map((item) => `• ${item.title} — ${item.period}`)) : UNKNOWN[language];
    evidence = matches;
  } else if (intent.intent === "project-details") {
    const matches = selectProjects((project) => namedProjectIds.has(project.id));
    answer = matches.length ? text.found(matches.map((item) => `• ${item.title} — ${item.overview}`)) : "";
    evidence = matches;
  } else if (intent.intent === "certification-date") {
    const certifications = documents.filter((item) => item.type === "certification");
    const relevant = certifications.filter((item) =>
      ranked.some((hit) => hit.id === item.id) || item.titleAliases.some((title) => hasPhrase(question, title))
    );
    const selected = relevant.length ? relevant : certifications;
    answer = selected.length
      ? text.certificationDateUnknown(selected.map((item) => `• ${item.title}`))
      : UNKNOWN[language];
    evidence = selected;
  } else if (intent.intent === "certification-search" || intent.intent === "education-search") {
    const wantedTypes = intent.intent === "certification-search"
      ? ["certification"]
      : /\b(qualifications?|academic background)\b|المؤهلات|qualifikationen/iu.test(normalize(question))
        ? ["education", "certification"]
        : ["education"];
    const matches = documents.filter((item) => wantedTypes.includes(item.type) && (
      intent.intent === "education-search" || ranked.some((hit) => hit.id === item.id) || item.titleAliases.some((title) => hasPhrase(question, title))
    ));
    const selected = matches.length ? matches : documents.filter((item) => wantedTypes.includes(item.type));
    answer = selected.length
      ? text.qualifications(selected.map((item) => `• ${documentSummary(item, 350)}`))
      : UNKNOWN[language];
    evidence = selected;
  }

  if (!answer) {
    const candidates = intent.concepts.has("leadership")
      ? ranked.filter((item) => item.type === "skill" || item.type === "skill-category")
      : ranked;
    const list = candidates.slice(0, 4);
    if (list.length) {
      answer = text.found(list.map((item) => `• ${documentSummary(item)}`));
      evidence = list;
    } else answer = UNKNOWN[language];
  }






  const normalizedEvidence = evidence.map((item) => ({
    id: item.id,
    title: item.title || item.localized?.[language]?.title || item.localized?.[language]?.company || item.id,
    href: item.href || linkFor(item, language),
    sourceReferences: item.sourceReferences || model.sourceReferences || []
  }));
  const seenLinks = new Set();
  explicitLinks = normalizedEvidence.filter((item) => item.href && !seenLinks.has(item.href) && seenLinks.add(item.href))
    .slice(0, 4).map(({ title, href }) => ({ label: title, href }));
  const cv = {
    en: ["One-page Résumé (PDF)", "/resume-data/pdf/Tajammul_Shah_1P_Resume_EN.pdf"],
    de: ["Einseitiges Résumé (PDF)", "/resume-data/pdf/Tajammul_Shah_1P_Resume_DE.pdf"],
    ar: ["السيرة الذاتية من صفحة واحدة (PDF)", "/resume-data/pdf/Tajammul_Shah_1P_Resume_AR.pdf"]
  }[language];
  explicitLinks.push({ label: cv[0], href: cv[1] });
  return {
    language,
    answer,
    links: explicitLinks,
    evidence: normalizedEvidence.slice(0, 8),
    intent: intent.intent,
    confidence: intent.confidence,
    intents: intent.intents,
    intentCategory: intent.intentCategory,
    intentCategories: intent.intentCategories,
    confidenceBand: intent.confidenceBand,
    intentRegistryVersion: INTENT_REGISTRY_VERSION,
    contextUsed: intent.contextUsed,
    entities: intent.entities,
    mode: "search",
    ambiguous: Boolean(intent.ambiguous && ranked.length > 0),
    context: ranked.slice(0, 3).map((item) => ({
      id: item.id, title: item.title, type: item.type,
      text: normalize(item.body) === normalize(item.title) ? "" : item.body.slice(0, 1800),
      href: item.href
    }))
  };
}

function responseFor(model, config, question, requestedLanguage = "en", history = []) {
  const effectiveQuestion = contextualizeFollowup(question, model, config, history);
  const classification = classify(question, model, config, requestedLanguage, history);
  const language = languageOf(question, requestedLanguage);
  const base = responseForSingle(model, config, effectiveQuestion, language);
  const industries = classification.entities.industries;
  const clauses = splitQuestionClauses(effectiveQuestion);

  if (classification.intents.length < 2 || industries.length || clauses.length < 2) {
    return {
      ...base,
      intents: classification.intents,
      intentCategory: classification.intentCategory,
      intentCategories: classification.intentCategories,
      confidenceBand: classification.confidenceBand,
      intentRegistryVersion: INTENT_REGISTRY_VERSION,
      contextUsed: classification.contextUsed,
      entities: classification.entities
    };
  }

  const responses = [];
  const seenIntents = new Set();
  for (const clause of clauses) {
    const match = classifySingle(clause, model, config, language);
    if (!INTENT_BY_ID.has(match.intent) || seenIntents.has(match.intent)) continue;
    seenIntents.add(match.intent);
    responses.push(responseForSingle(model, config, clause, language));
  }
  if (responses.length < 2) {
    return {
      ...base,
      intents: classification.intents,
      intentCategory: classification.intentCategory,
      intentCategories: classification.intentCategories,
      confidenceBand: classification.confidenceBand,
      intentRegistryVersion: INTENT_REGISTRY_VERSION,
      contextUsed: classification.contextUsed,
      entities: classification.entities
    };
  }

  const evidence = [...new Map(responses.flatMap((result) => result.evidence).map((item) => [item.id, item])).values()];
  const links = [...new Map(responses.flatMap((result) => result.links).map((item) => [item.href, item])).values()].slice(0, 8);
  return {
    ...base,
    answer: responses.map((result) => result.answer).filter(Boolean).join("\n\n"),
    links,
    evidence: evidence.slice(0, 8),
    intent: classification.intent,
    confidence: Math.min(...responses.map((result) => result.confidence)),
    intents: classification.intents,
    intentCategory: classification.intentCategory,
    intentCategories: classification.intentCategories,
    confidenceBand: classification.confidenceBand,
    intentRegistryVersion: INTENT_REGISTRY_VERSION,
    contextUsed: classification.contextUsed,
    entities: classification.entities,
    ambiguous: false
  };
}

export { languageOf, normalize, responseFor, classify, makeDocuments, bm25, expandTerms, INTENT_REGISTRY, INTENT_REGISTRY_VERSION };
