/**
 * Deezer's API sends no CORS headers, so browsers block axios/fetch calls to it.
 * It supports JSONP (output=jsonp), which works locally and on GitHub Pages
 * without a proxy. get() resolves to { data } like axios did.
 */
const BASE_URL = 'https://api.deezer.com';
let counter = 0;

const get = path =>
  new Promise((resolve, reject) => {
    const callback = `__deezerCallback${Date.now()}_${counter++}`;
    const script = document.createElement('script');
    const cleanup = () => {
      delete window[callback];
      script.remove();
    };

    window[callback] = data => {
      cleanup();
      if (data && data.error) {
        reject(data.error);
      } else {
        resolve({ data });
      }
    };
    script.onerror = () => {
      cleanup();
      reject(new Error(`Deezer request failed: ${path}`));
    };

    const separator = path.includes('?') ? '&' : '?';
    script.src = `${BASE_URL}${path}${separator}output=jsonp&callback=${callback}`;
    document.body.appendChild(script);
  });

export default { get };
