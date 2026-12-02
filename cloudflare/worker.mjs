// Worker mínimo: só roda quando nenhum arquivo estático bate (html_handling: none).
// Reproduz o vercel.json (cleanUrls: false + rewrite /admin) e o index.html na raiz.
const REWRITES = {
  "/": "/index.html",
  "/admin": "/Construpiso%20Admin.dc.html",
  "/admin/": "/Construpiso%20Admin.dc.html",
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const target = REWRITES[url.pathname];
    if (target) {
      url.pathname = target;
      return env.ASSETS.fetch(new Request(url, request));
    }
    return new Response("404: NOT_FOUND", {
      status: 404,
      headers: { "content-type": "text/plain; charset=utf-8" },
    });
  },
};
