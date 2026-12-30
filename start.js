// The first script of the installable version.
self.sitedraftBase = '/sitedraft-app/';
(() => {
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sitedraft-app/sw.js').catch(() => {});
  // Only iPhone and iPad have this property. In Safari itself, saved projects can be erased, so the app starts from the home screen only.
  if (navigator.standalone === false) {
    document.getElementById('install').hidden = false;
    return;
  }
  // eslint-disable-next-line no-undef
  for (const src of ["/sitedraft-app/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/sitedraft-app/_expo/static/js/web/__common-7e80228c98365d74b1c8aecb8f8829ae.js","/sitedraft-app/_expo/static/js/web/entry-63b28e8eacf99fd5a1c4d541b52c4ab4.js"]) document.body.append(Object.assign(document.createElement('script'), { src, async: false }));
})();
