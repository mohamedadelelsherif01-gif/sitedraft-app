// Keeps the whole app on the device, so it opens without internet. The build fills in the two values.
const VERSION = '5cb7a4b458cb';
// Every file with the fingerprint of its content.
// eslint-disable-next-line no-undef
const FILES = {"./":"668ef02be135d995","_expo/static/js/web/[id]-56497c5a259d6c44a1691afdeb09bd7a.js":"2122801256a592dc","_expo/static/js/web/[id]-a9f745bafe890056f90f2f2949256f43.js":"e790403975f225ca","_expo/static/js/web/__common-c5be16dc7b50889bb93414310ae92cb3.js":"ca24dbbfcfc7b4cb","_expo/static/js/web/__expo-metro-runtime-6e3724ee93cf01d4fc4eda69f1d718fc.js":"6ed428141070f637","_expo/static/js/web/_layout-c50ff2d0489a292fb1e7d65e29fe95a0.js":"bdbb1de1034fbee3","_expo/static/js/web/ai-c11cb0a682099e4f1cfa6584162bd6b3.js":"fb2760d7b6ac8490","_expo/static/js/web/clearances-d52b66d4c502de1a59863f3707c60e36.js":"05938f92310c8395","_expo/static/js/web/entry-77dc8f77f515e6a837f50227367ba205.js":"47818f82a14d51c9","_expo/static/js/web/floor-canvas-6f8a5560d1c858fd4a5feef67f46d6d6.js":"2ec47ee4660d92dd","_expo/static/js/web/index-dc5155e93f6e4d4a8ca8239c37acfd0c.js":"7ce6db2a3a87d198","_expo/static/js/web/index-e4ba19c55f835c0ebe324ab849e6e5e7.js":"cba68adb078ad93e","_expo/static/js/web/new-floor-f0c74dc6b41fc7ba9dc7ae16ea140637.js":"45dc9ef60eea9df3","_expo/static/js/web/new-project-35a5984d558e3ef8634def29e14565da.js":"8530d3978c56d51d","_expo/static/js/web/plan-canvas-ddd33fb11b90a5017f31daf9be1694e8.js":"f82054280854fa6d","_expo/static/js/web/projects-3443b8039878fe812fb1a230bf54c84a.js":"5356c5f914d51319","_expo/static/js/web/settings-ab0735a3b862cd1295a9e6ab328c15d1.js":"7d3ce667b2dce921","_expo/static/js/web/speed-test-4b73da3a1caeda3773817fbf586b2ac7.js":"8e95f79b0f667dc0","assets/node_modules/@expo-google-fonts/inter/500Medium/Inter_500Medium.137ab18bace28dd0bd83eb3b8ed2bc54.ttf":"f1738576525e86db","assets/node_modules/expo-router/assets/arrow_down.017bc6ba3fc25503e5eb5e53826d48a8.png":"6deca32b56b97fa1","assets/node_modules/expo-router/assets/error.d1ea1496f9057eb392d5bbf3732a61b7.png":"c15ec72a74d13957","assets/node_modules/expo-router/assets/file.19eeb73b9593a38f8e9f418337fc7d10.png":"a69a2edb5b6c60b8","assets/node_modules/expo-router/assets/forward.d8b800c443b8972542883e0b9de2bdc6.png":"708a79cf561b8a2a","assets/node_modules/expo-router/assets/pkg.ab19f4cbc543357183a20571f68380a3.png":"27f4d229d440925b","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon-mask.0a328cd9c1afd0afe8e3b1ec5165b1b4.png":"9adb8c5efca932e2","assets/node_modules/expo-router/assets/react-navigation/elements/back-icon.35ba0eaec5a4f5ed12ca16fabeae451d.png":"84cf5eb3b20250f6","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55.png":"d03a5cd7a66ef10c","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@2x.png":"ab5613d2ce70fa67","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@3x.png":"c4e54e6a0a7de636","assets/node_modules/expo-router/assets/react-navigation/elements/clear-icon.c94f6478e7ae0cdd9f15de1fcb9e5e55@4x.png":"c86bb485eee687e0","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7.png":"b1bc1810ca23e2c3","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@2x.png":"cbdf9213e55f65c4","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@3x.png":"d05c9d30d79f45a7","assets/node_modules/expo-router/assets/react-navigation/elements/close-icon.808e1b1b9b53114ec2838071a7e6daa7@4x.png":"2325c53a73e54c43","assets/node_modules/expo-router/assets/react-navigation/elements/search-icon.286d67d3f74808a60a78d3ebf1a5fb57.png":"5d075e0c287c4f44","assets/node_modules/expo-router/assets/sitemap.412dd9275b6b48ad28f5e3d81bb1f626.png":"acf691957a3bcce7","assets/node_modules/expo-router/assets/unmatched.20e71bdf79e3a97bf55fd9e164041578.png":"efc79da3c4c97dfb","canvaskit.wasm":"eb68c7a7f602d8cb","icon-180.png":"4c311cadfa37f38b","icon-192.png":"1832e4b532431a6f","icon-512.png":"5f1bab1af586ced3","manifest.webmanifest":"d080319f9bbc7683","sql-wasm.js":"d6a9cc234ef1104c","sql-wasm.wasm":"6918fd54c1192011","start.js":"56e77a3c05f402af"};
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
