"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "@/lib/gsap";

type HeroButtonProps = {
  href: string;
  label: string;
  variant: "primary" | "ghost";
};

function HeroButton({ href, label, variant }: HeroButtonProps) {
  return (
    <a href={href} className={`hero-btn hero-btn--${variant}`}>
      {label}
    </a>
  );
}

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const hero = heroRef.current;

    if (!hero) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set(
          [
            ".hero-title-line",
            ".hero-description",
            ".hero-actions",
            ".hero-portrait",
          ],
          {
            opacity: 1,
            y: 0,
            clearProps: "transform",
          }
        );

        return;
      }

      const timeline = gsap.timeline({
        delay: 0.3,
        defaults: {
          ease: "power3.out",
        },
      });

      timeline
        .from(".hero-title-line", {
          yPercent: 110,
          rotation: 2,
          opacity: 0,
          stagger: 0.13,
          duration: 1.1,
          ease: "power4.out",
        })
        .from(
          ".hero-description, .hero-actions",
          {
            y: 20,
            opacity: 0,
            stagger: 0.15,
            duration: 0.8,
          },
          "-=0.5"
        )
        .from(
          ".hero-portrait",
          {
            scale: 1.08,
            opacity: 0,
            duration: 1.5,
            ease: "power3.out",
          },
          "-=1"
        );

      gsap.to(".hero-portrait img", {
        y: -12,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, hero);

    return () => ctx.revert();
  }, []);

  return (
    <section className="hero dark-section" id="top" ref={heroRef}>
      <div className="hero-grain" />

      <div className="hero-content">
        <div className="hero-main">
          <div className="hero-copy">
            <div className="hero-title-wrap">
              <h1>
                <span className="title-mask">
                  <span className="hero-title-line">CODE WITH</span>
                </span>

                <span className="title-mask">
                  <span className="hero-title-line title-outline">
                    PURPOSE
                  </span>
                </span>

                <span className="title-mask">
                  <span className="hero-title-line">
                    & CRAFT<span className="hero-period">.</span>
                  </span>
                </span>
              </h1>
            </div>

            <p className="hero-description">
              A developer and founder turning thoughtful ideas into
              meaningful technology, intelligent products and
              well-crafted digital experiences.
            </p>

            <div className="hero-actions">
              <HeroButton
                href="#work"
                label="Explore my work"
                variant="primary"
              />
              <HeroButton
                href="#about"
                label="More about me"
                variant="ghost"
              />
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-portrait">
              <Image
                src="/images/profile/ankit1.jpg"
                alt="Ankit Singh"
                fill
                priority
                sizes="(max-width: 768px) 85vw, 48vw"
                className="hero-portrait-image"
              />

              <div className="hero-portrait-overlay" />

              <span className="portrait-caption">ANKIT SINGH</span>
            </div>
          </div>
        </div>

        <div className="hero-bottom">
          <span className="hero-location">
            BASED IN INDIA · AVAILABLE WORLDWIDE
          </span>
        </div>
      </div>
    </section>
  );
}