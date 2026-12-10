const CACHE = "atelier-diary-v20";
const SHELL = ["./", "./index.html", "./app.js", "./manifest.json", "./icon-192.png", "./icon-512.png",
  "./characters/cat_1.png", "./characters/cat_2.png", "./characters/cat_3.png", "./characters/cat_4.png", "./characters/cat_5.png", "./characters/cat_6.png",
  "./characters/dragon_1.png", "./characters/dragon_2.png", "./characters/dragon_3.png", "./characters/dragon_4.png", "./characters/dragon_5.png", "./characters/dragon_6.png",
  "./characters/phoenix_1.png", "./characters/phoenix_2.png", "./characters/phoenix_3.png", "./characters/phoenix_4.png", "./characters/phoenix_5.png", "./characters/phoenix_6.png",
  "./characters/tiger_1.png", "./characters/tiger_2.png", "./characters/tiger_3.png", "./characters/tiger_4.png", "./characters/tiger_5.png", "./characters/tiger_6.png"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(SHELL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

// 앱 셸은 캐시 우선, 그 외(폰트/외부 CDN)는 네트워크 우선 후 캐시 폴백 — 오프라인에서도 앱이 열리도록 함
self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  event.respondWith(
    caches.match(req).then((cached) => {
      if (cached) return cached;
      return fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
          return res;
        })
        .catch(() => cached);
    })
  );
});

// 지원 브라우저(Android Chrome 등 설치형 PWA)에서만 동작하는 주기적 백그라운드 점검.
// iOS Safari 등 대부분의 브라우저는 이 API를 지원하지 않으므로, 그 경우 아무 일도 일어나지 않습니다 —
// 대신 앱을 다시 열 때 경과 시간 기준으로 캐릭터 상태가 즉시 갱신됩니다.
self.addEventListener("periodicsync", (event) => {
  if (event.tag === "mood-check") {
    event.waitUntil(
      self.registration.showNotification("아뜰리에 다이어리", {
        body: "오늘 하루, 색 하나 남겨볼까요?",
        icon: "./icon-192.png",
        badge: "./icon-192.png",
      })
    );
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: "window" }).then((clientsArr) => {
      const existing = clientsArr.find((c) => c.url.includes("index.html"));
      if (existing) return existing.focus();
      return self.clients.openWindow("./index.html");
    })
  );
});
