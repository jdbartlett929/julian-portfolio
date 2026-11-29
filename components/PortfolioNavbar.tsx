"use client";
import { useState } from "react";
import Link from "next/link";
export default function PortfolioNavbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-nav">
        <nav className="wrap">
          <Link className="wordmark" href="/" aria-label="Julian Bartlett home">
            <span>
              JB<span className="logo-dot">.</span>
            </span>
            Julian Bartlett
          </Link>
          <button
            className="menu-button"
            aria-expanded={open}
            aria-controls="main-navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? "Close ×" : "Menu +"}
          </button>
          <div
            id="main-navigation"
            className={`nav-links ${open ? "is-open" : ""}`}
          >
            <Link href="/#projects" onClick={() => setOpen(false)}>
              Work
            </Link>
            <Link href="/#about" onClick={() => setOpen(false)}>
              About
            </Link>
            <Link href="/#skills" onClick={() => setOpen(false)}>
              Toolkit
            </Link>
            <Link href="/#contact" onClick={() => setOpen(false)}>
              Contact
            </Link>
            <a
              className="nav-resume"
              href="/Julian-Bartlett-Resume-Summer-2027.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Resume ↗
            </a>
          </div>
        </nav>
      </header>
    </>
  );
}
