"use client";

import { useEffect, useState } from "react";

const SCROLL_SHOW_THRESHOLD = 320;
const WHATSAPP_URL =
  "https://wa.me/919964777145?text=Hi%20HiLiving%20Interiors%2C%20I%20would%20like%20to%20enquire%20about%20interior%20design%20services.";
const PHONE_URL = "tel:+919964777145";

/**
 * Global floating WhatsApp and Call Now contact buttons rendered on every page.
 * Slides up smoothly when ScrollToTopButton is visible, and rests at the bottom
 * corner when near the top of the page.
 */
export default function FloatingContactButtons() {
  const [liftForScrollTop, setLiftForScrollTop] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const syncScroll = () => {
      rafId = 0;
      const scrollRoot = document.scrollingElement || document.documentElement;
      const scrollTop =
        window.scrollY || scrollRoot.scrollTop || document.body.scrollTop || 0;
      const next = scrollTop > SCROLL_SHOW_THRESHOLD;
      setLiftForScrollTop((prev) => (prev === next ? prev : next));
    };

    const scheduleSync = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(syncScroll);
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

  return (
    <div
      className={`floating-contact-dock${liftForScrollTop ? " has-scroll-top" : ""}`}
      role="region"
      aria-label="Quick contact options"
    >
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="floating-contact-btn floating-contact-whatsapp"
        aria-label="WhatsApp Us on +91 99647 77145"
        title="WhatsApp Us (+91 99647 77145)"
      >
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2a10 10 0 0 0-8.66 15.02L2 22l5.12-1.33A10 10 0 1 0 12 2Z" />
          <path d="M9.1 8.8c.2-.5.5-.5.8-.5h.4c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.6c.5.9 1.3 1.7 2.2 2.2l.6-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.4c0 .3 0 .6-.5.8-.6.3-1.9.4-3.7-.4-1.9-.9-3.4-2.4-4.3-4.3-.8-1.8-.7-3.1-.4-3.7Z" />
        </svg>
        <span className="floating-contact-label">WhatsApp Us</span>
      </a>

      <a
        href={PHONE_URL}
        className="floating-contact-btn floating-contact-call"
        aria-label="Call Now at +91 99647 77145"
        title="Call Now (+91 99647 77145)"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span className="floating-contact-label">Call Now</span>
      </a>
    </div>
  );
}
