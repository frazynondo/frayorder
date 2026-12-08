// Installed on a phone, FrayOrder must open with no laptop and no signal: a service worker keeps every screen offline.
if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  addEventListener('load', () => { navigator.serviceWorker.register('sw.js').catch(() => {}); });
}
