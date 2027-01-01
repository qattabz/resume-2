import { readFile } from "node:fs/promises";
import { evaluateIntentCases } from "../functions/intent-evaluation.js";

const root = new URL("../", import.meta.url);
const [cases, model, synonyms] = await Promise.all([
  readFile(new URL("tests/fixtures/intent-evaluation.json", root), "utf8").then(JSON.parse),
  readFile(new URL("resume-data/canonical.json", root), "utf8").then(JSON.parse),
  readFile(new URL("resume-data/search-synonyms.json", root), "utf8").then(JSON.parse)
]);
const metrics = evaluateIntentCases(cases, model, synonyms);
const output = process.argv.includes("--json")
  ? JSON.stringify(metrics, null, 2)
  : [
    `Samples: ${metrics.sampleCount}`,
    `Single-label accuracy: ${(metrics.singleLabelAccuracy * 100).toFixed(1)}%`,
    `Macro-F1: ${(metrics.macroF1 * 100).toFixed(1)}%`,
    `Weighted-F1: ${(metrics.weightedF1 * 100).toFixed(1)}%`,
    `Multi-label exact match: ${(metrics.multiLabelExactMatch * 100).toFixed(1)}%`,
    `Multi-label micro-F1: ${(metrics.multiLabelMicro.f1 * 100).toFixed(1)}%`,
    `Entity extraction F1: ${(metrics.entityExtraction.f1 * 100).toFixed(1)}% (${metrics.entityExtraction.labeledValues} labeled values)`,
    `Out-of-scope accuracy: ${metrics.outOfScopeAccuracy === null ? "not measured" : `${(metrics.outOfScopeAccuracy * 100).toFixed(1)}%`}`,
    `Contextual follow-up accuracy: ${metrics.contextualFollowupAccuracy === null ? "not measured" : `${(metrics.contextualFollowupAccuracy * 100).toFixed(1)}%`}`
  ].join("\n");
console.log(output);

if (metrics.singleLabelAccuracy < 0.9 || metrics.multiLabelExactMatch < 0.85 ||
    metrics.entityExtraction.f1 < 0.8 || metrics.outOfScopeAccuracy < 0.9 ||
    metrics.contextualFollowupAccuracy < 0.9) {
  process.exitCode = 1;
}
