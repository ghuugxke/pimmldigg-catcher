// Biggy Diggy: Update-Banner mit manuellem Installieren und automatischem Neustart.
(() => {
  "use strict";

  if (!("serviceWorker" in navigator)) return;

  const banner = document.getElementById("updateBanner");
  const title = document.getElementById("updateBannerTitle");
  const message = document.getElementById("updateBannerText");
  const updateButton = document.getElementById("updateNowBtn");
  const laterButton = document.getElementById("updateLaterBtn");
  const kicker = document.getElementById("updateBannerKicker");
  const benefits = [1,2,3].map(i => document.getElementById(`updateBenefit${i}`));

  let registration = null;
  let waitingWorker = null;
  let reloadStarted = false;
  let dismissed = false;

  function isEnglish() {
    return document.documentElement.lang === "en";
  }

  function localizeBanner() {
    if (!banner) return;
    const en = isEnglish();
    laterButton?.setAttribute("aria-label", en ? "Later" : "Später erinnern");
    if (laterButton) laterButton.textContent = en ? "LATER" : "SPÄTER";
    if (kicker) kicker.textContent = en ? "BIGGY DIGGY SYSTEM UPDATE" : "BIGGY DIGGY SYSTEM-UPDATE";
    const benefitText = en
      ? ["New content and improvements","Bug fixes","Even smoother gameplay"]
      : ["Neue Inhalte und Verbesserungen","Fehlerbehebungen","Noch flüssigeres Spielerlebnis"];
    benefits.forEach((item,i)=>{ if(item)item.textContent=benefitText[i]; });
    if (updateButton.disabled) {
      updateButton.textContent = en ? "INSTALLING …" : "WIRD INSTALLIERT …";
      title.textContent = en ? "Activating update" : "Update wird aktiviert";
      message.textContent = en ? "Biggy Diggy will restart with the new version." : "Biggy Diggy startet gleich mit der neuen Version neu.";
    } else {
      updateButton.textContent = en ? "DOWNLOAD UPDATE NOW" : "JETZT UPDATE HERUNTERLADEN";
      title.textContent = en ? "UPDATE AVAILABLE!" : "UPDATE VERFÜGBAR!";
      message.textContent = en ? "A new version of Biggy Diggy is ready." : "Eine neue Version von Biggy Diggy ist bereit.";
    }
  }

  function showUpdate(worker) {
    if (!banner || !worker) return;
    if (dismissed && waitingWorker === worker) return;
    waitingWorker = worker;
    dismissed = false;
    updateButton.disabled = false;
    localizeBanner();
    banner.classList.remove("hidden");
  }

  function showInstalling() {
    updateButton.disabled = true;
    localizeBanner();
  }

  function watchInstalling(worker) {
    if (!worker) return;
    worker.addEventListener("statechange", () => {
      if (worker.state === "installed" && navigator.serviceWorker.controller) {
        showUpdate(registration?.waiting || worker);
      }
    });
  }

  async function checkForUpdate() {
    if (!registration) return;
    try {
      await registration.update();
      if (registration.waiting && navigator.serviceWorker.controller) {
        showUpdate(registration.waiting);
      }
    } catch (error) {
      // Offline? Die zuletzt gespeicherte Spielversion bleibt verfügbar.
      console.info("[Biggy Diggy] Update-Prüfung gerade nicht möglich.", error);
    }
  }

  async function activateUpdate() {
    if (!waitingWorker) {
      await checkForUpdate();
      if (!waitingWorker) return;
    }
    showInstalling();
    waitingWorker.postMessage({ type: "SKIP_WAITING" });
  }

  window.addEventListener("biggy-language-change", localizeBanner);
  updateButton?.addEventListener("click", activateUpdate);
  laterButton?.addEventListener("click", () => {
    dismissed = true;
    banner?.classList.add("hidden");
  });

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloadStarted) return;
    reloadStarted = true;
    // The new service worker is already controlling the page; one reload loads its files.
    window.location.reload();
  });

  async function installUpdater() {
    try {
      const swUrl = new URL("./service-worker.js", document.baseURI);
      const scopeUrl = new URL("./", document.baseURI);
      registration = await navigator.serviceWorker.register(swUrl.href, {
        scope: scopeUrl.pathname,
        updateViaCache: "none"
      });

      registration.addEventListener("updatefound", () => {
        const installing = registration.installing;
        if (installing) watchInstalling(installing);
      });

      // A downloaded update may already be waiting when the app is opened.
      if (registration.waiting && navigator.serviceWorker.controller) {
        showUpdate(registration.waiting);
      }

      // Check on launch, when the app returns to the foreground, and periodically.
      await checkForUpdate();
      window.addEventListener("pageshow", checkForUpdate);
      document.addEventListener("visibilitychange", () => {
        if (!document.hidden) checkForUpdate();
      });
      window.setInterval(checkForUpdate, 120000);
    } catch (error) {
      console.warn("[Biggy Diggy] Auto-Update konnte nicht eingerichtet werden.", error);
    }
  }

  installUpdater();
})();
