/* AI작업방 Service Worker — PWA 설치용 최소 구성
 * - 같은 출처의 정적 파일만 네트워크 우선으로 캐시(오프라인 시 캐시로 대체)
 * - Apps Script API(script.google.com) 등 다른 출처 요청은 가로채지 않음 → 항상 라이브
 * - HTML 이동 요청은 no-cache로 재검증해 배포 직후에도 최신 화면이 뜨게 함
 * - 정적 파일을 바꿀 땐 CACHE 이름의 버전을 올린다(activate에서 이전 캐시 삭제)
 */
const CACHE = "ai-workroom-static-v1";
const CORE = [
  "./",
  "./index.html",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./apple-touch-icon.png",
  "./icon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await Promise.all(
      CORE.map((u) => cache.add(new Request(u, { cache: "reload" })).catch(() => {}))
    );
    await self.skipWaiting();
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys
        .filter((k) => k.startsWith("ai-workroom-") && k !== CACHE)
        .map((k) => caches.delete(k))
    );
    await self.clients.claim();
  })());
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  // 외부(Apps Script API 등) 요청은 그대로 통과 — 캐시하지 않음
  if (url.origin !== self.location.origin) return;
  // SW 스크립트 자체와 Range 요청은 건드리지 않음
  if (url.pathname.endsWith("/sw.js") || req.headers.has("range")) return;

  const isNav = req.mode === "navigate";
  event.respondWith((async () => {
    try {
      // 이동 요청은 서버에 재검증(no-cache)해서 항상 최신 index.html을 받는다
      const netReq = isNav
        ? new Request(req.url, { cache: "no-cache", credentials: "same-origin" })
        : req;
      const res = await fetch(netReq);
      if (res && res.ok && res.type === "basic") {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    } catch (e) {
      const cached = await caches.match(req, { ignoreSearch: isNav });
      if (cached) return cached;
      if (isNav) {
        const shell = (await caches.match("./index.html")) || (await caches.match("./"));
        if (shell) return shell;
      }
      throw e;
    }
  })());
});
