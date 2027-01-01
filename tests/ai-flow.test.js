import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const stageIds = ["raw-data", "data-engineering", "machine-learning", "deep-learning",
  "generative-ai", "ai-agents", "intelligent-applications"];

function createHarness(reducedMotion = false) {
  const sourcePromise = readFile(new URL("../static/ai-flow.js", import.meta.url), "utf8");
  return sourcePromise.then((source) => {
    const buttons = stageIds.map((stage) => ({
      dataset: { stage },
      label: stage,
      attributes: {},
      addEventListener(_event, handler) { this.handler = handler; },
      setAttribute(name, value) { this.attributes[name] = value; }
    }));
    const flowClasses = new Set();
    const flow = {
      classList: {
        add: (name) => flowClasses.add(name),
        toggle: (name) => {
          if (flowClasses.has(name)) {
            flowClasses.delete(name);
            return false;
          }
          flowClasses.add(name);
          return true;
        },
        contains: (name) => flowClasses.has(name)
      }
    };
    const title = { textContent: "" };
    const prompt = { hidden: false };
    const info = Object.fromEntries(["explanation", "concepts", "technologies", "applications"]
      .map((key) => [key, { textContent: "" }]));
    const toggle = {
      textContent: "Pause animation",
      disabled: false,
      attributes: {},
      addEventListener(_event, handler) { this.handler = handler; },
      setAttribute(name, value) { this.attributes[name] = value; }
    };
    const elements = {
      "ai-stage-title": title,
      "ai-stage-prompt": prompt,
      "ai-stage-explanation": info.explanation,
      "ai-stage-concepts": info.concepts,
      "ai-stage-technologies": info.technologies,
      "ai-stage-applications": info.applications,
      "ai-flow-toggle": toggle
    };
    const document = {
      querySelector: () => flow,
      querySelectorAll: () => buttons,
      getElementById: (id) => elements[id]
    };
    vm.runInNewContext(source, {
      document,
      window: { matchMedia: () => ({ matches: reducedMotion }) }
    });
    return { buttons, flow, title, prompt, info, toggle };
  });
}

test("clicking each pipeline stage reveals its complete technical explainer", async () => {
  const { buttons, flow, title, prompt, info } = await createHarness();
  const llmButton = buttons.find((button) => button.dataset.stage === "generative-ai");
  llmButton.handler();
  assert.equal(title.textContent, "Generative AI & LLMs — create and reason over context");
  assert.equal(prompt.hidden, true);
  assert.match(info.concepts.textContent.toLowerCase(), /transformer architecture.*tokenization.*attention mechanisms.*embeddings.*context windows.*fine-tuning.*rag.*inference/);
  assert.ok(info.explanation.textContent);
  assert.ok(info.technologies.textContent);
  assert.ok(info.applications.textContent);
  assert.equal(llmButton.attributes["aria-pressed"], "true");
  assert.equal(flow.classList.contains("has-stage-selection"), true);

  for (const button of buttons) {
    button.handler();
    assert.equal(button.attributes["aria-pressed"], "true");
    assert.ok(info.explanation.textContent, `${button.dataset.stage} has an explanation`);
    assert.ok(info.concepts.textContent, `${button.dataset.stage} has key concepts`);
    assert.ok(info.technologies.textContent, `${button.dataset.stage} has technology examples`);
    assert.ok(info.applications.textContent, `${button.dataset.stage} has applications`);
  }
});

test("animation can be paused and resumed", async () => {
  const { flow, toggle } = await createHarness();
  toggle.handler();
  assert.equal(flow.classList.contains("is-paused"), true);
  assert.equal(toggle.attributes["aria-pressed"], "true");
  assert.equal(toggle.textContent, "Resume animation");
  toggle.handler();
  assert.equal(flow.classList.contains("is-paused"), false);
  assert.equal(toggle.attributes["aria-pressed"], "false");
  assert.equal(toggle.textContent, "Pause animation");
});

test("reduced-motion preference keeps the visual static and disables its animation control", async () => {
  const { flow, toggle } = await createHarness(true);
  assert.equal(flow.classList.contains("is-paused"), true);
  assert.equal(toggle.disabled, true);
  assert.equal(toggle.textContent, "Animation paused (reduced motion)");
});
