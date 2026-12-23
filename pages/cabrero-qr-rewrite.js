export default {
  async fetch(request) {
    const url = new URL(request.url);
    const match = url.pathname.match(/^\/c\/(\d+)$/);
    if (match) {
      // Rewrite /c/123 → /c.html (query keeps the id for the page)
      url.pathname = '/c.html';
      url.search = '?id=' + match[1];
      return fetch(url.toString(), request);
    }
    return fetch(request);
  }
};