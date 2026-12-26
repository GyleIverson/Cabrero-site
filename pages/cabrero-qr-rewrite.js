export default {
  async fetch(request) {
    const url = new URL(request.url);
    // /c/123 cup, /v/123 vest, /s/123 shirt
    const match = url.pathname.match(/^\/([cvs])\/(\d+)$/);
    if (match) {
      const source = { c: 'cup', v: 'vest', s: 'shirt' }[match[1]];
      url.pathname = '/c.html';
      url.search = '?id=' + match[2] + '&src=' + source;
      return fetch(url.toString(), request);
    }
    return fetch(request);
  }
};
