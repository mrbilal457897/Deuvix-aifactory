"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import localFont from "next/font/local";
import styles from "./hero.module.css";
import { FdeRoadmap } from "./FdeRoadmap";

const PanelPlaceholder = () => (
  <div aria-hidden="true" className="flex h-full w-full items-center justify-center bg-card" />
);
const SaraChat = dynamic(() => import("./SaraChat").then((m) => ({ default: m.SaraChat })), {
  ssr: false,
  loading: PanelPlaceholder,
});

const poppins = localFont({
  src: [
    { path: "../../../public/fonts/poppins-400.woff2", weight: "400", style: "normal" },
    { path: "../../../public/fonts/poppins-500.woff2", weight: "500", style: "normal" },
    { path: "../../../public/fonts/poppins-600.woff2", weight: "600", style: "normal" },
  ],
  variable: "--font-poppins",
  display: "swap",
});

const TABS = [
  { id: "sara", label: "Sara AI Assistant" },
  { id: "roadmap", label: "FDE Roadmap" },
] as const;

type TabId = (typeof TABS)[number]["id"];

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const [activeTab, setActiveTab] = useState<TabId>("sara");
  const tabRefs = useRef<Record<TabId, HTMLButtonElement | null>>({
    sara: null,
    roadmap: null,
  });

  // GSAP is lazy-loaded to keep it out of the initial bundle.
  // The hero text is visible in CSS from first paint (opacity:1);
  // only translateY animates so LCP isn't blocked by JS hydration.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    (async () => {
      const { default: gsap } = await import("gsap");
      const ctx = gsap.context(() => {
        gsap.fromTo(
          [".js-pill", ".js-label", ".js-sub", ".js-cta", ".js-panel"],
          { y: 28 },
          { y: 0, duration: 0.85, ease: "power3.out", stagger: 0.11 }
        );
        gsap.fromTo(
          ".js-h1",
          { y: 46 },
          { y: 0, duration: 1.1, ease: "power4.out", delay: 0.06 }
        );
      }, root);

      return () => ctx.revert();
    })();
  }, []);

  // Arrow-key navigation across the tablist.
  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const dir = e.key === "ArrowRight" ? 1 : -1;
    const idx = activeTab === "sara" ? 0 : 1;
    const next = TABS[(idx + dir + TABS.length) % TABS.length];
    setActiveTab(next.id);
    tabRefs.current[next.id]?.focus();
  }, [activeTab]);

  return (
    <section ref={rootRef} className={`${styles.hero} ${poppins.variable}`} aria-label="Introduction">
      <div className={styles.heroGlow} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={`${styles.pill} js-pill`}>
          <span className={styles.pillDot} aria-hidden="true" />
          Deuvix AI Factory — Now Accepting Clients
        </div>

        <div className={`${styles.monoRow} js-label`}>
          <span className={styles.monoLabel}>Manufacture / Deploy / Monetize</span>
          <span className={styles.monoRule} aria-hidden="true" />
        </div>

        {/* h1 — full width */}
        <h1 className={`${styles.h1} js-h1`}>
          Build your AI workforce,{" "}
          <span className={styles.h1Line2}>unit by unit.</span>
        </h1>

        {/* 2-column row */}
        <div className={styles.row}>
          {/* Left: text + CTAs */}
          <div className={styles.leftCol}>
            <p className={`${styles.sub} js-sub`}>
              Forward Deployed Engineers embed with your team and ship Digital FTEs — AI workers with human oversight built in.
            </p>

            <div className={`${styles.ctaRow} js-cta`}>
              <Link href="/book-a-call" className={`${styles.btn} ${styles.btnPrimary}`}>
                <span className={styles.btnBody}>Book a Call</span>
                <span className={styles.btnArrow} aria-hidden="true">
                  <ArrowRight size={20} strokeWidth={2.25} />
                </span>
              </Link>
              <Link href="/projects" className={`${styles.btn} ${styles.btnGhost}`}>
                <span className={styles.btnBody}>View our work</span>
                <span className={styles.btnArrow} aria-hidden="true">
                  <ArrowRight size={20} strokeWidth={2.25} />
                </span>
              </Link>
            </div>
          </div>

          {/* Right: tab switcher panel */}
          <div className={`${styles.rightCol} js-panel`}>
            <div role="tablist" aria-label="Live product preview" className={styles.tabBar} onKeyDown={handleKeyDown}>
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  ref={(el) => {
                    tabRefs.current[tab.id] = el;
                  }}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  aria-controls={`hero-panel-${tab.id}`}
                  id={`hero-tab-${tab.id}`}
                  tabIndex={activeTab === tab.id ? 0 : -1}
                  className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ""}`}
                  onClick={() => setActiveTab(tab.id)}
                >
                  <span className={styles.tabDot} aria-hidden="true" />
                  {tab.label}
                </button>
              ))}
            </div>

            <div className={styles.stage}>
              <div role="tabpanel" id="hero-panel-sara" aria-labelledby="hero-tab-sara" aria-hidden={activeTab !== "sara"} className={activeTab === "sara" ? "" : styles.viewHidden}>
                <SaraChat />
              </div>
              <div role="tabpanel" id="hero-panel-roadmap" aria-labelledby="hero-tab-roadmap" aria-hidden={activeTab !== "roadmap"} className={activeTab === "roadmap" ? styles.roadmapPanel : styles.viewHidden}>
                <FdeRoadmap active={activeTab === "roadmap"} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
