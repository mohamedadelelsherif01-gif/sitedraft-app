// The first script of the installable version.
self.sitedraftBase = '/sitedraft-app/';
self.sitedraftBuild = '2026-12-31 09:28 UTC';
(() => {
  if ('serviceWorker' in navigator) {
    // An app that is opened for the first time is not an update.
    const before = navigator.serviceWorker.controller;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (before) document.getElementById('update').hidden = false;
    });
    document.getElementById('update-now').addEventListener('click', () => location.reload());
    const look = () => navigator.serviceWorker.register('/sitedraft-app/sw.js').then((r) => r.update()).catch(() => {});
    look();
    // An iPhone often brings the app back without opening it again.
    document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && look());
  }
  // Only iPhone and iPad have this property. In Safari itself, saved projects can be erased, so the app starts from the home screen only.
  if (navigator.standalone === false) {
    document.getElementById('install').hidden = false;
    return;
  }
  // eslint-disable-next-line no-undef
  for (const src of ["/sitedraft-app/_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js","/sitedraft-app/_expo/static/js/web/__common-c5be16dc7b50889bb93414310ae92cb3.js","/sitedraft-app/_expo/static/js/web/entry-77dc8f77f515e6a837f50227367ba205.js"]) document.body.append(Object.assign(document.createElement('script'), { src, async: false }));
})();
