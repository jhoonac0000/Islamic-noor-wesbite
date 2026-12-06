"use client";

import { useEffect, useState } from "react";

/**
 * Cookie consent banner — simple, dismissible, does not block content.
 * Shown until the visitor accepts; consent is remembered in localStorage.
 */
export default function CookieBanner() {
  // Visible in the initial render (so the banner is in the static HTML),
  // then hidden on load when consent was already given.
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    try {
      if (window.localStorage.getItem("noor-cookie-consent")) {
        setVisible(false);
      }
    } catch {
      /* storage unavailable — banner stays visible */
    }
  }, []);

  function accept() {
    try {
      window.localStorage.setItem("noor-cookie-consent", "accepted");
    } catch {
      /* storage unavailable — banner just hides for this visit */
    }
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      style={{
        position: "fixed",
        left: "16px",
        right: "16px",
        bottom: "16px",
        zIndex: 1000,
        maxWidth: "640px",
        margin: "0 auto",
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "12px",
        padding: "14px 18px",
        borderRadius: "12px",
        background: "#0b3d2e",
        color: "#fffdf7",
        boxShadow: "0 8px 30px rgba(0,0,0,0.35)",
        fontFamily:
          "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        fontSize: "14px",
        lineHeight: 1.5,
      }}
    >
      <span style={{ flex: "1 1 260px" }}>
        We use cookies to improve your experience on Noor. Read our{" "}
        <a
          href="/privacy-policy"
          style={{ color: "#e3c76a", textDecoration: "underline" }}
        >
          Privacy Policy
        </a>
        .
      </span>
      <button
        type="button"
        onClick={accept}
        style={{
          flex: "0 0 auto",
          cursor: "pointer",
          border: "none",
          borderRadius: "8px",
          padding: "9px 20px",
          background: "#c9a227",
          color: "#07271e",
          fontWeight: 700,
          fontSize: "14px",
          fontFamily: "inherit",
        }}
      >
        Accept
      </button>
    </div>
  );
}
