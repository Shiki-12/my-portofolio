"use client";

import { useEffect, useState } from "react";
import { PORTFOLIO_ASSETS } from "@/data/assets-list";

export default function LoadingScreen() {
  const [percent, setPercent] = useState(0);
  const [statusText, setStatusText] = useState(PORTFOLIO_ASSETS.loadingMessages[0]);
  const [msgPhase, setMsgPhase] = useState<"in" | "out">("in");
  const [exitMode, setExitMode] = useState<"none" | "leaving" | "quick">("none");
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let dismissed = false;
    let rafId = 0;

    const bootTs = Date.now();
    const cacheVersion = PORTFOLIO_ASSETS.cacheVersion || "next-v1";
    const cacheName = `miku-porto-${cacheVersion}`;
    const images = Array.from(new Set(PORTFOLIO_ASSETS.images));
    const messages = PORTFOLIO_ASSETS.loadingMessages;

    const hostname = window.location.hostname;
    const isLocalhost = hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
    const swForceEnabled = new URLSearchParams(window.location.search).get("sw") === "1";
    const shouldUseSW = !isLocalhost || swForceEnabled;

    const delay = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

    const updateStatusAnimated = (nextMsg: string) => {
      if (cancelled) return;
      setMsgPhase("out");
      setTimeout(() => {
        if (cancelled) return;
        setStatusText(nextMsg);
        setMsgPhase("in");
      }, 180);
    };

    let msgIdx = 0;
    const msgTimer = setInterval(() => {
      if (dismissed || cancelled) return;
      msgIdx = (msgIdx + 1) % messages.length;
      updateStatusAnimated(messages[msgIdx]);
    }, 650);

    async function setupServiceWorker() {
      if (!("serviceWorker" in navigator)) return;

      if (!shouldUseSW) {
        try {
          const regs = await navigator.serviceWorker.getRegistrations();
          await Promise.all(regs.map((r) => r.unregister()));
          if ("caches" in window) {
            const keys = await caches.keys();
            await Promise.all(keys.filter((k) => k.startsWith("miku-porto-")).map((k) => caches.delete(k)));
          }
        } catch {
          // Ignore dev cleanup errors
        }
        return;
      }

      try {
        await navigator.serviceWorker.register("/sw.js", { scope: "/" });
        if (!navigator.serviceWorker.controller) {
          await Promise.race([
            new Promise<void>((resolve) => {
              const onChange = () => {
                navigator.serviceWorker.removeEventListener("controllerchange", onChange);
                resolve();
              };
              navigator.serviceWorker.addEventListener("controllerchange", onChange);
              navigator.serviceWorker.ready
                .then(() => {
                  if (navigator.serviceWorker.controller) onChange();
                })
                .catch(() => resolve());
            }),
            delay(700),
          ]);
        }
      } catch {
        // Proceed if SW fails
      }
    }

    async function checkWarmCache(): Promise<boolean> {
      if (!shouldUseSW || !("caches" in window) || !navigator.serviceWorker?.controller) {
        return false;
      }
      try {
        const cache = await caches.open(cacheName);
        const keys = await cache.keys();
        if (!keys || keys.length === 0) return false;
        const pathSet = new Set(keys.map((req) => new URL(req.url).pathname));
        let hits = 0;
        for (const imgUrl of images) {
          if (pathSet.has(imgUrl)) hits += 1;
        }
        return hits >= Math.max(1, Math.floor(images.length * 0.9));
      } catch {
        return false;
      }
    }

    async function syncMissingCacheEntries(urls: string[]) {
      if (!shouldUseSW || !("caches" in window)) return;
      try {
        const cache = await caches.open(cacheName);
        const checks = await Promise.all(
          urls.map(async (url) => ({
            url,
            hit: Boolean(await cache.match(url, { ignoreSearch: true })),
          }))
        );
        const missing = checks.filter((i) => !i.hit).map((i) => i.url);
        if (!missing.length) return;
        await Promise.all(
          missing.map((url) =>
            fetch(new Request(url, { cache: "force-cache" }))
              .then((res) => (res && res.ok ? cache.put(url, res) : null))
              .catch(() => null)
          )
        );
      } catch {
        // Ignore non-fatal cache sync errors
      }
    }

    function preloadImage(url: string, timeoutMs: number): Promise<void> {
      return new Promise((resolve) => {
        let done = false;
        const finish = () => {
          if (done) return;
          done = true;
          clearTimeout(t);
          resolve();
        };
        const t = setTimeout(finish, timeoutMs);
        const img = new window.Image();
        img.onload = finish;
        img.onerror = finish;
        img.src = url;
        if (img.complete) finish();
      });
    }

    function finishLoading(isQuickWarm: boolean) {
      if (dismissed || cancelled) return;
      dismissed = true;
      cancelAnimationFrame(rafId);
      clearInterval(msgTimer);
      clearTimeout(hardCap);

      setPercent(100);
      setStatusText("Stage ready!");

      if (shouldUseSW) {
        syncMissingCacheEntries(["/", ...images]);
      }

      if (isQuickWarm) {
        setExitMode("quick");
        document.body.classList.remove("is-loading");
        setIsHidden(true);
        return;
      }

      setTimeout(() => {
        if (cancelled) return;
        setExitMode("leaving");
        setTimeout(() => {
          document.body.classList.remove("is-loading");
        }, 80);
        setTimeout(() => {
          if (!cancelled) setIsHidden(true);
        }, 520);
      }, 90);
    }

    const hardCap = setTimeout(() => finishLoading(false), 9000);

    let realPct = 0;
    let assetsComplete = false;
    const prefersReduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minDuration = prefersReduced ? 120 : 320;

    function tick() {
      if (dismissed || cancelled) return;
      const elapsed = Date.now() - bootTs;
      const timePct = Math.min(100, (elapsed / minDuration) * 100);
      const visualPct = assetsComplete ? timePct : Math.min(realPct, timePct);
      setPercent(Math.max(0, Math.min(100, Math.round(visualPct))));

      if (assetsComplete && elapsed >= minDuration) {
        finishLoading(false);
        return;
      }
      rafId = requestAnimationFrame(tick);
    }

    (async () => {
      document.body.classList.add("is-loading");

      const isWarm = await Promise.race([checkWarmCache(), delay(140).then(() => false)]);
      if (isWarm) {
        setupServiceWorker();
        finishLoading(true);
        return;
      }

      rafId = requestAnimationFrame(tick);
      await setupServiceWorker();

      const totalCount = Math.max(1, images.length + 1);
      let loadedCount = 0;
      const step = () => {
        loadedCount += 1;
        realPct = (loadedCount / totalCount) * 100;
      };

      const fontTask = document.fonts?.ready
        ? Promise.race([document.fonts.ready.then(() => undefined), delay(2500)])
        : Promise.resolve();

      await Promise.all([
        fontTask.then(step),
        ...images.map((url) => preloadImage(url, 3800).then(step)),
      ]);

      realPct = 100;
      assetsComplete = true;
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      clearInterval(msgTimer);
      clearTimeout(hardCap);
      document.body.classList.remove("is-loading");
    };
  }, []);

  if (isHidden) return null;

  const exitClass =
    exitMode === "leaving" ? "is-leaving" : exitMode === "quick" ? "is-quick-leave" : "";

  return (
    <div
      id="loading-screen"
      className={`loading-screen ${exitClass}`.trim()}
      role="status"
      aria-live="polite"
      aria-label="Loading portfolio"
    >
      <div className="loading-ambient-orb loading-orb-teal" aria-hidden="true" />
      <div className="loading-ambient-orb loading-orb-pink" aria-hidden="true" />
      <div className="loading-card">
        <img
          src={PORTFOLIO_ASSETS.loadingLogo}
          alt="SHIKI 21 · FATAR GAZA"
          className="loading-logo"
          fetchPriority="high"
        />
        <div className="loading-bar-wrap">
          <div className="loading-bar-track">
            <div
              id="loading-bar-fill"
              className="loading-bar-fill"
              style={{ width: `${percent}%` }}
            />
          </div>
          <img
            id="loading-chibi"
            src={PORTFOLIO_ASSETS.loadingChibi}
            alt=""
            aria-hidden="true"
            className="loading-chibi"
            fetchPriority="high"
            style={{ left: `calc(${percent}% - ${(percent * 0.34).toFixed(2)}px)` }}
          />
        </div>
        <div className="loading-meta">
          <span
            id="loading-status-text"
            className={`loading-status ${msgPhase === "out" ? "is-msg-out" : "is-msg-in"}`}
          >
            {statusText}
          </span>
          <span id="loading-percent" className="loading-percent">
            {percent}%
          </span>
        </div>
      </div>
    </div>
  );
}
