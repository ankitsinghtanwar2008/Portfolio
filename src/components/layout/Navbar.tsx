"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X, Linkedin, Github, Mail, Phone, CheckCircle2 } from "lucide-react";
import { site } from "@/data/site";
import { gsap } from "@/lib/gsap";

const navItems = [
  { label: "ABOUT", href: "/#about" },
  { label: "WORK", href: "/#work" },
  { label: "EXPERIENCE", href: "/#experience" },
  { label: "TECH SKILLS", href: "/#technical" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  // Pop-up (Toast) show karne ke liye state
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);

      const sections = navItems
        .map((item) => document.querySelector(item.href.replace("/", "")))
        .filter(Boolean);

      let current = "";

      sections.forEach((section) => {
        if (section) {
          const rect = section.getBoundingClientRect();
          if (rect.top <= 160) {
            current = `/#${section.id}`;
          }
        }
      });

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    const ctx = gsap.context(() => {
      gsap.from(".site-nav > *", {
        y: -18,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power3.out",
        delay: 0.5,
      });
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  // Copy to clipboard function
  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    setToastMessage(`${type} Copied!`);

    // 2.5 seconds baad pop-up gayab ho jayega
    setTimeout(() => {
      setToastMessage("");
    }, 2500);
  };

  return (
    <>
      {/* Jab message set hoga tabhi ye Pop-up dikhega */}
      {toastMessage && (
        <div className="toast-popup">
          <CheckCircle2 size={16} color="#000" />
          {toastMessage}
        </div>
      )}

      <header className={`site-nav ${scrolled ? "nav-scrolled" : ""}`}>
        {/* Left: floating pill (logo + links) */}
        <div className="nav-pill">
          <Link href="/" className="nav-brand" onClick={closeMenu}>
            AS<span>.</span>
          </Link>

          <nav className="nav-links">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={activeSection === item.href ? "active" : ""}
              >
                {item.label}
              </Link>
            ))}

            {/* Social Hover Dropdown */}
            <div className="dropdown-container">
              <span className="nav-dd-trigger">SOCIAL ▾</span>
              <div className="dropdown-menu dropdown-menu-sm">
                <div className="dropdown-header">Profiles</div>

                {/* LinkedIN link updated */}
                <a
                  href="https://www.linkedin.com/in/ankit-singh-71a6a133a/"
                  target="_blank"
                  rel="noreferrer"
                  className="dropdown-item"
                >
                  <div className="dropdown-icon"><Linkedin size={14} /></div>
                  LinkedIn
                </a>

                <a
                  href="https://github.com/ankitsinghtanwar2008"
                  target="_blank"
                  rel="noreferrer"
                  className="dropdown-item"
                >
                  <div className="dropdown-icon"><Github size={14} /></div>
                  GitHub
                </a>
              </div>
            </div>

            {/* Contact Hover Dropdown */}
            <div className="dropdown-container">
              <Link href="/contact" className="nav-dd-trigger">
                CONTACT ▾
              </Link>
              <div className="dropdown-menu dropdown-menu-lg">
                <div className="dropdown-header">Click to Copy</div>

                {/* Email Button (Copy on Click) */}
                <button
                  onClick={() => handleCopy("ankitsinghtanwar2008@gmail.com", "Mail")}
                  className="dropdown-item"
                >
                  <div className="dropdown-icon"><Mail size={14} /></div>
                  ankitsinghtanwar2008@gmail.com
                </button>

                {/* Phone Button (Copy on Click) */}
                <button
                  onClick={() => handleCopy("7851056138", "Contact No.")}
                  className="dropdown-item"
                >
                  <div className="dropdown-icon"><Phone size={14} /></div>
                  +91 7851056138
                </button>
              </div>
            </div>
          </nav>
        </div>

        {/* Right: separate button */}
        <div className="nav-contact-wrapper">
  <Link className="nav-contact" href="/contact">
    <span className="nav-contact-text">LET&apos;S TALK</span>
  </Link>
</div>

        <button
          className="nav-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}>
        <div className="mobile-menu-inner">
          <span className="mobile-menu-label">NAVIGATION / 2026</span>
          <nav>
            {navItems.map((item, index) => (
              <Link key={item.href} href={item.href} onClick={closeMenu}>
                <span>0{index + 1}</span>
                {item.label}
                <ArrowUpRight size={20} />
              </Link>
            ))}
            <Link href="/contact" onClick={closeMenu}>
              <span>05</span>
              CONTACT
              <ArrowUpRight size={20} />
            </Link>
          </nav>

          <Link href="/contact" className="mobile-menu-contact" onClick={closeMenu}>
            HAVE A PROJECT IN MIND? LET&apos;S TALK
            <ArrowUpRight size={16} />
          </Link>

          <span className="mobile-menu-footer">
            {site.name} © 2026
          </span>
        </div>
      </div>
    </>
  );
}