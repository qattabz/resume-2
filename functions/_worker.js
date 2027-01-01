import { onRequestConfig, onRequestPost, onRequestUsage } from "./api/chat.js";

export { ChatAiQuota } from "./ai-quota.js";

function json(data, status, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", ...headers }
  });
}

export default {
  async fetch(request, env, ctx) {
    const { pathname } = new URL(request.url);
    if (pathname === "/api/chat/config") {
      if (request.method !== "GET") {
        return json({ error: "method_not_allowed" }, 405, { allow: "GET" });
      }
      return onRequestConfig({ request, env });
    }
    if (pathname === "/api/chat/usage") {
      if (request.method !== "GET") {
        return json({ error: "method_not_allowed" }, 405, { allow: "GET" });
      }
      return onRequestUsage({ request, env });
    }
    if (pathname === "/api/chat") {
      if (request.method !== "POST") {
        return json({ error: "method_not_allowed" }, 405, { allow: "POST" });
      }
      return onRequestPost({ request, env, ctx });
    }
    if (pathname === "/api" || pathname.startsWith("/api/")) {
      return json({ error: "not_found" }, 404);
    }
    return env.ASSETS.fetch(request);
  }
};
