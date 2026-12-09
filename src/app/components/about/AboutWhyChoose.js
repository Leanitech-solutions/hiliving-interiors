"use client";

import { useEffect, useRef, useState } from "react";

const features = [
  {
    num: "01",
    tag: "Tailored to You",
    title: "Customized Designs",
    desc: "Every space is tailored to match your lifestyle, preferences, and vision.",
  },
  {
    num: "02",
    tag: "Smart Architecture",
    title: "Functional Planning",
    desc: "Smart layouts that maximize comfort, storage, and everyday usability.",
  },
  {
    num: "03",
    tag: "Finest Craftsmanship",
    title: "Premium Materials",
    desc: "High-quality finishes and durable materials for long-lasting elegance.",
  },
  {
    num: "04",
    tag: "Honest & Direct",
    title: "Transparent Pricing",
    desc: "Clear quotations, honest communication, and no hidden surprises.",
  },
  {
    num: "05",
    tag: "Full-Cycle Care",
    title: "Dedicated Support",
    desc: "Guidance and assistance throughout your design journey from concept to completion.",
  },
];

export default function AboutWhyChoose() {
  const sectionRef = useRef(null);
  const featureRefs = useRef([]);
  const [isVisible, setIsVisible] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Entrance intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.12 }
    );

    const currentEl = sectionRef.current;
    if (currentEl) {
      observer.observe(currentEl);
    }

    return () => {
      if (currentEl) {
        observer.unobserve(currentEl);
      }
    };
  }, []);

  // Continuous scroll listener to sync active feature and progress beam
  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Only track when the section is in view or approaching
      if (rect.top <= viewportHeight && rect.bottom >= 0) {
        const triggerY = viewportHeight * 0.45;
        let currentActive = 0;

        featureRefs.current.forEach((el, idx) => {
          if (!el) return;
          const fRect = el.getBoundingClientRect();
          if (fRect.top <= triggerY + 60) {
            currentActive = idx;
          }
        });

        setActiveIdx(currentActive);

        // Calculate progress percentage between first and last dot
        const firstEl = featureRefs.current[0];
        const lastEl = featureRefs.current[featureRefs.current.length - 1];
        if (firstEl && lastEl) {
          const firstRect = firstEl.getBoundingClientRect();
          const lastRect = lastEl.getBoundingClientRect();
          const totalDistance = lastRect.top - firstRect.top;
          if (totalDistance > 0) {
            const currentDistance = triggerY - firstRect.top;
            const progress = Math.min(
              100,
              Math.max(0, (currentDistance / totalDistance) * 100)
            );
            setScrollProgress(progress);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToFeature = (idx) => {
    const el = featureRefs.current[idx];
    if (el) {
      const yOffset = -window.innerHeight * 0.35;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`about-whychoose ${isVisible ? "in-view" : ""}`}
      id="why-choose"
    >
      <div className="about-whychoose-inner">
        {/* Left: Sticky pinned column with live progress status */}
        <div className="about-whychoose-left">
          <div className="about-whychoose-badge-pill">
            <span className="about-badge-sparkle">✦</span>
            <span>THE HILIVING ADVANTAGE</span>
          </div>

          <h2 className="about-whychoose-heading">
            Why Choose <br />Hiliving?
          </h2>
          <p className="about-whychoose-subtitle">
            We don&rsquo;t just design interiors, we create spaces that feel like home.
          </p>
          <div className="about-gold-divider"></div>

          {/* Interactive Live Status Card */}
          {/* <div className="about-whychoose-status-card">
            <div className="about-status-card-header">
              <span className="about-status-step">
                {features[activeIdx]?.num} <span className="about-status-total">/ 05</span>
              </span>
              <span className="about-status-tag">{features[activeIdx]?.tag}</span>
            </div>
            <div className="about-status-title">{features[activeIdx]?.title}</div>
            <div className="about-status-bar">
              <div
                className="about-status-bar-fill"
                style={{
                  width: `${((activeIdx + 1) / features.length) * 100}%`,
                }}
              />
            </div>
            <div className="about-status-nav-row">
              {features.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => scrollToFeature(i)}
                  className={`about-status-nav-dot ${
                    i === activeIdx ? "is-active" : ""
                  } ${i < activeIdx ? "is-done" : ""}`}
                  aria-label={`Jump to ${features[i].title}`}
                  title={features[i].title}
                />
              ))}
            </div>
          </div> */}
        </div>

        {/* Right: Feature list with scroll-driven timeline beam */}
        <div className="about-whychoose-right">
          {/* Static track */}
          <div className="about-whychoose-timeline-bar"></div>
          {/* Glowing dynamic progress beam */}
          <div
            className="about-whychoose-timeline-beam"
            style={{ height: `${scrollProgress}%` }}
          ></div>

          {features.map((f, i) => {
            const isActive = activeIdx === i;
            const isPast = activeIdx > i;

            return (
              <div
                ref={(el) => (featureRefs.current[i] = el)}
                className={`about-whychoose-feature ${
                  isActive ? "is-active" : ""
                } ${isPast ? "is-past" : ""}`}
                key={i}
                style={{ "--stagger-idx": i }}
                onClick={() => scrollToFeature(i)}
                tabIndex={0}
              >
                <div className="about-whychoose-dot-wrap">
                  <span
                    className={`about-whychoose-dot ${
                      isActive ? "active-dot" : ""
                    } ${isPast ? "past-dot" : ""}`}
                  >
                    {isActive && (
                      <span
                        className="about-whychoose-dot-pulse"
                        aria-hidden="true"
                      />
                    )}
                  </span>
                </div>
                <div className="about-whychoose-feature-text">
                  <div className="about-whychoose-feature-top">
                    <span className="about-whychoose-feature-num">{f.num}</span>
                    <span className="about-whychoose-feature-tag">{f.tag}</span>
                  </div>
                  <h3 className="about-whychoose-feature-title">{f.title}</h3>
                  <p className="about-whychoose-feature-desc">{f.desc}</p>
                </div>
                {i < features.length - 1 && (
                  <div className="about-whychoose-separator"></div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
