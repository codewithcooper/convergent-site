"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/#about", label: "About" },
  { href: "/#companies", label: "Our Companies" },
  { href: "/#contact", label: "Contact" },
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <Link
        className="brand ep-brand"
        href="/"
        aria-label="CCG home"
        onClick={() => setMenuOpen(false)}
      >
        <span className="ep-brand-word">CCG</span>
      </Link>
      <nav className="nav-links" aria-label="Primary navigation">
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href}>
            {link.label}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className="mobile-menu-button"
        aria-expanded={menuOpen}
        aria-controls="mobile-navigation"
        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
        onClick={() => setMenuOpen((open) => !open)}
      >
        <span>{menuOpen ? "Close" : "Menu"}</span>
        <span className="mobile-menu-icon" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
      </button>
      {menuOpen ? (
        <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <Link className="mobile-nav-link" key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
        </nav>
      ) : null}
      <style jsx>{`
        .mobile-menu-button,
        .mobile-nav {
          display: none;
        }
        @media (max-width: 900px) {
          .mobile-menu-button {
            display: inline-flex;
            align-items: center;
            gap: 10px;
            margin-left: auto;
            min-height: 44px;
            padding: 0 2px 0 12px;
            border: 0;
            background: transparent;
            color: var(--ep-ink, #171714);
            font: inherit;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
            cursor: pointer;
          }
          .mobile-menu-button:focus-visible,
          :global(.mobile-nav-link:focus-visible) {
            outline: 2px solid currentColor;
            outline-offset: 3px;
          }
          .mobile-menu-icon {
            display: inline-flex;
            flex-direction: column;
            gap: 5px;
            width: 22px;
          }
          .mobile-menu-icon span {
            display: block;
            width: 100%;
            height: 2px;
            background: currentColor;
            transition: transform 0.2s ease, opacity 0.2s ease;
          }
          .mobile-menu-button[aria-expanded="true"] .mobile-menu-icon span:nth-child(1) {
            transform: translateY(7px) rotate(45deg);
          }
          .mobile-menu-button[aria-expanded="true"] .mobile-menu-icon span:nth-child(2) {
            opacity: 0;
          }
          .mobile-menu-button[aria-expanded="true"] .mobile-menu-icon span:nth-child(3) {
            transform: translateY(-7px) rotate(-45deg);
          }
          .mobile-nav {
            display: flex;
            flex-direction: column;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            z-index: 40;
            padding: 6px 20px 14px;
            background: var(--ep-paper, #f6f1e7);
            border-bottom: 1px solid var(--ep-line, rgba(23, 23, 20, 0.12));
            box-shadow: 0 18px 30px rgba(23, 23, 20, 0.08);
          }
          :global(.mobile-nav-link) {
            padding: 14px 0;
            border-top: 1px solid var(--ep-line, rgba(23, 23, 20, 0.12));
            color: var(--ep-ink, #171714);
            font-size: 12px;
            font-weight: 700;
            letter-spacing: 0.12em;
            text-transform: uppercase;
          }
          :global(.mobile-nav-link:first-child) {
            border-top: 0;
          }
        }
      `}</style>
    </header>
  );
}
