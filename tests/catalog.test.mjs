import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { answerFor, findProjects, getCatalog } from "../static/catalog.mjs";

const projects = JSON.parse(await readFile(new URL("../static/projects.json", import.meta.url), "utf8"));

test("catalog guide ranks matching projects like the original guide", () => {
  const matches = findProjects("AI education projects", projects);
  assert.equal(matches[0].id, "smart-study-planner");
  assert.match(answerFor(matches), /Smart Study Planner/);
  assert.deepEqual(findProjects("the projects", projects), []);
  assert.deepEqual(findProjects("underwater basket weaving", projects), []);
  assert.match(answerFor([]), /couldn't find a direct match/);
  assert.deepEqual(findProjects("Python", projects).map((project) => project.id), [
    "smart-study-planner", "visual-product-finder", "support-ticket-assistant",
  ]);
});

test("failed catalog requests can be retried", async (t) => {
  const originalFetch = globalThis.fetch;
  t.after(() => { globalThis.fetch = originalFetch; });
  let attempts = 0;
  globalThis.fetch = async () => {
    attempts += 1;
    return attempts === 1
      ? { ok: false, status: 503 }
      : { ok: true, json: async () => projects };
  };
  await assert.rejects(getCatalog(), /HTTP 503/);
  assert.equal((await getCatalog()).length, 6);
  assert.equal(attempts, 2);
});
