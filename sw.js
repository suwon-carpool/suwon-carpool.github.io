/* 수원대 카풀 — 서비스 워커 (홈 화면 앱 설치 조건용 최소 패스스루)
   캐시를 끼지 않고 네트워크 요청을 그대로 통과시킨다. */
self.addEventListener('install', () => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', () => { /* network passthrough */ });
