export default {
  async fetch(request, env) {
    const expected = "Basic " + btoa("tkjsmkdata:tkjsmkdata");
    if (request.headers.get("Authorization") !== expected) {
      return new Response("Perlu login", {
        status: 401,
        headers: { "WWW-Authenticate": 'Basic realm="Latihan ITNSA SMKData"' }
      });
    }
    return env.ASSETS.fetch(request);
  }
};
