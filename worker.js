//export default {
  //async fetch(request, env) {
    //if (!env.SITE_USER || !env.SITE_PASS)
      //return new Response("Login belum diatur: isi SITE_USER dan SITE_PASS.", { status: 503 });
    //if (request.headers.get("Authorization") !== "Basic " + btoa(env.SITE_USER + ":" + env.SITE_PASS))
      //return new Response("Perlu login", { status: 401, headers: { "WWW-Authenticate": 'Basic realm="ITNSA"' } });
    //return env.ASSETS.fetch(request);
  //}
//};
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  }
};
