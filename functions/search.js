// Default message when information is not found
// const UNKNOWN = {
//   en: "I'd be happy to help, but I couldn't find enough documented information about that in Mr.Shah's portfolio. You can explore his profile or contact him for further details.",
//   de: "Ich helfe Ihnen gerne weiter. Zu diesem Thema konnte ich jedoch keine ausreichenden Informationen im dokumentierten Profil finden. Weitere Informationen erhalten Sie über sein Profil oder direkt auf Anfrage.",
//   ar: "يسعدني مساعدتك، ولكن لم أجد معلومات موثقة كافية حول هذا الموضوع في الملف المهني لتجمّل. يمكنك استكشاف ملفه المهني أو التواصل معه للحصول على مزيد من التفاصيل."
// };





  const UNKNOWN = {
  en: "I'd be happy to help you explore this further. However, I couldn't find enough supporting information about this particular topic in Tajammul's documented professional profile. You are welcome to ask about another aspect of his experience, projects, or technical skills.",

  de: "Sehr gerne unterstütze ich Sie dabei. Zu diesem speziellen Thema konnte ich jedoch nicht genügend Informationen im dokumentierten beruflichen Profil von Tajammul finden. Sie können mich gerne zu seinen weiteren Erfahrungen, Projekten oder technischen Kompetenzen fragen.",

  ar: "يسعدني مساعدتك في استكشاف هذا الموضوع بشكل أكبر. ومع ذلك، لم أجد معلومات موثقة كافية حول هذا الجانب تحديداً في الملف المهني لتجمّل. يمكنك سؤالي عن خبراته الأخرى أو مشاريعه أو مهاراته التقنية."
};
















const TEXT = {
  en: {
  projects: (count) =>
    `Tajammul's résumé includes ${count} documented project${count === 1 ? "" : "s"}. I'd be happy to walk you through some of them.`,

  ai: (count) =>
    `${count} documented project${count === 1 ? "" : "s"} mention AI, machine learning, or generative AI.`,

  latest: (row) =>
    `According to the résumé, Tajammul's most recent documented position is ${row.role} at ${row.company} (${row.period}).`,

  employers: (rows) =>
    `Of course! Here is an overview of Tajammul's documented professional experience:\n${rows.join("\n")}`,

  jobTitles: (rows) =>
    `Certainly! These are the professional roles listed in Tajammul's résumé:\n${rows.join("\n")}`,

  technology: (name, projects) => projects.length
    ? `Absolutely! Tajammul's experience with ${name} is reflected in the following documented ${projects.length === 1 ? "project" : "projects"}:\n${projects.map(item =>
        `• ${item.title} — ${item.company} (${item.period})`
      ).join("\n")}\n\nI'd be happy to explain the responsibilities and technical contributions associated with these projects.`
    : `Certainly! ${name} is listed among Tajammul's documented skills. However, the résumé does not specify a particular project demonstrating its use.`,

  found: (records) =>
    `Of course! I found some relevant information in Tajammul's professional profile:\n${records.join("\n")}\n\nI hope this gives you a helpful starting point.`,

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
      ? `${name} ist in ${projects.length} Projekten dokumentiert:\n${projects.map((item) => `• ${item.title} — ${item.company} (${item.period})`).join("\n")}`
      : `${name} ist als Kompetenz aufgeführt; eine projektspezifische Verwendung ist nicht dokumentiert.`,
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
      ? `تقنية ${name} موثقة في ${projects.length} من المشاريع:\n${projects.map((item) => `• ${item.title} — ${item.company} (${item.period})`).join("\n")}`
      : `تقنية ${name} مدرجة ضمن المهارات الموثقة، لكن لا يوجد استخدام محدد لها في مشروع.`,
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
  const parts = String(question).split(/\s+(AND|OR|UND|ODER|و|أو)\s+/iu);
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

function findProjectMentions(model, question) {
  return (model.projects || []).filter((project) => {
    const texts = Object.values(project.localized || {}).flatMap((entry) =>
      [entry.title, entry.company, entry.client, entry.role, project.slug]
    ).filter(Boolean);
    return texts.some((text) => hasPhrase(question, text));
  });
}

function classify(question, model, config, language) {
  const concepts = matchedConcepts(question, config);
  const years = yearsIn(question);
  const skills = findSkillMentions(model, config, question);
  const projects = findProjectMentions(model, question);
  const companyTokens = mentionedCompanyTokens(model, question);
  const countRequested = concepts.has("count") || /\b(how many|total|anzahl|gesamtzahl)\b|كم عدد|إجمالي/iu.test(normalize(question));
  const employment = concepts.has("employment") || concepts.has("company") || companyTokens.length > 0;
  const projectContext = concepts.has("project") || projects.length > 0;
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
  if (concepts.has("duration") && employment) return { intent: "employment-duration", confidence: 1, concepts, years, skills, projects, companyTokens };
  if (concepts.has("latest") && employment) return { intent: "latest-employer", confidence: 1, concepts, years, skills, projects };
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
  if (concepts.has("education")) return { intent: "education-search", confidence: 1, concepts, years, skills, projects };
  if (concepts.has("role")) return { intent: "job-titles", confidence: 1, concepts, years, skills, projects };
  if (employment && /\b(list|all|previous|former|past)\b|frühere|bisherige|جميع|السابقة/iu.test(normalize(question))) {
    return { intent: "employer-list", confidence: 1, concepts, years, skills, projects };
  }
  if (concepts.has("company") || (years.length && employment)) return { intent: "employer-search", confidence: 0.95, concepts, years, skills, projects };
  if (employment || concepts.has("role") || concepts.has("leadership")) return { intent: "employment-search", confidence: 0.9, concepts, years, skills, projects };
  if (concepts.has("project")) return { intent: "project-search", confidence: 0.85, concepts, years, skills, projects };
  return { intent: "semantic-search", confidence: 0.35, concepts, years, skills, projects, ambiguous: true, language };
}

function monthValue(date, edge) {
  if (!date || !Number.isInteger(date.year)) return null;
  return date.year * 12 + (date.month || (edge === "start" ? 1 : 12));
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








function makeConversational(answer, language, intent) {
  if (!answer || answer === UNKNOWN[language]) {
    return answer;
  }

  const prefixes = {
    en: {
      default: "Of course! ",
      projects: "Certainly! ",
      employment: "I'd be happy to help. ",
      technology: "Absolutely! "
    },
    de: {
      default: "Sehr gerne! ",
      projects: "Natürlich! ",
      employment: "Gerne gebe ich Ihnen einen Überblick. ",
      technology: "Selbstverständlich! "
    },
    ar: {
      default: "بكل سرور! ",
      projects: "بالتأكيد! ",
      employment: "يسعدني أن أقدم لك نظرة عامة. ",
      technology: "بكل تأكيد! "
    }
  };

  const category =
    intent.startsWith("project") || intent.startsWith("count")
      ? "projects"
      : intent.startsWith("employment") ||
        intent.startsWith("employer")
        ? "employment"
        : intent.includes("technology") ||
          intent.includes("skill")
          ? "technology"
          : "default";

  const prefix = prefixes[language][category];

  // Avoid adding a greeting when a template already has one.
  if (/^(of course|certainly|absolutely|sehr gerne|natürlich|بكل سرور)/iu.test(answer.trim())) {
    return answer;
  }

  return prefix + answer.charAt(0).toLowerCase() + answer.slice(1);
  }










function responseFor(model, config, question, requestedLanguage = "en") {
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

  if (intent.intent === "count-projects") {
    const unique = new Set(projects.map((item) => item.id));
    answer = text.projects(unique.size);
    evidence = projects.map((item) => ({ id: item.id, title: item.localized?.[language]?.title, href: `/${language}/projects/${item.slug}/`, sourceReferences: item.sourceReferences }));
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
  } else if (intent.intent === "latest-employer") {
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
  } else if (intent.intent === "projects-by-technology" || intent.intent === "skill-search") {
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
    const wantedType = intent.intent === "certification-search" ? "certification" : "education";
    const matches = documents.filter((item) => item.type === wantedType && (
      intent.intent === "education-search" || ranked.some((hit) => hit.id === item.id) || item.titleAliases.some((title) => hasPhrase(question, title))
    ));
    const selected = matches.length ? matches : documents.filter((item) => item.type === wantedType);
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






  // ADD HERE: Make the response more conversational
  answer = makeConversational(
    answer,
    language,
    intent.intent
  );

  // Existing code continues unchanged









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
    mode: "search",
    ambiguous: Boolean(intent.ambiguous && ranked.length > 0 && ranked[0].score < 3.5),
    context: ranked.slice(0, 3).map((item) => ({
      id: item.id, title: item.title, type: item.type,
      text: normalize(item.body) === normalize(item.title) ? "" : item.body.slice(0, 1800),
      href: item.href
    }))
  };
}

export { languageOf, normalize, responseFor, classify, makeDocuments, bm25, expandTerms };
