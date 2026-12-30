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
  for (const src of ["/sitedraft-app/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/sitedraft-app/_expo/static/js/web/__common-d32645287c6671e21fa768a420033cf8.js","/sitedraft-app/_expo/static/js/web/entry-ab41e6229ec3bbe297daab1e42c0dc34.js"]) document.body.append(Object.assign(document.createElement('script'), { src, async: false }));
})();
