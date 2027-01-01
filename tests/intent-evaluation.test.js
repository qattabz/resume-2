import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { evaluateIntentCases } from "../functions/intent-evaluation.js";

const root = new URL("../", import.meta.url);
const [cases, model, synonyms] = await Promise.all([
  readFile(new URL("tests/fixtures/intent-evaluation.json", root), "utf8").then(JSON.parse),
  readFile(new URL("resume-data/canonical.json", root), "utf8").then(JSON.parse),
  readFile(new URL("resume-data/search-synonyms.json", root), "utf8").then(JSON.parse)
]);

test("intent fixture meets regression, multi-label, entity, and context thresholds", () => {
  const metrics = evaluateIntentCases(cases, model, synonyms);
  assert.equal(metrics.sampleCount, cases.length);
  assert.ok(metrics.singleLabelAccuracy >= 0.9, JSON.stringify(metrics.confusionMatrix));
  assert.ok(metrics.macroF1 >= 0.8);
  assert.ok(metrics.weightedF1 >= 0.9);
  assert.ok(metrics.multiLabelExactMatch >= 0.85);
  assert.ok(metrics.multiLabelMicro.f1 >= 0.9);
  assert.ok(metrics.entityExtraction.f1 >= 0.8);
  assert.ok(metrics.outOfScopeAccuracy >= 0.9);
  assert.ok(metrics.contextualFollowupAccuracy >= 0.9);
});
