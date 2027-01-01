import test from "node:test";
import assert from "node:assert/strict";
import worker from "../functions/_worker.js";
import { readFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);

async function source(name) {
  return JSON.parse(await readFile(new URL(`resume-data/${name}`, root), "utf8"));
}

test("non-API requests are served by the static assets binding", async () => {
  const calls = [];
  const env = {
    ASSETS: {
      fetch: async (request) => {
        calls.push(request.url);
        return new Response("static page", { status: 200 });
      }
    }
  };
  const request = new Request("https://resume.test/de/");
  const response = await worker.fetch(request, env);
  assert.equal(response.status, 200);
  assert.equal(await response.text(), "static page");
  assert.deepEqual(calls, ["https://resume.test/de/"]);
});

test("POST /api/chat delegates to the existing résumé chat handler", async () => {
  const env = {
    CHAT_AI_ENABLED: "false",
    CHAT_RATE_LIMIT: { limit: async () => ({ success: true }) },
    ASSETS: {
      fetch: async (request) => {
        const name = new URL(request.url).pathname.split("/").at(-1);
        return new Response(JSON.stringify(await source(name)), {
          headers: { "content-type": "application/json" }
        });
      }
    }
  };
  const request = new Request("https://resume.test/api/chat", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      origin: "https://resume.test",
      "cf-connecting-ip": "192.0.2.50"
    },
    body: JSON.stringify({ language: "en", question: "How many projects are documented?" })
  });
  const response = await worker.fetch(request, env);
  const body = await response.json();
  assert.equal(response.status, 200);
  assert.equal(body.intent, "count-projects");
  assert.equal(body.mode, "search");
  assert.match(body.answer, /\d+ projects/u);
});

test("unsupported API paths return JSON 404 without fetching static assets", async () => {
  let assetCalls = 0;
  const response = await worker.fetch(new Request("https://resume.test/api/unknown"), {
    ASSETS: { fetch: async () => { assetCalls += 1; return new Response("asset"); } }
  });
  assert.equal(response.status, 404);
  assert.deepEqual(await response.json(), { error: "not_found" });
  assert.equal(assetCalls, 0);
});

test("non-POST /api/chat returns 405 and advertises POST", async () => {
  let assetCalls = 0;
  const response = await worker.fetch(new Request("https://resume.test/api/chat"), {
    ASSETS: { fetch: async () => { assetCalls += 1; return new Response("asset"); } }
  });
  assert.equal(response.status, 405);
  assert.equal(response.headers.get("allow"), "POST");
  assert.deepEqual(await response.json(), { error: "method_not_allowed" });
  assert.equal(assetCalls, 0);
});
