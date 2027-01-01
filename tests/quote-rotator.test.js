import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import vm from "node:vm";

const configPromise = readFile(new URL("../resume.config.json", import.meta.url), "utf8").then(JSON.parse);

async function createHarness(reducedMotion = false) {
  const [source, config] = await Promise.all([
    readFile(new URL("../static/quote-rotator.js", import.meta.url), "utf8"),
    configPromise
  ]);
  const quoteValues = config.site.leftPanel.quotes;
  const items = quoteValues.map((text) => ({ textContent: text }));
  const quote = { textContent: quoteValues[0] };
  const number = { textContent: "1" };
  const toggle = {
    dataset: { intervalMs: String(config.site.leftPanel.quoteIntervalSeconds * 1000) },
    disabled: false,
    textContent: "Pause quotes",
    attributes: {},
    addEventListener(_event, handler) { this.handler = handler; },
    setAttribute(name, value) { this.attributes[name] = value; }
  };
  let tick;
  let interval;
  let cleared = false;
  const document = {
    querySelector: () => ({}),
    querySelectorAll: () => items,
    getElementById: (id) => ({
      "rotating-quote": quote,
      "quote-number": number,
      "quote-rotation-toggle": toggle
    })[id]
  };
  vm.runInNewContext(source, {
    document,
    window: { matchMedia: () => ({ matches: reducedMotion }) },
    setInterval: (callback, milliseconds) => {
      tick = callback;
      interval = milliseconds;
      return 1;
    },
    clearInterval: () => { cleared = true; }
  });
  return { quoteValues, quote, number, toggle, tick: () => tick?.(), interval, wasCleared: () => cleared };
}

test("rotates all ten configured quotes at the configured interval and can pause/resume", async () => {
  const { quoteValues, quote, number, toggle, tick, interval, wasCleared } = await createHarness();
  assert.equal(quoteValues.length, 10);
  assert.equal(interval, 5000);
  tick();
  assert.equal(quote.textContent, quoteValues[1]);
  assert.equal(number.textContent, "2");
  for (let index = 1; index < quoteValues.length; index += 1) tick();
  assert.equal(quote.textContent, quoteValues[0]);
  assert.equal(number.textContent, "1");

  toggle.handler();
  assert.equal(wasCleared(), true);
  assert.equal(toggle.textContent, "Resume quotes");
  assert.equal(toggle.attributes["aria-pressed"], "true");
  toggle.handler();
  assert.equal(toggle.textContent, "Pause quotes");
  assert.equal(toggle.attributes["aria-pressed"], "false");
});

test("reduced-motion preference disables automatic quote rotation", async () => {
  const { toggle, interval } = await createHarness(true);
  assert.equal(interval, undefined);
  assert.equal(toggle.disabled, true);
  assert.equal(toggle.textContent, "Automatic rotation paused (reduced motion)");
});
