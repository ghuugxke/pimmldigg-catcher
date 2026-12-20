// Pimmldigg Catcher: automatische Updates für die Home-Bildschirm-App.
(() => {
  "use strict";

  if (!("serviceWorker" in navigator)) {
    console.info("[Pimmldigg] Dieser Browser unterstützt keine Service Worker.");
    return;
  }

  let registration = null;
  let reloadStarted = false;

  // Wenn ein neuer Service Worker übernimmt, einmal mit den neuen Dateien starten.
  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloadStarted) return;
    reloadStarted = true;
    window.location.reload();
  });

  async function checkForUpdate() {
    if (!registration) return;
    try {
      await registration.update();
    } catch (error) {
      // Offline? Kein Problem: Der aktive Service Worker liefert den letzten Cache.
      console.info("[Pimmldigg] Update-Prüfung gerade nicht möglich.", error);
    }
  }

  async function installUpdater() {
    try {
      const swUrl = new URL("./service-worker.js", document.baseURI);
      const scopeUrl = new URL("./", document.baseURI);

      registration = await navigator.serviceWorker.register(swUrl.href, {
        scope: scopeUrl.pathname,
        updateViaCache: "none"
      });

      // Eine eventuell bereits wartende Version direkt aktivieren.
      if (registration.waiting) {
        registration.waiting.postMessage({ type: "SKIP_WAITING" });
      }

      // Beim Start des Home-Bildschirm-Icons aktiv nach Updates fragen.
      await checkForUpdate();

      // Auch beim Wiederöffnen einer aus dem Hintergrund zurückgeholten App prüfen.
      window.addEventListener("pageshow", checkForUpdate);
    } catch (error) {
      // Das Spiel bleibt auch ohne Service Worker normal spielbar.
      console.warn("[Pimmldigg] Auto-Update konnte nicht eingerichtet werden.", error);
    }
  }

  installUpdater();
})();