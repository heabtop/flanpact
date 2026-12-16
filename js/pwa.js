
/* PWA: register independently of the local vault; do not reload on update. */
if ('serviceWorker' in navigator && window.isSecureContext && /^https?:$/.test(location.protocol)) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './', updateViaCache: 'none' })
      .catch(error => console.warn('FlanPact PLAN: offline mode unavailable', error));
  }, { once: true });
}
