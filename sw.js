const cachePrefix = "yiri-changan-" + self.registration.scope + "-";
const cacheName = cachePrefix + "v03-6";
const shellFiles = [
  "./index.html", "./style.css", "./interactions.js", "./chapter.js",
  "./tasks.js", "./journal.js", "./app.js", "./manifest.webmanifest",
  "./assets/icon_192.png", "./assets/icon_512.png",
];
const mediaFiles = [
  "./assets/cover_bg_01.webp", "./assets/shared_char_01.webp",
  "./assets/cast_阿砚.webp", "./assets/cast_摊主.webp",
  "./assets/cast_茶娘.webp", "./assets/cast_匠人.webp",
  "./assets/ch01_bg_01.webp", "./assets/ch01_map_01.webp",
  "./assets/ch02_bg_01.webp", "./assets/ch02_prop_01.webp",
  "./assets/ch02_prop_02.webp", "./assets/ch02_prop_03.webp",
  "./assets/ch03_bg_01.webp", "./assets/ch03_prop_01.webp",
  "./assets/ch04_bg_01.webp", "./assets/ch04_prop_01.webp",
  "./assets/ch05_bg_01.webp", "./assets/ch05_prop_01.webp",
  "./assets/ch05_prop_02.webp", "./assets/ch05_prop_03.webp",
  "./assets/ch06_bg_01.webp", "./assets/ch06_prop_off.webp", "./assets/ch06_prop_on.webp",
  "./assets/sfx_click.mp3", "./assets/sfx_done.mp3", "./assets/bgm_01.mp3",
];
let mediaCaching = false;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName)
    .then((cache) => cache.addAll(shellFiles.map((file) => new Request(file, { cache: "reload" }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter((name) => name.startsWith(cachePrefix) && name !== cacheName)
      .map((name) => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data?.type !== "CACHE_MEDIA" || mediaCaching) return;
  mediaCaching = true;
  event.waitUntil((async () => {
    try {
      const cache = await caches.open(cacheName);
      for (let offset = 0; offset < mediaFiles.length; offset += 3) {
        await Promise.all(mediaFiles.slice(offset, offset + 3).map(async (file) => {
          if (await cache.match(new URL(file, self.registration.scope).href)) return;
          try {
            const response = await fetch(new Request(file, { cache: "reload", priority: "low" }));
            if (response.ok) await cache.put(file, response);
          } catch {
            // 下次打开网页时再次尝试剩余素材。
          }
        }));
      }
    } finally {
      mediaCaching = false;
    }
  })());
});

// 手机浏览器可能分段读取缓存中的 MP3。
async function audioRange(response, header) {
  const range = /^bytes=(\d*)-(\d*)$/.exec(header);
  if (!range || (!range[1] && !range[2])) return response;
  const audio = await response.blob();
  const start = range[1] ? Number(range[1]) : Math.max(0, audio.size - Number(range[2]));
  const end = range[1] && range[2] ? Math.min(Number(range[2]), audio.size - 1) : audio.size - 1;
  if (start > end) return new Response(null, {
    status: 416, headers: { "Content-Range": "bytes */" + audio.size },
  });
  return new Response(audio.slice(start, end + 1, audio.type), {
    status: 206,
    headers: {
      "Content-Range": "bytes " + start + "-" + end + "/" + audio.size,
      "Content-Length": String(end - start + 1),
      "Content-Type": audio.type,
      "Accept-Ranges": "bytes",
    },
  });
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || !request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const url = new URL(request.url);
    url.search = "";
    if (url.href === self.registration.scope) url.pathname += "index.html";
    const cache = await caches.open(cacheName);
    const cached = await cache.match(url.href);
    if (!cached) {
      const response = await fetch(request);
      if (response.ok && response.status === 200 && !request.headers.has("Range")) {
        event.waitUntil(cache.put(url.href, response.clone()).catch(() => {}));
      }
      return response;
    }
    const range = request.headers.get("Range");
    return range && url.pathname.endsWith(".mp3") ? audioRange(cached, range) : cached;
  })());
});
