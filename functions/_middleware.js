// Login dijalankan di server Cloudflare. Isi SITE_USER dan SITE_PASS di dashboard.
export async function onRequest({ request, env, next }) {
  const ok = env.SITE_USER && env.SITE_PASS &&
    request.headers.get("Authorization") === "Basic " + btoa(env.SITE_USER + ":" + env.SITE_PASS);
  return ok ? next() : new Response("Perlu login", {
    status: 401, headers: { "WWW-Authenticate": 'Basic realm="ITNSA", charset="UTF-8"' }
  });
}
