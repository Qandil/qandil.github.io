(() => {
  // analytics: live site only, after the page has settled
  if (location.hostname !== 'issaqandil.com') return;
  const id = 'G-EMLWQ0YJKP';
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  gtag('js', new Date());
  gtag('config', id);
  addEventListener('load', () => setTimeout(() => {
    const s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(s);
  }, 1500));
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-track]');
    if (t) gtag('event', 'click', { event_category: 'engagement', event_label: t.dataset.track });
  });
})();
