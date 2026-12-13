"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="wrap">
        <div className="nav">
          <Link className="logo" href="/" onClick={() => setOpen(false)}>
            <span className="paw">ðŸ¾</span>
            <span>
              PAWS BOSTON<small>THE PET PROS</small>
            </span>
          </Link>
          <nav className="links">
            <Link href="/services">Services</Link>
            <Link href="/about">About</Link>
            <Link href="/franchise">Franchise</Link>
            <Link href="/contact">Contact</Link>
            <Link className="btn" href="/contact">
              Get Started â†’
            </Link>
          </nav>
          <button
            type="button"
            className="mobile-toggle"
            aria-label="Toggle menu"
            onClick={() => setOpen((prev) => !prev)}
          >
            â˜°
          </button>
        </div>
      </header>
      <nav className={`mobile-nav ${open ? "show" : ""}`}>
        <Link href="/services" onClick={() => setOpen(false)}>
          Services
        </Link>
        <Link href="/about" onClick={() => setOpen(false)}>
          About
        </Link>
        <Link href="/franchise" onClick={() => setOpen(false)}>
          Franchise
        </Link>
        <Link href="/contact" onClick={() => setOpen(false)}>
          Contact
        </Link>
        <a href="tel:+16176866805" onClick={() => setOpen(false)}>
          Call our team
        </a>
      </nav>
    </>
  );
}