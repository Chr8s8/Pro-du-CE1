// Worker Cloudflare pour Dictée magique (Pro du CE1)
// Garde la clé GEMINI_API_KEY secrète côté serveur.
// Déploiement : voir README.md du dépôt Pro-du-CE1.

const ALLOWED_ORIGIN = "https://chr8s8.github.io";

export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": ALLOWED_ORIGIN,
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") return new Response(null, { headers: cors });
    if (request.method !== "POST") return new Response("POST only", { status: 405, headers: cors });

    const origin = request.headers.get("Origin") || "";
    if (ALLOWED_ORIGIN && origin !== ALLOWED_ORIGIN) {
      return new Response("Non autorisé", { status: 403, headers: cors });
    }

    const model = new URL(request.url).searchParams.get("model") || "gemini-2.5-flash";
    const payload = await request.text();
    const upstream = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${env.GEMINI_API_KEY}`;
    const r = await fetch(upstream, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: payload,
    });
    return new Response(r.body, { status: r.status, headers: { ...cors, "Content-Type": "application/json" } });
  },
};
