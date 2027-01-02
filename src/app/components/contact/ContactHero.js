"use client";

import Image from "next/image";
import Link from "next/link";

// Phone SVG Icon
function PhoneIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M5.25 4.667h4.667l2.333 5.833-2.917 1.75a12.833 12.833 0 0 0 6.417 6.417l1.75-2.917 5.833 2.333v4.667A2.333 2.333 0 0 1 21 25.083C10.57 24.42 3.58 17.43 2.917 7A2.333 2.333 0 0 1 5.25 4.667Z"
        stroke="#734825"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// WhatsApp SVG Icon
function WhatsAppIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M14 2.333A11.667 11.667 0 0 0 3.735 20.055L2.333 25.667l5.747-1.378A11.667 11.667 0 1 0 14 2.333Z"
        stroke="#734825"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.233 10.267a1.167 1.167 0 0 1 .9-.934c.35-.058.714.058.967.308l1.4 1.4a1.167 1.167 0 0 1 .117 1.517l-.467.583a5.133 5.133 0 0 0 2.683 2.683l.583-.467a1.167 1.167 0 0 1 1.517.117l1.4 1.4c.25.253.366.617.308.967a1.167 1.167 0 0 1-.934.9A8.167 8.167 0 0 1 10.233 10.267Z"
        stroke="#734825"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Mail SVG Icon
function MailIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect
        x="2.333"
        y="5.833"
        width="23.333"
        height="16.333"
        rx="2"
        stroke="#734825"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2.333 8.167L14 16.333l11.667-8.166"
        stroke="#734825"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Arrow Right Icon
function ArrowRightIcon({ size = 20, color = "#734825" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M4.167 10h11.666M10 4.167l5.833 5.833L10 15.833"
        stroke={color}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// Decorative SVG Pattern (top-right corner accent)
function DecorativePattern() {
  return (
    <svg
      className="contact-hero-decor"
      width="120"
      height="120"
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Grid of dots pattern */}
      {[0, 1, 2, 3, 4].map((row) =>
        [0, 1, 2, 3, 4].map((col) => (
          <circle
            key={`${row}-${col}`}
            cx={12 + col * 24}
            cy={12 + row * 24}
            r="3"
            fill="#E3B45C"
            opacity="0.5"
          />
        ))
      )}
    </svg>
  );
}

const contactCards = [
  {
    id: "phone",
    icon: <PhoneIcon />,
    label: "Call Our Team",
    sub: "Speak directly with our team.",
    href: "tel:+919844777145",
  },
  {
    id: "whatsapp",
    icon: <WhatsAppIcon />,
    label: "WhatsApp Us",
    sub: "Share your queries instantly.",
    href: "https://wa.me/919844777145?text=Hi%20HiLiving%20Interiors%2C%20I%20would%20like%20to%20enquire%20about%20interior%20design%20services.",
  },
  {
    id: "email",
    icon: <MailIcon />,
    label: "Email Us",
    sub: "Send us your enquiry.",
    href: "mailto:hello@hilivinginteriors.in",
  },
];

export default function ContactHero() {
  return (
    <section className="contact-hero-section">
      {/* Decorative dark brown ellipse behind hero (Figma Ellipse 49 / #1171:132) */}
      <div className="contact-hero-ellipse" aria-hidden="true" />

      <div className="contact-hero-inner">
        {/* ── Left Column ── */}
        <div className="contact-hero-left">
          {/* Decorative pattern */}
          <DecorativePattern />

          {/* Label + amber bar */}
          <div className="contact-hero-label-wrap">
            <span className="contact-hero-label">CONTACT OUR TEAM</span>
            <span className="contact-hero-label-bar" />
          </div>

          {/* Headline */}
          <h1 className="contact-hero-h1">
            <span className="contact-hero-h1-main">Let&apos;s Talk About</span>
            <span className="contact-hero-h1-sub">Your Space</span>
          </h1>

          {/* Gold accent line */}
          <div className="contact-hero-gold-bar" />

          {/* Body text */}
          <p className="contact-hero-body">
            Whether you have a question, an idea, or need guidance with your
            interiors, we&apos;re here to help. Reach out to our team through your
            preferred channel.
          </p>

          {/* Contact Cards */}
          <div className="contact-cards-list">
            {contactCards.map((card) => (
              <Link
                key={card.id}
                href={card.href}
                className="contact-card"
                target={card.id === "whatsapp" ? "_blank" : undefined}
                rel={card.id === "whatsapp" ? "noopener noreferrer" : undefined}
              >
                {/* Icon badge */}
                <div className="contact-card-icon-badge">{card.icon}</div>

                {/* Text */}
                <div className="contact-card-text">
                  <span className="contact-card-label">{card.label}</span>
                  <span className="contact-card-sub">{card.sub}</span>
                </div>

                {/* Arrow */}
                <div className="contact-card-arrow">
                  <ArrowRightIcon />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── Right Column ── */}
        <div className="contact-hero-right">
          <div className="contact-hero-img-wrap">
            <Image
              src="https://res.cloudinary.com/g0vjdx0h/image/upload/v1798790010/hiliving/images/contact/0d99fd8443c5169b4cbedbf6afb1bed3df70a84b.jpg"
              alt="HiLiving Interior Consultation"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="contact-hero-img"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
