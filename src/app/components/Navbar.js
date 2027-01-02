"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar({ onOpenModal }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAbout = pathname === "/about";
  const isProjects = pathname === "/projects" || pathname.startsWith("/projects/");
  const isServices = pathname === "/services" || pathname.startsWith("/services/");
  const isTestimonials = pathname === "/testimonials" || pathname.startsWith("/testimonials/") || pathname === "/testimonial";
  const isContact = pathname === "/contact";
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);

  const serviceCreations = [
    { title: "Living Room Creations", href: "/services/living-room" },
    { title: "Kitchen Creations", href: "/services/kitchen" },
    { title: "Bedroom Creations", href: "/services/bedroom" },
    { title: "TV Unit Creations", href: "/services/tv-unit" },
    { title: "Dining Room Creations", href: "/services/dining-room" },
    { title: "Pooja Unit Creations", href: "/services/pooja-room" },
    { title: "Bathroom Creations", href: "/services/bathroom" },
    { title: "Vanity Unit Creations", href: "/services/vanity-unit" },
    { title: "Workspace Creations", href: "/services/workspace" },
    { title: "Study Room Creations", href: "/services/study-room" },
    { title: "False Ceiling", href: "/services/false-ceiling" },
    { title: "Wardrobe Creations", href: "/services/wardrobe" },
  ];

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }
    function handleKeyDown(e) {
      if (e.key === "Escape") {
        setDropdownOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const handleItemClick = (e, href) => {
    setDropdownOpen(false);
    setMobileMenuOpen(false);
    if (isHome && href.startsWith("#")) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
  };

  return (
    <header className="figma-navbar">
      <div className="figma-nav-inner">
        {/* Exact Extracted Figma Logo [Node 3:3 / imageRef 47bf1667] */}
        <Link href="/" className="figma-brand" id="figma-nav-logo">
          <div className="figma-nav-logo-wrap">
            <Image
              src="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790020/hiliving/images/figma/navbar-logo.png"
              alt="HiLiving Interiors"
              width={140}
              height={70}
              priority
            />
          </div>
        </Link>

        {/* Exact Menu Items from Figma Node [1:976] (Desktop) */}
        <nav className="figma-nav-links-wrap">
          <ul className="figma-nav-menu">
            <li>
              <Link
                href="/about"
                className={isAbout ? "figma-nav-link-active" : ""}
              >
                About
              </Link>
            </li>
            <li
              className={`figma-nav-dropdown-item ${dropdownOpen ? "is-open" : ""}`}
              ref={dropdownRef}
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <Link
                href="/services"
                className={`figma-nav-dropdown-trigger ${isServices ? "figma-nav-link-active" : ""}`}
                onClick={(e) => {
                  if (window.innerWidth <= 1024) {
                    e.preventDefault();
                    setDropdownOpen((prev) => !prev);
                  }
                }}
              >
                Services
              </Link>

              <div className="figma-nav-dropdown-menu">
                <ul className="figma-nav-dropdown-list">
                  {serviceCreations.map((item, idx) => (
                    <li key={idx} className="figma-nav-dropdown-li">
                      <Link
                        href={item.href}
                        className="figma-nav-dropdown-link"
                        onClick={(e) => handleItemClick(e, item.href)}
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
            <li>
              <Link
                href="/projects"
                className={isProjects ? "figma-nav-link-active" : ""}
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                href="/testimonials"
                className={isTestimonials ? "figma-nav-link-active" : ""}
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={isContact ? "figma-nav-link-active" : ""}
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        {/* Action Button: Book Consultation (Desktop) */}
        <div className="figma-nav-btn-wrap">
          <button
            onClick={onOpenModal}
            className="figma-nav-btn"
            id="nav-consultation-btn"
          >
            Book Consultation
          </button>
        </div>

        {/* Mobile 3-Bar Hamburger Button */}
        <button
          type="button"
          className={`figma-hamburger-btn ${mobileMenuOpen ? "is-active" : ""}`}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open navigation menu"}
          aria-expanded={mobileMenuOpen}
        >
          <span className="figma-hamburger-bar"></span>
          <span className="figma-hamburger-bar"></span>
          <span className="figma-hamburger-bar"></span>
        </button>
      </div>

      {/* Mobile Navigation Sheet Backdrop */}
      <div
        className={`figma-mobile-backdrop ${mobileMenuOpen ? "is-open" : ""}`}
        onClick={() => setMobileMenuOpen(false)}
        aria-hidden="true"
      />

      {/* Mobile Navigation Sheet Drawer */}
      <aside
        className={`figma-mobile-sheet ${mobileMenuOpen ? "is-open" : ""}`}
        aria-label="Mobile Navigation"
      >
        <div className="figma-mobile-sheet-header">
          <Link
            href="/"
            className="figma-mobile-sheet-logo"
            onClick={() => setMobileMenuOpen(false)}
          >
            <Image
              src="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790020/hiliving/images/figma/navbar-logo.png"
              alt="HiLiving Interiors"
              width={832}
              height={684}
              priority
            />
          </Link>
          <button
            type="button"
            className="figma-mobile-close-btn"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close menu"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          </button>
        </div>

        <div className="figma-mobile-sheet-content">
          <ul className="figma-mobile-menu">
            <li>
              <Link
                href="/about"
                className={`figma-mobile-link ${isAbout ? "active" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                About
              </Link>
            </li>
            <li className="figma-mobile-has-sub">
              <button
                type="button"
                className="figma-mobile-link figma-mobile-accordion-toggle"
                onClick={() => setMobileServicesOpen((prev) => !prev)}
                aria-expanded={mobileServicesOpen}
              >
                <span>Services</span>
                <svg
                  className={`figma-mobile-chevron ${mobileServicesOpen ? "is-open" : ""}`}
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </button>
              <div
                className={`figma-mobile-sublist ${mobileServicesOpen ? "is-open" : ""}`}
              >
                {serviceCreations.map((item, idx) => (
                  <Link
                    key={idx}
                    href={item.href}
                    className="figma-mobile-sublink"
                    onClick={(e) => {
                      setMobileMenuOpen(false);
                      handleItemClick(e, item.href);
                    }}
                  >
                    {item.title}
                  </Link>
                ))}
              </div>
            </li>
            <li>
              <Link
                href="/projects"
                className={`figma-mobile-link ${isProjects ? "active" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Projects
              </Link>
            </li>
            <li>
              <Link
                href="/testimonials"
                className={`figma-mobile-link ${isTestimonials ? "active" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Testimonials
              </Link>
            </li>
            <li>
              <Link
                href="/contact"
                className={`figma-mobile-link ${isContact ? "active" : ""}`}
                onClick={() => setMobileMenuOpen(false)}
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="figma-mobile-action">
            <button
              type="button"
              className="figma-mobile-btn"
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenModal) onOpenModal();
              }}
            >
              Book Consultation
            </button>
          </div>
        </div>
      </aside>
    </header>
  );
}
