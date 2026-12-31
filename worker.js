export default {
  async fetch(request, env) {
    if (!env.SITE_USER || !env.SITE_PASS) {
      return new Response("Login belum diatur: isi SITE_USER dan SITE_PASS.", { status: 503 });
    }
    const auth = request.headers.get("Authorization");
    const expected = "Basic " + btoa(`${env.SITE_USER}:${env.SITE_PASS}`);
    if (auth !== expected) {
      return new Response("Perlu login", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Latihan ITNSA SMKData"' }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
