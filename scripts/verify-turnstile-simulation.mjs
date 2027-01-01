import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { onRequestPost } from "../functions/api/chat.js";
import { ChatAiQuota } from "../functions/ai-quota.js";

const verifyUrl = process.env.TURNSTILE_MOCK_URL;
if (!verifyUrl) throw new Error("Set TURNSTILE_MOCK_URL to the local simulation Siteverify URL.");

class MemoryStorage {
  constructor() {
    this.values = new Map();
    this.tail = Promise.resolve();
  }

  async get(key) {
    const value = this.values.get(key);
    return value === undefined ? undefined : structuredClone(value);
  }

  async put(key, value) {
    this.values.set(key, structuredClone(value));
  }

  transaction(callback) {
    const previous = this.tail;
    let unlock;
    this.tail = new Promise((resolve) => { unlock = resolve; });
    return previous.then(() => callback(this)).finally(unlock);
  }
}

const projectRoot = new URL("../", import.meta.url);
const quota = new ChatAiQuota({ storage: new MemoryStorage() }, {
  AI_DAILY_NEURON_LIMIT: "1000",
  AI_DAILY_NEURON_LIMIT_PER_IP: "500"
});
const quotaBinding = {
  idFromName: (name) => name,
  get: () => ({ fetch: (request) => quota.fetch(request) })
};
let inferenceCalls = 0;
const env = {
  NODE_ENV: "test",
  CHAT_AI_ENABLED: "true",
  AI_DAILY_NEURON_LIMIT: "1000",
  AI_DAILY_NEURON_LIMIT_PER_IP: "500",
  AI_TURNSTILE_SITE_KEY: "0x4AAAAAAAaaaaaaaaaaaaaaaaaa",
  AI_TURNSTILE_SECRET: "mock-secret-for-local-test-only",
  AI_TURNSTILE_VERIFY_URL: verifyUrl,
  AI_QUOTA: quotaBinding,
  CHAT_RATE_LIMIT: { limit: async () => ({ success: true }) },
  AI: {
    run: async (_model, input) => {
      inferenceCalls += 1;
      if (input.messages[0].content.startsWith("Detect the language")) {
        return {
          response: JSON.stringify({
            languageCode: "pt",
            englishQuestion: "Who was his first employer?"
          })
        };
      }
      return {
        response: "O primeiro cargo profissional documentado foi External Consultant na KPIT Cummins Info Systems Ltd. / Lear Corporation (September 2010 – October 2012)."
      };
    }
  },
  ASSETS: {
    fetch: async (request) => {
      const name = new URL(request.url).pathname.split("/").at(-1);
      const contents = await readFile(new URL(`resume-data/${name}`, projectRoot), "utf8");
      return new Response(contents, { headers: { "content-type": "application/json" } });
    }
  }
};

async function ask(question) {
  return onRequestPost({
    env,
    request: new Request("https://resume.test/api/chat", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        origin: "https://resume.test",
        "cf-connecting-ip": "198.51.100.80"
      },
      body: JSON.stringify({
        language: "pt",
        question,
        turnstileToken: "valid-simulation-token"
      })
    })
  });
}

const accepted = await ask("Qual foi o empregador mais antigo documentado?");
const acceptedBody = await accepted.json();
assert.equal(accepted.status, 200, JSON.stringify(acceptedBody));
assert.match(acceptedBody.answer, /KPIT Cummins Info Systems Ltd\./u);
assert.equal(inferenceCalls, 2);

const replay = await ask("Qual empresa consta no início da carreira?");
assert.equal(replay.status, 403);
assert.equal((await replay.json()).error, "ai_verification_failed");
assert.equal(inferenceCalls, 2);

const usage = await (await quota.fetch(new Request("https://quota.test/", {
  method: "POST",
  body: JSON.stringify({ action: "stats" })
}))).json();
assert.equal(usage.inferenceRequests, 2);
assert.equal(usage.reservedNeurons, 0);
assert.ok(usage.usedNeurons > 0);

console.log(JSON.stringify({
  acceptedStatus: accepted.status,
  replayStatus: replay.status,
  inferenceCalls,
  usedNeurons: usage.usedNeurons,
  reservedNeurons: usage.reservedNeurons
}));
