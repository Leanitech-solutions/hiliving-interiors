"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProjectGallery({ project }) {
  const [selectedImg, setSelectedImg] = useState(0);

  if (!project) return null;

  const allImages = [
    project.images.galleryMain,
    ...project.images.galleryThumbs,
  ];

  const currentMain = allImages[selectedImg] || allImages[0];

  return (
    <section className="pdetail-gallery-section" id="gallery">
      <div className="pdetail-container">
        <h2 className="pdetail-section-title">Explore Space</h2>

        <div className="pdetail-gallery-grid">
          {/* Main Large Image */}
          <div className="pdetail-gallery-main-wrap">
            <Image
              src={currentMain}
              alt={`${project.title} room perspective ${selectedImg + 1}`}
              fill
              sizes="(max-width: 1024px) 100vw, 950px"
              className="pdetail-gallery-main-img"
              style={{ objectFit: "cover" }}
              priority={selectedImg === 0}
            />
          </div>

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
    </section>
  );
}
