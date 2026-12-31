import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { bm25, classify, expandTerms, makeDocuments, responseFor } from "../functions/search.js";

const root = new URL("../", import.meta.url);
const model = JSON.parse(await readFile(new URL("resume-data/canonical.json", root), "utf8"));
const synonyms = JSON.parse(await readFile(new URL("resume-data/search-synonyms.json", root), "utf8"));

function answer(question, language = "en") {
  return responseFor(model, synonyms, question, language);
}

function monthNumber(date, edge) {
  if (!date) return null;
  return date.year * 12 + (date.month || (edge === "start" ? 1 : 12));
}

function employmentInYear(year) {
  const from = year * 12 + 1;
  const through = year * 12 + 12;
  return model.employment.filter((item) => {
    const start = monthNumber(item.startDate, "start");
    const end = item.endDate ? monthNumber(item.endDate, "end") : Infinity;
    return start !== null && start <= through && end >= from;
  });
}

function overlapsInYear(year) {
  const records = model.employment.filter((item) => item.startDate);
  const from = year * 12 + 1;
  const through = year * 12 + 12;
  const overlaps = [];
  for (let index = 0; index < records.length; index += 1) {
    for (let next = index + 1; next < records.length; next += 1) {
      const start = Math.max(monthNumber(records[index].startDate, "start"), monthNumber(records[next].startDate, "start"));
      const end = Math.min(
        records[index].endDate ? monthNumber(records[index].endDate, "end") : Infinity,
        records[next].endDate ? monthNumber(records[next].endDate, "end") : Infinity
      );
      if (start <= end && start <= through && end >= from) overlaps.push([records[index], records[next]]);
    }
  }
  return overlaps;
}

test("canonical records have stable unique IDs and source references", () => {
  const all = [
    model.profile, ...model.companies, ...model.employment, ...model.projects, ...model.skills,
    ...model.education, ...model.certifications, ...model.languages
  ];
  assert.equal(new Set(all.map((record) => record.id)).size, all.length);
  assert.ok(all.every((record) => record.sourceReferences?.length));
  assert.ok(model.projects.every((project) => project.id === `project:${project.slug}`));
});

test("project total is calculated from unique canonical project IDs", () => {
  const independentlyCalculated = new Set(model.projects.map((project) => project.id)).size;
  const result = answer("How many projects has he worked on?");
  assert.equal(result.intent, "count-projects");
  assert.match(result.answer, new RegExp(String(independentlyCalculated)));
  assert.equal(new Set(result.evidence.map((item) => item.id)).size, independentlyCalculated);
  assert.equal(result.evidence.length, independentlyCalculated);
});

test("AI and automation counts use explicit canonical categories and distinct project IDs", () => {
  const aiExpected = new Set(model.projects.filter((project) =>
    project.categoryIds.some((id) => ["project-category:artificial-intelligence", "project-category:machine-learning", "project-category:generative-ai"].includes(id))
  ).map((project) => project.id)).size;
  const automationExpected = new Set(model.projects.filter((project) =>
    project.categoryIds.includes("project-category:automation")
  ).map((project) => project.id)).size;
  const mlExpected = new Set(model.projects.filter((project) =>
    project.categoryIds.includes("project-category:machine-learning")
  ).map((project) => project.id)).size;
  const rpaExpected = new Set(model.projects.filter((project) =>
    project.categoryIds.includes("project-category:rpa")
  ).map((project) => project.id)).size;
  assert.match(answer("How many AI projects has he completed?").answer, new RegExp(String(aiExpected)));
  assert.equal(answer("How many machine learning projects?", "en").intent, "count-ml-projects");
  assert.match(answer("How many machine learning projects?", "en").answer, new RegExp(String(mlExpected)));
  assert.match(answer("How many automation projects are documented?").answer, new RegExp(String(automationExpected)));
  assert.equal(answer("How many RPA projects?").intent, "count-rpa-projects");
  assert.match(answer("How many RPA projects?").answer, new RegExp(String(rpaExpected)));
  assert.doesNotMatch(answer("How many AI projects?").answer, /automation/iu);
});

test("equivalent English, German, and Arabic sentences resolve to project counts", () => {
  for (const [question, language] of [
    ["What is the total number of projects?", "en"],
    ["Wie viele Projekte sind dokumentiert?", "de"],
    ["كم عدد المشاريع الموثقة؟", "ar"]
  ]) {
    const result = answer(question, language);
    assert.equal(result.intent, "count-projects");
    assert.equal(result.language, language);
    assert.match(result.answer, new RegExp(String(model.projects.length)));
  }
});

test("employer in a year equals an independent date-range calculation", () => {
  const year = 2020;
  const expected = employmentInYear(year);
  const result = answer(`Which company was he working for in ${year}?`);
  assert.equal(result.intent, "employer-at-year");
  for (const item of expected) {
    assert.ok(result.evidence.some((record) => record.id === item.id));
    assert.ok(result.answer.includes(item.localized.en.company));
  }
  assert.equal(result.evidence.length, expected.length);
});

test("ongoing employment with a null end date remains active in future year lookups", () => {
  const ongoing = structuredClone(model);
  ongoing.employment[0].endDate = null;
  const result = responseFor(ongoing, synonyms, "Which company was he working for in 2030?", "en");
  assert.ok(result.evidence.some((item) => item.id === ongoing.employment[0].id));
  assert.ok(result.answer.includes(ongoing.employment[0].localized.en.company));
});

test("employment date ranges include every canonical period that intersects the range", () => {
  const from = 2019;
  const to = 2022;
  const expected = model.employment.filter((item) => {
    const start = monthNumber(item.startDate, "start");
    const end = item.endDate ? monthNumber(item.endDate, "end") : Infinity;
    return start !== null && start <= to * 12 + 12 && end >= from * 12 + 1;
  });
  const result = answer(`Where did he work between ${from} and ${to}?`);
  assert.equal(result.intent, "employment-range");
  assert.deepEqual(new Set(result.evidence.map((item) => item.id)), new Set(expected.map((item) => item.id)));
});

test("employment date ranges honor a named company filter", () => {
  const target = model.employment[0];
  const company = target.localized.en.company;
  const dated = model.employment.filter((item) => item.startDate);
  const from = Math.min(...dated.map((item) => item.startDate.year));
  const to = Math.max(...dated.map((item) => item.endDate?.year || item.startDate.year));
  const expected = model.employment.filter((item) => {
    const start = monthNumber(item.startDate, "start");
    const end = item.endDate ? monthNumber(item.endDate, "end") : Infinity;
    return item.localized.en.company === company && start !== null &&
      start <= to * 12 + 12 && end >= from * 12 + 1;
  });
  const result = answer(`Where did he work for ${company} between ${from} and ${to}?`);
  assert.equal(result.intent, "employment-range");
  assert.deepEqual(new Set(result.evidence.map((item) => item.id)), new Set(expected.map((item) => item.id)));
});

test("month-level date overlaps are reported without inventing a day", () => {
  const overlaps = overlapsInYear(2013);
  const result = answer("Which employment periods overlap in 2013?");
  assert.equal(result.intent, "employment-overlap");
  if (overlaps.length) {
    assert.match(result.answer, /month-level|monatsgenau|مستوى الشهر/iu);
    for (const [left, right] of overlaps) {
      assert.ok(result.evidence.some((item) => item.id === left.id));
      assert.ok(result.evidence.some((item) => item.id === right.id));
    }
  } else {
    assert.match(result.answer, /No overlapping|keine Überschneidung|لا يمكن إثبات/iu);
  }
});

test("year-precision overlap answers do not claim month-level precision", () => {
  const coarse = structuredClone(model);
  const rows = coarse.employment.slice(0, 2);
  coarse.employment = rows.map((item, index) => ({
    ...item,
    id: `employment:coarse-${index}`,
    startDate: { year: 2020, month: null },
    endDate: { year: 2020, month: null },
    datePrecision: "year"
  }));
  const result = responseFor(coarse, synonyms, "Which company was he working for in 2020?", "en");
  assert.equal(result.intent, "employer-at-year");
  assert.match(result.answer, /missing or too imprecise/i);
  assert.doesNotMatch(result.answer, /month-level dates/i);
});

test("employment-duration answers cite matching employment records and remain approximate", () => {
  const target = model.employment[0];
  const employer = target.localized.en.company.split(/[ /,]/u)[0];
  const result = answer(`How long did he work at ${employer}?`);
  assert.equal(result.intent, "employment-duration");
  assert.ok(result.evidence.some((item) => item.id === target.id));
  assert.match(result.answer, /approximate|ungefähr|تقريبية/iu);
});

test("employer and position listings come from unique employment records", () => {
  const employers = answer("List previous employers");
  assert.equal(employers.intent, "employer-list");
  assert.equal(new Set(employers.evidence.map((item) => item.id)).size, employers.evidence.length);
  const titles = answer("What job titles are documented?");
  assert.equal(titles.intent, "job-titles");
  assert.ok(titles.evidence.length > 0);
});

test("technology aliases retrieve projects and link their canonical evidence", () => {
  const result = answer("Which projects use Hardware-in-the-Loop?");
  assert.equal(result.intent, "projects-by-technology");
  assert.ok(result.evidence.some((item) => item.id.startsWith("skill:")));
  assert.ok(result.links.some((item) => item.href.includes("/projects/")));
  assert.ok(result.evidence.every((item) => item.sourceReferences?.length));
});

test("AND and OR keyword expressions are evaluated against canonical records", () => {
  const andResult = answer("Python and Automation");
  const orResult = answer("Python or Automation");
  assert.equal(andResult.intent, "keyword-search");
  assert.equal(orResult.intent, "keyword-search");
  assert.ok(orResult.evidence.length >= andResult.evidence.length);
  assert.equal(new Set(orResult.evidence.map((item) => item.id)).size, orResult.evidence.length);
  assert.equal(answer("Python und Automatisierung", "de").intent, "keyword-search");
});

test("translated concept aliases and original technology names are searchable", () => {
  assert.equal(answer("Welche Projekte zeigen Teamführung?", "de").language, "de");
  const arabic = answer("كم عدد المشاريع؟", "en");
  assert.equal(arabic.language, "ar");
  const technology = answer("CAN bus", "en");
  assert.ok(technology.evidence.some((item) => item.id.startsWith("skill:")));
});

test("leadership responses use only the selected language and avoid repeated labels", () => {
  const cases = [
    {
      question: "What leadership experience is documented?",
      language: "en",
      present: "Team leadership",
      absent: ["Teamführung", "قيادة الفرق", "Testmanagement & Führung", "إدارة الاختبارات والقيادة"]
    },
    {
      question: "Welche Führungserfahrung ist dokumentiert?",
      language: "de",
      present: "Teamführung",
      absent: ["Team leadership", "قيادة الفرق", "Test management & leadership", "إدارة الاختبارات والقيادة"]
    },
    {
      question: "ما هي خبرة القيادة الموثقة؟",
      language: "ar",
      present: "قيادة الفرق",
      absent: ["Team leadership", "Teamführung", "Test management & leadership", "Testmanagement & Führung"]
    }
  ];
  for (const scenario of cases) {
    const result = answer(scenario.question, scenario.language);
    assert.equal(result.language, scenario.language);
    assert.ok(result.answer.includes(scenario.present), result.answer);
    assert.ok(result.answer.length < 220, result.answer);
    for (const phrase of scenario.absent) assert.ok(!result.answer.includes(phrase), result.answer);
  }

  const english = answer(cases[0].question);
  assert.doesNotMatch(english.answer, /Team leadership: Team leadership/iu);
  assert.doesNotMatch(english.answer, /Test management & leadership: Test management & leadership/iu);
});

test("multilingual search text indexes translated project descriptions without displaying them", () => {
  const docs = makeDocuments(model, synonyms, "en");
  const query = "Which project includes Cloud-Dienste?";
  const matches = bm25(docs, expandTerms(query, synonyms, "en"), query)
    .filter((item) => item.score > 0);
  const project = matches.find((item) => item.id === "project:software-over-the-air");
  assert.ok(project, JSON.stringify(matches.slice(0, 5).map(({ id, score }) => ({ id, score }))));
  assert.match(project.searchText, /Cloud-Dienste/u);
  assert.doesNotMatch(project.body, /Cloud-Dienste/u);
  assert.match(answer(query, "en").answer, /Software Over-the-Air \(SOTA\) validation/u);
  assert.doesNotMatch(answer(query, "en").answer, /Cloud-Dienste/u);
});

test("company and project searches do not duplicate canonical projects", () => {
  const company = answer("Find projects for Volkswagen");
  const ids = company.evidence.filter((item) => item.id.startsWith("project:")).map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.ok(ids.length > 0);
});

test("unsupported search fallback exactly matches the API copy in all locales", () => {
  const expected = {
    en: "I'd be happy to help, but I couldn't find enough documented information about that in Tajammul's portfolio. You can explore his profile or contact him for further details.",
    de: "Ich helfe Ihnen gerne weiter. Zu diesem Thema konnte ich jedoch keine ausreichenden Informationen im dokumentierten Profil finden. Weitere Informationen erhalten Sie über sein Profil oder direkt auf Anfrage.",
    ar: "يسعدني مساعدتك، ولكن لم أجد معلومات موثقة كافية حول هذا الموضوع في الملف المهني لتجمّل. يمكنك استكشاف ملفه المهني أو التواصل معه للحصول على مزيد من التفاصيل."
  };
  for (const [language, question] of [
    ["en", "What is his favorite dessert?"],
    ["de", "Was ist sein Lieblingsdessert?"],
    ["ar", "ما طعامه المفضل؟"]
  ]) {
    assert.equal(answer(question, language).answer, expected[language]);
  }
});

test("certification date questions explicitly identify missing source dates", () => {
  const result = answer("When was the ISTQB certification earned?");
  assert.equal(result.intent, "certification-date");
  assert.match(result.answer, /do not document a date/i);
  assert.ok(result.evidence.length > 0);
  assert.ok(result.evidence.every((item) => item.id.startsWith("certification:")));
});

test("partial or unsupported dates do not create employer facts", () => {
  const undated = structuredClone(model);
  undated.employment[0].startDate = null;
  undated.employment[0].endDate = null;
  const result = responseFor(undated, synonyms, "Which company was he working for in 1800?", "en");
  assert.match(result.answer, /couldn't find enough documented information|missing|imprecise/i);
  assert.equal(result.evidence.length, 0);
});

test("exact structured queries remain deterministic and AI-ineligible", () => {
  for (const question of [
    "How many projects are documented?",
    "How many AI projects?",
    "Which company was he working for in 2020?",
    "Where did he work between 2019 and 2022?"
  ]) {
    const intent = classify(question, model, synonyms, "en");
    assert.notEqual(intent.intent, "semantic-search");
  }
});
