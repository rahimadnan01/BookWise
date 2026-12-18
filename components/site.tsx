"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";

const links = [
  ["Services", "/services"],
  ["About", "/about"],
  ["Gallery", "/gallery"],
  ["Contact", "/contact"],
] as const;

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="BookWise home">
      <span className="logo-mark">
        <Sparkles size={23} aria-hidden="true" />
      </span>
      <span>
        Book<span className="logo-accent">Wise</span>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="site-header"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div className="header-inner">
        <Logo />
        <nav
          className={`main-nav ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
          id="main-navigation"
        >
          {links.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)}>
              {label}
            </Link>
          ))}
          <Link
            className="mobile-login"
            href="/login"
            onClick={() => setOpen(false)}
          >
            Login
          </Link>
          <Link
            className="mobile-book"
            href="/booking"
            onClick={() => setOpen(false)}
          >
            Book appointment
          </Link>
        </nav>
        <div className="header-actions">
          <Link className="login-link" href="/login">
            Login
          </Link>
          <Link className="button button-primary" href="/booking">
            Book appointment <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <Logo />
        <p>Salon appointments, made simple.</p>
        <div className="footer-links">
          <Link href="/policies">Policies</Link>
          <Link href="/faq">FAQ</Link>
          <Link href="/components">Design system</Link>
        </div>
      </div>
    </footer>
  );
}
