// www.funlabs.systems → funlabs.systems, keeping path and query.
export default {
  fetch(request) {
    const url = new URL(request.url);
    url.hostname = "funlabs.systems";
    url.protocol = "https:";
    url.port = "";
    return Response.redirect(url.toString(), 301);
  },
};
