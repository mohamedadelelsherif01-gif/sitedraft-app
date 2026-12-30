// Keeps the whole app on the device, so it opens without internet. The build fills in the two values.
const VERSION = '3e2ab09492e2';
// Every file with the fingerprint of its content.
// eslint-disable-next-line no-undef
const FILES = {"./":"668ef02be135d995","_expo/static/js/web/[id]-6aab5b70f6d7b29eaa6bf89e08fae2e4.js":"8d5cdda207a576e0","_expo/static/js/web/[id]-b27e46813d5396792c57b44762d81e69.js":"99835e73d7713fef","_expo/static/js/web/__common-71e4fc574bec211308b10b349cfe1b7f.js":"c2109cf9c9e7e57c","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js":"6ed428141070f637","_expo/static/js/web/_layout-3c918a33bebad437ce53bf63c6ac1262.js":"56254428ce70f3fb","_expo/static/js/web/ai-9511f82be34ce04b8279c4e8f3db29d9.js":"5a0764129faa81f2","_expo/static/js/web/clearances-b70f296bf1536af6be2e14f47a3294fd.js":"e134101f6392c1d6","_expo/static/js/web/entry-678c9e8c2c0ea8158ac1d9589c5833c3.js":"44a4bf34c691963b","_expo/static/js/web/floor-canvas-946dd6b28526e154b08d0c3cb75b2c80.js":"6d475b66d92b0f9b","_expo/static/js/web/index-93f88cef78e44bffd7b735b11807fcb5.js":"105852f4459a575b","_expo/static/js/web/index-b756657dc49e504bd243da655f6a4809.js":"d1e20892f5902c13","_expo/static/js/web/new-floor-0c62ccea842215a750e39acab8dc7b2c.js":"b344a0ec44d64205","_expo/static/js/web/new-project-498a9cdbcb9b850a8808160587e4ea94.js":"4909128b9a7dc5dc","_expo/static/js/web/plan-canvas-b9552b64069efcf66e7b731764265b8f.js":"58b09c68b66fa638","_expo/static/js/web/projects-03cd30fcd0ce818bd7b84502b3522185.js":"6c07fc7801e2e543","_expo/static/js/web/settings-9d410c1342a32497c5d4becd6fce9707.js":"aff073ce613a9924","_expo/static/js/web/speed-test-3ccc54a9f058ae6db92c06ed3a4d6d7a.js":"d348f6befe4a5088","assets/node_modules/@expo-google-fonts/inter/500Medium/Inter_500Medium.137ab18bace28dd0bd83eb3b8ed2bc54.ttf":"f1738576525e86db","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png":"6deca32b56b97fa1","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png":"c15ec72a74d13957","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png":"a69a2edb5b6c60b8","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png":"708a79cf561b8a2a","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png":"27f4d229d440925b","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png":"9adb8c5efca932e2","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png":"84cf5eb3b20250f6","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png":"d03a5cd7a66ef10c","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png":"ab5613d2ce70fa67","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png":"c4e54e6a0a7de636","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png":"c86bb485eee687e0","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png":"b1bc1810ca23e2c3","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png":"cbdf9213e55f65c4","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png":"d05c9d30d79f45a7","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png":"2325c53a73e54c43","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png":"5d075e0c287c4f44","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png":"acf691957a3bcce7","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png":"efc79da3c4c97dfb","canvaskit.wasm":"eb68c7a7f602d8cb","icon-180.png":"4c311cadfa37f38b","icon-192.png":"1832e4b532431a6f","icon-512.png":"5f1bab1af586ced3","manifest.webmanifest":"d080319f9bbc7683","sql-wasm.js":"d6a9cc234ef1104c","sql-wasm.wasm":"6918fd54c1192011","start.js":"0a5d5480b8fb4bee"};
const PREFIX = 'sitedraft-';

const fingerprint = async (response) => [...new Uint8Array(await crypto.subtle.digest('SHA-256', await response.arrayBuffer()))].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
const versions = async () => (await caches.keys()).filter((name) => name.startsWith(PREFIX));

/** Takes a file from the version already on the device when it is the same, so an update is a small download. */
async function store(cache, older, file, mark) {
  for (const name of older) {
    const kept = await (await caches.open(name)).match(file);
    if (kept && (await fingerprint(kept.clone())) === mark) return cache.put(file, kept);
  }
  // The version in the address keeps a server in between from answering with an older file.
  const response = await fetch(new Request(`${file}?v=${VERSION}`, { cache: 'reload' }));
  if (!response.ok || (await fingerprint(response.clone())) !== mark) throw new Error(`Not the right file: ${file}`);
  return cache.put(file, response);
}

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const older = (await versions()).filter((name) => name !== PREFIX + VERSION);
    const cache = await caches.open(PREFIX + VERSION);
    try {
      await Promise.all(Object.entries(FILES).map(([file, mark]) => store(cache, older, file, mark)));
    } catch (error) {
      // All files or none. It is tried again when the app is next opened.
      await caches.delete(PREFIX + VERSION);
      throw error;
    }
    // An iPhone can keep the old version waiting for a very long time.
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    // The version before this one stays, because a screen that is still open may need its files.
    const older = (await versions()).filter((name) => name !== PREFIX + VERSION);
    await Promise.all(older.slice(0, -1).map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  // Every screen of the app is the same page.
  const wanted = event.request.mode === 'navigate' ? './' : event.request;
  event.respondWith((async () => {
    for (const name of [PREFIX + VERSION, ...(await versions())]) {
      const found = await (await caches.open(name)).match(wanted, { ignoreSearch: true });
      if (found) return found;
    }
    return fetch(event.request);
  })());
});
