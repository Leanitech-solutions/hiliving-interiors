"use client";

import { useEffect, useRef, useState } from "react";

const SCROLL_SHOW_THRESHOLD = 320;
const RING_RADIUS = 23;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

/**
 * Floating bottom-right scroll-to-top hover button with live circular scroll progress.
 */
export default function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);
  const progressCircleRef = useRef(null);

  useEffect(() => {
    let rafId = 0;

    const syncScrollState = () => {
      rafId = 0;
      const scrollRoot = document.scrollingElement || document.documentElement;
      const scrollTop =
        window.scrollY || scrollRoot.scrollTop || document.body.scrollTop || 0;
      const maxScroll =
        Math.max(scrollRoot.scrollHeight, document.body.scrollHeight) -
        window.innerHeight;
      const ratio =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      setVisible((prev) => {
        const next = scrollTop > SCROLL_SHOW_THRESHOLD;
        return prev === next ? prev : next;
      });

      if (progressCircleRef.current) {
        const offset = RING_CIRCUMFERENCE * (1 - ratio);
        progressCircleRef.current.style.strokeDashoffset = `${offset}`;
      }
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncScrollState);
    };

    scheduleSync();
    window.addEventListener("scroll", scheduleSync, { passive: true });
    document.addEventListener("scroll", scheduleSync, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", scheduleSync, { passive: true });

    return () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
      window.removeEventListener("scroll", scheduleSync);
      document.removeEventListener("scroll", scheduleSync, { capture: true });
      window.removeEventListener("resize", scheduleSync);
    };
  }, []);

  const handleScrollToTop = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const behavior = prefersReducedMotion ? "auto" : "smooth";
    const scrollRoot = document.scrollingElement || document.documentElement;

    window.scrollTo({ top: 0, behavior });
    if (document.body.scrollTop > 0) {
      document.body.scrollTo({ top: 0, behavior });
    }
    if (scrollRoot && scrollRoot.scrollTop > 0) {
      scrollRoot.scrollTo({ top: 0, behavior });
    }
  };

  return (
    <button
      type="button"
      onClick={handleScrollToTop}
      className={`scroll-to-top-btn${visible ? " is-visible" : ""}`}
      aria-label="Scroll to top"
      title="Back to top"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
    >
      <svg
        className="scroll-to-top-ring"
        viewBox="0 0 52 52"
        aria-hidden="true"
      >
        <circle
          className="scroll-to-top-ring-track"
          cx="26"
          cy="26"
          r={RING_RADIUS}
        />
        <circle
          ref={progressCircleRef}
          className="scroll-to-top-ring-progress"
          cx="26"
          cy="26"
          r={RING_RADIUS}
          strokeDasharray={RING_CIRCUMFERENCE}
          strokeDashoffset={RING_CIRCUMFERENCE}
        />
      </svg>

      <svg
        className="scroll-to-top-icon"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M12 19V5" />
        <path d="M5 12l7-7 7 7" />
      </svg>
    </button>
  );
}
