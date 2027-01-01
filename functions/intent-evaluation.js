import { classify } from "./search.js";

function f1(precision, recall) {
  return precision + recall ? (2 * precision * recall) / (precision + recall) : 0;
}

function ratio(numerator, denominator) {
  return denominator ? numerator / denominator : 0;
}

export function evaluateIntentCases(cases, model, synonyms) {
  const predictions = cases.map((item) => ({
    item,
    result: classify(item.question, model, synonyms, item.language, item.history || [])
  }));
  const labels = new Set(predictions.flatMap(({ item, result }) => [item.expectedIntent, result.intent]));
  const perIntent = {};
  const confusionMatrix = {};
  let correct = 0;
  let exactMultiLabel = 0;
  let multiTruePositive = 0;
  let multiFalsePositive = 0;
  let multiFalseNegative = 0;
  let entityTruePositive = 0;
  let entityFalsePositive = 0;
  let entityFalseNegative = 0;
  let outOfScopeCorrect = 0;
  let outOfScopeTotal = 0;
  let contextualCorrect = 0;
  let contextualTotal = 0;

  for (const { item, result } of predictions) {
    const expectedIntent = item.expectedIntent;
    const predictedIntent = result.intent;
    if (expectedIntent === predictedIntent) correct += 1;
    if (!confusionMatrix[expectedIntent]) confusionMatrix[expectedIntent] = {};
    confusionMatrix[expectedIntent][predictedIntent] = (confusionMatrix[expectedIntent][predictedIntent] || 0) + 1;

    const expectedLabels = new Set(item.expectedIntents || [expectedIntent]);
    const predictedLabels = new Set(result.intents);
    const exact = expectedLabels.size === predictedLabels.size &&
      [...expectedLabels].every((label) => predictedLabels.has(label));
    if (exact) exactMultiLabel += 1;
    for (const label of new Set([...expectedLabels, ...predictedLabels])) {
      if (expectedLabels.has(label) && predictedLabels.has(label)) multiTruePositive += 1;
      else if (predictedLabels.has(label)) multiFalsePositive += 1;
      else multiFalseNegative += 1;
    }

    for (const [entityType, expectedValues] of Object.entries(item.expectedEntities || {})) {
      const expected = new Set(expectedValues);
      const actual = new Set(result.entities[entityType] || []);
      for (const value of new Set([...expected, ...actual])) {
        if (expected.has(value) && actual.has(value)) entityTruePositive += 1;
        else if (actual.has(value)) entityFalsePositive += 1;
        else entityFalseNegative += 1;
      }
    }

    if (typeof item.expectedOutOfScope === "boolean") {
      outOfScopeTotal += 1;
      const detected = result.intent === "semantic-search" && result.confidenceBand === "low";
      if (detected === item.expectedOutOfScope) outOfScopeCorrect += 1;
    }
    if (typeof item.expectedContextUsed === "boolean") {
      contextualTotal += 1;
      if (result.contextUsed === item.expectedContextUsed && result.intent === expectedIntent) contextualCorrect += 1;
    }
  }

  for (const label of labels) {
    let truePositive = 0;
    let falsePositive = 0;
    let falseNegative = 0;
    for (const { item, result } of predictions) {
      if (item.expectedIntent === label && result.intent === label) truePositive += 1;
      else if (item.expectedIntent !== label && result.intent === label) falsePositive += 1;
      else if (item.expectedIntent === label && result.intent !== label) falseNegative += 1;
    }
    const precision = ratio(truePositive, truePositive + falsePositive);
    const recall = ratio(truePositive, truePositive + falseNegative);
    perIntent[label] = {
      support: truePositive + falseNegative,
      precision,
      recall,
      f1: f1(precision, recall)
    };
  }

  const totalSupport = Object.values(perIntent).reduce((sum, metric) => sum + metric.support, 0);
  const multiPrecision = ratio(multiTruePositive, multiTruePositive + multiFalsePositive);
  const multiRecall = ratio(multiTruePositive, multiTruePositive + multiFalseNegative);
  const entityPrecision = ratio(entityTruePositive, entityTruePositive + entityFalsePositive);
  const entityRecall = ratio(entityTruePositive, entityTruePositive + entityFalseNegative);
  return {
    sampleCount: cases.length,
    singleLabelAccuracy: ratio(correct, cases.length),
    perIntent,
    macroF1: ratio(Object.values(perIntent).reduce((sum, metric) => sum + metric.f1, 0), labels.size),
    weightedF1: ratio(Object.values(perIntent).reduce((sum, metric) => sum + metric.f1 * metric.support, 0), totalSupport),
    confusionMatrix,
    multiLabelExactMatch: ratio(exactMultiLabel, cases.length),
    multiLabelMicro: {
      precision: multiPrecision,
      recall: multiRecall,
      f1: f1(multiPrecision, multiRecall)
    },
    entityExtraction: {
      precision: entityPrecision,
      recall: entityRecall,
      f1: f1(entityPrecision, entityRecall),
      labeledValues: entityTruePositive + entityFalsePositive + entityFalseNegative
    },
    outOfScopeAccuracy: outOfScopeTotal ? ratio(outOfScopeCorrect, outOfScopeTotal) : null,
    contextualFollowupAccuracy: contextualTotal ? ratio(contextualCorrect, contextualTotal) : null
  };
}
