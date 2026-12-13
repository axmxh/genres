import deezer from './deezer';

const lastScript = () => {
  const scripts = document.body.querySelectorAll('script');
  return scripts[scripts.length - 1];
};

test('requests Deezer by JSONP and resolves with { data }', async () => {
  const request = deezer.get('/genre');
  const script = lastScript();
  const url = new URL(script.src);
  expect(url.origin + url.pathname).toBe('https://api.deezer.com/genre');
  expect(url.searchParams.get('output')).toBe('jsonp');

  window[url.searchParams.get('callback')]({ data: [{ id: 0, name: 'All' }] });
  await expect(request).resolves.toEqual({ data: { data: [{ id: 0, name: 'All' }] } });
  expect(document.body.contains(script)).toBe(false);
});

test('rejects when Deezer returns an error', async () => {
  const request = deezer.get('/genre/999999/artists');
  const url = new URL(lastScript().src);
  window[url.searchParams.get('callback')]({ error: { code: 800, message: 'no data' } });
  await expect(request).rejects.toEqual({ code: 800, message: 'no data' });
});
