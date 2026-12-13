// Host-level 301s, keeping path and query.
const TARGETS = {
  "www.funlabs.systems": "funlabs.systems",
  "shubh.funlabs.systems": "shubham.funlabs.systems",
};

export default {
  fetch(request) {
    const url = new URL(request.url);
    const target = TARGETS[url.hostname];
    if (!target) return new Response("Not found", { status: 404 });
    url.hostname = target;
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  },
};
