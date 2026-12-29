"use client";

import { useEffect, useState } from "react";

const WEB3FORMS_ACCESS_KEY = "269be4bd-9d49-4bb5-95e6-be7a63edc960";
const SESSION_KEY = "hiliving_enquiry_prompt_dismissed";

/**
 * Non-intrusive homepage quick enquiry prompt triggered once per session
 * after a short scroll or delay, with easy dismissal.
 */
export default function EnquiryPrompt() {
  const [visible, setVisible] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [projectType, setProjectType] = useState("");
  const [botcheck, setBotcheck] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        return undefined;
      }
    } catch {
      return undefined;
    }

    let triggered = false;
    const reveal = () => {
      if (triggered) return;
      triggered = true;
      setVisible(true);
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };

    const onScroll = () => {
      if (window.scrollY > 520) {
        reveal();
      }
    };

    const timer = window.setTimeout(reveal, 12000);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage errors in private mode
    }
  };

  useEffect(() => {
    if (!visible) return undefined;
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        handleDismiss();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [visible]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || botcheck) return;

    const digits = phone.replace(/\D/g, "");
    if (!name.trim() || digits.length < 10) {
      setErrorMsg("Please enter your name and a valid 10-digit phone number.");
      return;
    }

    setIsSubmitting(true);
    setErrorMsg("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          subject: `Quick Homepage Enquiry - ${name.trim()}`,
          from_name: "HiLiving Interiors Homepage Prompt",
          name: name.trim(),
          phone: phone.trim(),
          project_type: projectType || "Not specified",
          botcheck: false,
        }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to submit right now.");
      }

      setSent(true);
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
      } catch {
        // Ignore storage errors
      }
      window.setTimeout(() => {
        setVisible(false);
      }, 3200);
    } catch (err) {
      setErrorMsg(err?.message || "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!visible) return null;

  return (
    <aside
      className="enquiry-prompt-card"
      role="dialog"
      aria-label="Quick Interior Design Enquiry"
      id="homepage-enquiry-prompt"
    >
      <button
        type="button"
        className="enquiry-prompt-close"
        onClick={handleDismiss}
        aria-label="Close quick enquiry prompt"
      >
        ✕
      </button>

      {sent ? (
        <div className="enquiry-prompt-sent" role="status" aria-live="polite">
          <div className="enquiry-prompt-title">Thank you, {name}!</div>
          <p className="enquiry-prompt-sub">
            Our design team will call you shortly on <strong>{phone}</strong>.
          </p>
        </div>
      ) : (
        <>
          <div className="enquiry-prompt-badge">FREE DESIGN CALLBACK</div>
          <h3 className="enquiry-prompt-title">Planning Your Home Interiors?</h3>
          <p className="enquiry-prompt-sub">
            Leave your number for a quick callback from our Bangalore design studio.
          </p>

          <form onSubmit={handleSubmit} className="enquiry-prompt-form" noValidate>
            <input
              type="checkbox"
              name="botcheck"
              checked={Boolean(botcheck)}
              onChange={(e) => setBotcheck(e.target.checked ? "1" : "")}
              tabIndex={-1}
              autoComplete="off"
              style={{ position: "absolute", left: "-9999px", opacity: 0 }}
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder="Your name *"
              aria-label="Your name"
              className="enquiry-prompt-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <input
              type="tel"
              placeholder="Phone number *"
              aria-label="Phone number"
              className="enquiry-prompt-input"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <select
              aria-label="Project type (optional)"
              className="enquiry-prompt-input"
              value={projectType}
              onChange={(e) => setProjectType(e.target.value)}
            >
              <option value="">Project type (optional)</option>
              <option value="2 BHK / 3 BHK Apartment">2 BHK / 3 BHK Apartment</option>
              <option value="Villa / Independent House">Villa / Independent House</option>
              <option value="Modular Kitchen & Wardrobes">Modular Kitchen & Wardrobes</option>
              <option value="Renovation">Renovation</option>
            </select>

            {errorMsg && (
              <p className="enquiry-prompt-err" role="alert">
                {errorMsg}
              </p>
            )}

            <button
              type="submit"
              className="enquiry-prompt-submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Request Free Callback"}
            </button>
          </form>
        </>
      )}
    </aside>
  );
}
