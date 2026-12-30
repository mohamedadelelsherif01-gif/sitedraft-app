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
  for (const src of ["/sitedraft-app/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/sitedraft-app/_expo/static/js/web/__common-75341e1f34ee8a320fbaf2b0163557be.js","/sitedraft-app/_expo/static/js/web/entry-c6c9031bcead1b8077fc96652500f11d.js"]) document.body.append(Object.assign(document.createElement('script'), { src, async: false }));
})();
