"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";

function NavigationLoaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  const isNavigatingRef = useRef(false);
  const lastRouteKeyRef = useRef("");
  const trickleTimerRef = useRef(null);
  const completeTimerRef = useRef(null);
  const hideTimerRef = useRef(null);
  const resetTimerRef = useRef(null);
  const safetyTimerRef = useRef(null);

  const clearAllTimers = useCallback(() => {
    if (trickleTimerRef.current) clearInterval(trickleTimerRef.current);
    if (completeTimerRef.current) clearTimeout(completeTimerRef.current);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    if (resetTimerRef.current) clearTimeout(resetTimerRef.current);
    if (safetyTimerRef.current) clearTimeout(safetyTimerRef.current);
  }, []);

  const finishLoading = useCallback(() => {
    clearAllTimers();
    isNavigatingRef.current = false;

    completeTimerRef.current = setTimeout(() => {
      setProgress(100);
      hideTimerRef.current = setTimeout(() => {
        setVisible(false);
        resetTimerRef.current = setTimeout(() => {
          setProgress(0);
        }, 220);
      }, 240);
    }, 30);
  }, [clearAllTimers]);

  const startLoading = useCallback(() => {
    clearAllTimers();
    isNavigatingRef.current = true;
    setVisible(true);
    setProgress(22);

    trickleTimerRef.current = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) return prev;
        const step = Math.max(1.5, (90 - prev) * 0.16);
        return Math.min(90, prev + step);
      });
    }, 180);

    safetyTimerRef.current = setTimeout(() => {
      if (isNavigatingRef.current) {
        finishLoading();
      }
    }, 10000);
  }, [clearAllTimers, finishLoading]);

  // Complete loader when App Router finishes updating pathname or query params
  const searchKey = searchParams?.toString() ?? "";
  useEffect(() => {
    lastRouteKeyRef.current = `${pathname}?${searchKey}`;
    if (!isNavigatingRef.current) return;
    finishLoading();
  }, [pathname, searchKey, finishLoading]);

  // Start loader on internal link clicks and browser back/forward navigation
  useEffect(() => {
    const handleDocumentClick = (e) => {
      if (e.defaultPrevented || e.button !== 0) return;
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

      const anchor =
        e.target instanceof Element ? e.target.closest("a[href]") : null;
      if (!anchor) return;

      const rawHref = anchor.getAttribute("href");
      if (
        !rawHref ||
        rawHref.startsWith("#") ||
        rawHref.startsWith("mailto:") ||
        rawHref.startsWith("tel:") ||
        rawHref.startsWith("javascript:")
      ) {
        return;
      }

      if (anchor.hasAttribute("download")) return;
      const target = anchor.getAttribute("target");
      if (target && target !== "_self") return;

      try {
        const nextUrl = new URL(anchor.href, window.location.href);
        const currentUrl = new URL(window.location.href);

        if (nextUrl.origin !== currentUrl.origin) return;
        if (
          nextUrl.pathname === currentUrl.pathname &&
          nextUrl.search === currentUrl.search
        ) {
          return;
        }

        startLoading();
      } catch {
        // Ignore malformed URLs
      }
    };

    const handlePopState = () => {
      const nextKey = `${window.location.pathname}?${window.location.search.replace(/^\?/, "")}`;
      if (nextKey === lastRouteKeyRef.current) return;
      startLoading();
    };

    document.addEventListener("click", handleDocumentClick);
    window.addEventListener("popstate", handlePopState);

    return () => {
      document.removeEventListener("click", handleDocumentClick);
      window.removeEventListener("popstate", handlePopState);
      clearAllTimers();
    };
  }, [startLoading, clearAllTimers]);

  return (
    <div
      className={`nav-top-loader ${visible ? "is-visible" : ""}`}
      aria-hidden="true"
    >
      <div
        className="nav-top-loader-bar"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export default function NavigationLoader() {
  return (
    <Suspense fallback={null}>
      <NavigationLoaderInner />
    </Suspense>
  );
}
