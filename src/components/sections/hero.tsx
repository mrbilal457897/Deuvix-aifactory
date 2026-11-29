"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { BlurReveal } from "@/components/split-text";
import { BookCallButton } from "@/components/book-call-button";
import { useSiteConfig } from "@/hooks/use-site-config";
import styles from "./hero.module.css";

const leaderDefs = [
  { name: "Bilal Ali", role: "CO-FOUNDER / CEO", slot: "team-bilal" },
  { name: "Asadullah", role: "CO-Founder / CTO", slot: "team-asad" },
];

const ticks = [6, 26, 46, 66, 86];

export function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const subRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const { img } = useSiteConfig();

  // GSAP is lazy-loaded inside useEffect to keep it out of the initial bundle.
  // The hero text is visible in CSS from first paint (opacity:1);
  // only translateY animates so LCP isn't blocked by JS hydration.
  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;
    (async () => {
      const { default: gsap } = await import("gsap");
      if (cancelled) return;
      ctx = gsap.context(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(".hero-badge", { y: 28, opacity: 0, duration: 0.85 })
          .from(".hero-eyebrow", { y: 28, opacity: 0, duration: 0.85 }, "-=0.35")
          .from(headingRef.current, { y: 40, opacity: 0, duration: 0.8 }, "-=0.4")
          .from(subRef.current, { y: 30, opacity: 0, duration: 0.6 }, "-=0.45")
          .from(ctaRef.current, { y: 20, opacity: 0, duration: 0.5 }, "-=0.4")
          .from(".hero-rail", { opacity: 0, scaleY: 0, duration: 0.6, transformOrigin: "top center" }, "-=0.5")
          .from(".agent-card", { y: 40, opacity: 0, duration: 0.6 }, "-=0.3")
          .from(".team-card", { y: 40, opacity: 0, scale: 0.96, duration: 0.55, stagger: 0.15 }, "-=0.5")
          .from(".trust-badge", { scale: 0.7, opacity: 0, duration: 0.6, ease: "back.out(1.6)" }, "-=0.4");
      }, containerRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-svh flex items-center overflow-hidden pt-16 bg-background"
    >
      <div className="relative mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-14 w-full py-16 lg:py-20">
        <div className="flex flex-col lg:flex-row items-stretch">
          {/* Assembly rail */}
          <div className="relative h-0 w-full overflow-hidden pt-[45%] md:pt-[48%] lg:pt-[32%]">
            <div className={styles.rail} />
            {ticks.map((top) => (
              <div
                key={top}
                className="absolute left-0 w-3 h-px bg-primary opacity-55"
                style={{ top: `${top}%` }}
              />
            ))}
          </div>

          {/* Left: text + CTAs */}
          <div className={styles.leftCol}>
            <p className={`${styles.pill} js-pill`}>Deuvix AI Factory — Now Accepting Clients</p>

            <p className={`${styles.monoRow} js-label`}>
              <span className={styles.monoLabel}>Manufacture / Deploy / Monetize</span>
              <span className={styles.monoRule} aria-hidden="true" />
            </p>

            {/* h1 — full width */}
            <h1 className={`${styles.h1} js-h1`}>
              Build your AI workforce,{" "}
              <span className={styles.h1Line2}>unit by unit.</span>
            </h1>

            <p className={`${styles.sub} js-sub`}>
              We build Digital FTEs — AI workers that carry real workloads with your team,
              under the human oversight your process deserves.
            </p>

            <div className={`${styles.ctaRow} js-cta`}>
              <BookCallButton icon={null} size="lg" className={styles.btnPrimary}>
                Book a Call
              </BookCallButton>
              <Link href="/projects" className={`${styles.btn} ${styles.btnGhost}`}>
                <span className={styles.btnBody}>View our work</span>
                <span className={styles.btnArrow} aria-hidden="true">
                  <ArrowRight size={20} strokeWidth={2.25} />
                </span>
              </Link>
            </div>
          </div>

          {/* Right: mini-motif stage */}
          <div className={`${styles.rightCol} js-panel`}>
            <div className={styles.stage}>
              <div className={styles.deuvixStage}>
                <div className={styles.deuvixMark}>
                  <span className={styles.deuvixCh}>
                    <span className={styles.deuvixIn} data-l="D" style={{ "--c": "var(--foreground)" } as React.CSSProperties}>D</span>
                  </span>
                  <span className={styles.deuvixCh}>
                      <span className={styles.deuvixIn} data-l="e" style={{ "--c": "var(--foreground)" } as React.CSSProperties}>e</span>
                    </span>
                    <span className={styles.deuvixCh}>
                      <span className={styles.deuvixIn} data-l="u" style={{ "--c": "var(--foreground)" } as React.CSSProperties}>u</span>
                    </span>
                    <span className={styles.deuvixCh}>
                      <span className={styles.deuvixIn} data-l="v" style={{ "--c": "var(--foreground)" } as React.CSSProperties}>v</span>
                    </span>
                    <span className={styles.deuvixCh}>
                      <span className={styles.deuvixIn} data-l="i" style={{ "--c": "var(--foreground)" } as React.CSSProperties}>i</span>
                    </span>
                    <span className={styles.deuvixCh}>
                      <span className={styles.deuvixIn} data-l="x" style={{ "--c": "var(--foreground)" } as React.CSSProperties}>x</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </section>
  );
}
