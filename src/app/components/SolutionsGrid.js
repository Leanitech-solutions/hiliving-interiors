"use client";

import Image from "next/image";
import Link from "next/link";

export default function SolutionsGrid() {
  const solutions = [
    { title: "TV Unit", icon: "/images/figma/icon-tv.png", href: "/services/tv-unit" },
    { title: "Modular Kitchen", icon: "/images/figma/icon-kitchen.png", href: "/services/kitchen" },
    { title: "Bedroom", icon: "/images/figma/icon-bedroom.png", href: "/services/bedroom" },
    { title: "Wardrobes", icon: "/images/figma/icon-wardrobe.png", href: "/services/wardrobe" },
    { title: "Dining Area", icon: "/images/figma/icon-dining.png", href: "/services/dining-room" },
    { title: "False Ceiling", icon: "/images/figma/icon-ceiling.png", href: "/services/false-ceiling" },
    { title: "Living Room", icon: "/images/figma/icon-living.png", href: "/services/living-room" },
    { title: "Bathroom", icon: "/images/figma/icon-bathroom.png", href: "/services/bathroom" },
    { title: "Study Room", icon: "/images/figma/icon-study-room.png", href: "/services/study-room" },
    { title: "Vanity Unit", icon: "/images/figma/icon-vanity.png", href: "/services/vanity-unit" },
    { title: "Pooja Unit", icon: "/images/figma/icon-pooja.png", href: "/services/pooja-room" },
    { title: "Workspace", icon: "/images/figma/icon-workspace.png", href: "/services/workspace" },
  ];

  return (
    <section className="figma-solutions-section" id="solutions">
      <div className="content-container">
        <h2 className="figma-section-title">End-to-end Interior Solutions</h2>

        <p className="figma-section-subtitle">
          From individual spaces to complete home interiors, we create tailored
          design solutions that bring together functionality, aesthetics, and
          your unique lifestyle.
        </p>

        {/* Exact Figma 6x2 Grid with Extracted Figma Icons */}
        <div className="figma-solutions-grid">
          {solutions.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="figma-sol-item"
            >
              <div className="figma-sol-icon-box">
                <Image
                  src={item.icon}
                  alt={item.title}
                  width={50}
                  height={50}
                  style={{ objectFit: "contain", width: "auto", height: "46px" }}
                />
              </div>
              <span className="figma-sol-title">{item.title}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
