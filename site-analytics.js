(() => {
  if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;

  const endpoint = 'https://academic-site-analytics.must-gundog.workers.dev/collect';
  const page = location.pathname.replace(/\/index\.html$/, '/').replace(/^\/publications$/, '/publications/');
  const referrer = document.referrer ? new URL(document.referrer).hostname : '';

  function record(kind, target) {
    void fetch(endpoint, {
      method: 'POST',
      body: JSON.stringify({ kind, page, referrer, target }),
      keepalive: true,
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
    }).catch(() => {});
  }

  function recordLink(event) {
    if (!event.isTrusted || (event.type === 'auxclick' && event.button !== 1)) return;
    const link = event.composedPath().find((node) => node instanceof Element && node.matches('a[href]'));
    if (!link || link.getAttribute('href').startsWith('#')) return;
    const destination = new URL(link.href, location.href);
    if (!['https:', 'http:'].includes(destination.protocol)) return;
    record('click', destination.origin + destination.pathname);
  }

  record('pageview');
  document.addEventListener('click', recordLink, { capture: true });
  document.addEventListener('auxclick', recordLink, { capture: true });
})();
