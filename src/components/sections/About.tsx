"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { gsap } from "@/lib/gsap";

// Image paths yahin se change kar sakta hai.
// Ye files `public/images/profile/` me honi chahiye aur git me tracked bhi
// (git ls-files me ankit1.jpg aur ankit2.jpg dikh rahi thi).
const BACKGROUND_IMAGE = "/images/profile/ankit2.jpg";
const PROFILE_IMAGE = "/images/profile/ankit2.jpg";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Reduced motion: kuch hide hi nahi karte, sab seedha visible rahega.
    if (prefersReducedMotion) return;

    const ctx = gsap.context(() => {
      // Initial hidden state JS se set hoti hai (CSS me opacity: 0 nahi hai),
      // taaki agar animation kisi wajah se na chale to bhi content/image dikhe.
      gsap.set(".about-heading", { y: 35, opacity: 0 });
      gsap.set(".about-photo", { scale: 0.94, opacity: 0 });
      gsap.set(".about-description", { y: 25, opacity: 0 });
      gsap.set(".about-link", { y: 15, opacity: 0 });
    }, section);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;

        // ctx.add se timeline bhi scope me rehti hai aur cleanup pe revert hoti hai
        ctx.add(() => {
          gsap
            .timeline()
            .to(".about-heading", {
              y: 0,
              opacity: 1,
              duration: 0.8,
              ease: "power3.out",
            })
            .to(
              ".about-photo",
              {
                scale: 1,
                opacity: 1,
                duration: 1.1,
                ease: "power3.out",
              },
              "-=0.4"
            )
            .to(
              ".about-description",
              {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out",
              },
              "-=0.5"
            )
            .to(
              ".about-link",
              {
                y: 0,
                opacity: 1,
                duration: 0.6,
                ease: "power3.out",
              },
              "-=0.3"
            );
        });

        observer.disconnect();
      },
      // threshold 0.2 mobile pe fail ho sakta tha (section bahut lamba hota hai,
      // uska 20% kabhi screen me aata hi nahi). Isliye threshold 0.
      { threshold: 0, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(section);

    return () => {
      observer.disconnect();
      ctx.revert();
    };
  }, []);

  return (
    <section className="about-section" id="about" ref={sectionRef}>
      <div className="about-background" aria-hidden="true">
        <Image
          src={BACKGROUND_IMAGE}
          alt=""
          fill
          sizes="100vw"
          quality={75}
          className="about-background-image"
        />
      </div>

      <div className="about-background-overlay" />

      <div className="about-card">
        <div className="about-card-top">
          <h2 className="about-heading">ABOUT</h2>

          <nav className="about-card-navigation" aria-label="About navigation">
            <a href="#work">WORK</a>
            <a href="#experience">EXPERIENCE</a>
            <Link href="/contact">CONTACT</Link>
          </nav>
        </div>

        <div className="about-card-content">
          <div className="about-photo">
            <Image
              src={PROFILE_IMAGE}
              alt="Ankit Singh"
              fill
              sizes="(max-width: 900px) min(100vw, 420px), 42vw"
              quality={85}
              className="about-photo-image"
            />

            <span className="about-photo-caption">ANKIT SINGH</span>
          </div>

          <div className="about-text">
            <span className="about-eyebrow">
              DEVELOPER · FOUNDER · TECHNOLOGY ENTHUSIAST
            </span>

            <h3>
              Building ideas into
              <span> meaningful technology.</span>
            </h3>

            <p className="about-description">
              I&apos;m Ankit Singh, a Computer Science student at COER
              University, Roorkee, specializing in Artificial
              Intelligence and Machine Learning.
            </p>

            <p className="about-description">
              I enjoy building products from the ground up — from
              understanding a problem and designing its architecture
              to developing full-stack applications and exploring
              intelligent technology.
            </p>

            <p className="about-description">
              As the founder of KhetHub, I&apos;m working on technology-driven
              solutions for agriculture. I&apos;m also interested in
              cybersecurity research, product engineering and
              creating technology that solves real-world problems.
            </p>

            <Link href="/contact" className="about-link">
              LET&apos;S CONNECT
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>

        <div className="about-card-bottom">
          <span>COMPUTER SCIENCE · AI &amp; MACHINE LEARNING</span>
          <span>INDIA</span>
        </div>
      </div>
    </section>
  );
}