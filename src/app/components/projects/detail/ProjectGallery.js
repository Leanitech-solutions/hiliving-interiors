"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function ProjectGallery({ project }) {
  const [selectedImg, setSelectedImg] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  useEffect(() => {
    if (!lightboxOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        setLightboxOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxOpen]);

  if (!project) return null;

  const allImages = [
    project.images.galleryMain,
    ...project.images.galleryThumbs,
  ];

  const currentMain = allImages[selectedImg] || allImages[0];
  const currentCaption = `${project.title} — Space Perspective ${selectedImg + 1} of ${allImages.length}`;

  return (
    <section className="pdetail-gallery-section" id="gallery">
      <div className="pdetail-container">
        <h2 className="pdetail-section-title">Explore Space</h2>

        <div className="pdetail-gallery-grid">
          {/* Main Large Image (click to enlarge in lightbox) */}
          <button
            type="button"
            className="pdetail-gallery-main-wrap pdetail-gallery-main-btn"
            onClick={() => setLightboxOpen(true)}
            aria-label={`Enlarge ${currentCaption}`}
          >
            <Image
              src={currentMain}
              alt={currentCaption}
              fill
              sizes="(max-width: 1024px) 100vw, 950px"
              className="pdetail-gallery-main-img"
              style={{ objectFit: "cover" }}
              priority={selectedImg === 0}
            />
            <span className="pdetail-gallery-zoom-pill" aria-hidden="true">
              Click to Enlarge
            </span>
          </button>

          {/* 3 Side Thumbnails */}
          <div className="pdetail-gallery-thumbs-col">
            {project.images.galleryThumbs.map((thumbSrc, idx) => {
              const fullIdx = idx + 1;
              const isActive = selectedImg === fullIdx;

              return (
                <button
                  key={idx}
                  type="button"
                  className={`pdetail-gallery-thumb-btn ${isActive ? "active" : ""}`}
                  onClick={() => setSelectedImg(fullIdx)}
                  aria-label={`View space image ${fullIdx}`}
                >
                  <div className="pdetail-gallery-thumb-img-wrap">
                    <Image
                      src={thumbSrc}
                      alt={`${project.title} space thumbnail ${fullIdx}`}
                      fill
                      sizes="340px"
                      className="pdetail-gallery-thumb-img"
                      style={{ objectFit: "cover" }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {lightboxOpen && (
        <div
          className="pdetail-lightbox-overlay"
          onClick={() => setLightboxOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={currentCaption}
        >
          <div
            className="pdetail-lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="pdetail-lightbox-close"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close enlarged photo"
            >
              ✕
            </button>
            <div className="pdetail-lightbox-img-wrap">
              <Image
                src={currentMain}
                alt={currentCaption}
                fill
                sizes="95vw"
                style={{ objectFit: "contain" }}
              />
            </div>
            <p className="pdetail-lightbox-caption">{currentCaption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
