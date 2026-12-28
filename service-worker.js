/* Biggy Diggy – Network-first PWA Service Worker
 *
 * Wichtig:
 * - Dateiname service-worker.js beibehalten.
 * - Die App-Dateien werden bei jedem Öffnen bevorzugt frisch von GitHub geladen.
 * - Bei fehlender Verbindung wird die zuletzt gespeicherte Version verwendet.
 * - Neue App-Dateien, die später dazukommen, in APP_SHELL ergänzen.
 */

"use strict";

const CACHE_NAME = "pimmldigg-runtime-v22";

const APP_SHELL = [
  "./",
  "./index.html",
  "./style.css",
  "./game.js",
  "./pwa.js",
  "./pimmldigg-head.png",
  "./pimmldigg-full-body.png",
  "./biggy-space-scene.webp",
  "./title-galaxy.svg",
  "./world-1-neon-remaster.svg",
  "./world-2-space-remaster.svg",
  "./world-3-choco-jungle-remaster.svg",
  "./world-6-bober-thumb.webp",
  "./world-6-bober.webp",
  "./world-5-pierogi-thumb.webp",
  "./world-5-pierogi.webp",
  "./world-4-palm-beach-thumb.webp",
  "./world-4-palm-beach.webp",
  "./world-3-choco-jungle-thumb.webp",
  "./world-3-choco-jungle.webp",
  "./world-2-space-thumb.webp",
  "./world-2-space.webp",
  "./world-1-neon-thumb.webp",
  "./world-1-neon.webp",
  "./guest-character.png",
  "./nyan-cat-sprite.png",
  "./chocolate-bar-sprite.png",
  "./pierogi-token.png",
  "./bober-token.png",
  "./pierogi-token.svg",
  "./bober-token.svg",
  "./game-music.mp3",
  "./manifest.webmanifest",
  "./favicon.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);

    // Dateien beim ersten Installieren frisch holen und für Offline-Fälle ablegen.
    await Promise.all(APP_SHELL.map(async (path) => {
      const url = new URL(path, self.registration.scope);
      const response = await fetch(url.href, { cache: "reload" });

      if (!response.ok) {
        throw new Error(`Biggy-Diggy-Datei konnte nicht vorgeladen werden: ${url.pathname}`);
      }

      await cache.put(url.href, response);
    }));

    // Bei Updates wartet die neue Version auf die bewusste Freigabe im Update-Banner.
    // Bei der Erstinstallation aktiviert der Browser den Worker ohne Vorgängerversion direkt.
  })());
});

self.addEventListener("activate", (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys();

    // Nur alte Pimmldigg-Caches entfernen, keine fremden Website-Caches.
    await Promise.all(cacheNames
      .filter((name) => name.startsWith("pimmldigg-") && name !== CACHE_NAME)
      .map((name) => caches.delete(name)));

    // Die neue Version darf direkt die bereits geöffnete App kontrollieren.
    await self.clients.claim();
  })());
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    event.waitUntil(self.skipWaiting());
  }
});

self.addEventListener("fetch", (event) => {
  const request = event.request;

  if (request.method !== "GET") return;

  const url = new URL(request.url);

  // Externe Seiten und Requests außerhalb des GitHub-Pages-Projektordners nicht anfassen.
  if (url.origin !== self.location.origin ||
      !url.href.startsWith(self.registration.scope)) {
    return;
  }

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    try {
      // NETWORK FIRST: Beim Öffnen/Anfordern immer GitHubs aktuelle Datei versuchen.
      // "no-store" umgeht zusätzlich den normalen Browser-HTTP-Cache.
      const freshResponse = await fetch(request, { cache: "no-store" });

      if (freshResponse && freshResponse.ok && freshResponse.type !== "opaque") {
        // Neu geladene Version für den Offline-Fallback speichern.
        await cache.put(request, freshResponse.clone()).catch(() => {});
      }

      return freshResponse;
    } catch (error) {
      // Kein Netz? Letzte funktionierende Datei aus dem Cache verwenden.
      const cachedResponse = await cache.match(request);
      if (cachedResponse) return cachedResponse;

      // Fallback für den App-Einstieg, falls die aufgerufene Route nicht gecacht ist.
      if (request.mode === "navigate") {
        const appShell = await cache.match(new URL("./index.html", self.registration.scope).href);
        if (appShell) return appShell;
      }

      return Response.error();
    }
  })());
});