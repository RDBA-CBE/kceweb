"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import "./PlacementBanner.css";

const STATS = [
  {
    value: 1544,
    suffix: "+",
    label: "Placements",
    sub: "Students Placed",
    progress: "92%",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    value: 232,
    suffix: "+",
    label: "Companies",
    sub: "Top Recruiters",
    progress: "84%",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M8 2v4M16 2v4M3 10h18" />
        <path d="M9 15l2 2 4-4" />
      </svg>
    ),
  },
  {
    value: 43,
    suffix: "",
    label: "LPA - Max Salary",
    sub: "Highest Package",
    progress: "96%",
    featured: true,
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6" />
        <path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18" />
        <path d="M4 22h16" />
        <path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22" />
        <path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22" />
        <path d="M18 2H6v7a6 6 0 0 0 12 0V2Z" />
      </svg>
    ),
  },
];

const CountUp = ({ end, active }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1600;
    const startTime = performance.now();
    let frameId;

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * end));
      if (progress < 1) {
        frameId = requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    frameId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frameId);
  }, [end, active]);

  return <>{count}</>;
};

export default function PlacementBanner() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <section className="placementIntro">
        <div className="placementIntroInner">
          <div className="placementIntroContent">
            <span className="placementIntroBadge">
              <span className="placementIntroDot" aria-hidden="true" />
              Career Excellence
            </span>
            <h2>TRAINING &amp; PLACEMENT</h2>
            <p>
              The placement cell takes immense effort in guiding the students
              for their successful career. The college has active MoUs &amp;
              Centers of Excellence with various industries. The college is
              visited by multinational companies year after year and has a
              strong placement record.
            </p>
            <div className="placementIntroTags">
              <span>Active Industry MoUs</span>
              <span>Centers of Excellence</span>
              <span>Global MNC Recruiters</span>
            </div>
          </div>

          <div className="placementIntroMedia">
            <img
              src="/images/kce/home/placement.webp"
              alt="KCE Training and Placement"
              className="placementIntroImage"
            />
          </div>
        </div>
      </section>

      {/* Temporarily hidden — keep intro section visible */}
      {/* <section
        ref={sectionRef}
        className={`placement ${inView ? "placement--visible" : ""}`}
      >
        <div className="placementOverlay">
          <span className="placementOrb placementOrb--one" aria-hidden="true" />
          <span className="placementOrb placementOrb--two" aria-hidden="true" />
          <div className="placementContainer">
            <div className="placementLeft">
              <span className="placementBadge">
                <span className="placementBadgeDot" aria-hidden="true" />
                Career Excellence
              </span>
              <h2>Placement &amp; Training</h2>
              <p>
                The placement cell takes immense effort in guiding the students
                for their successful career. The college has active MoUs &amp;
                Centers of Excellence with various industries. The college is
                visited by multinational companies year after year and has a
                strong placement record.
              </p>
              <Link
                href="/placement-overview"
                className="kce-btn-primary rbt-btn hover-icon-reverse mt-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                <span className="icon-reverse-wrapper">
                  <span className="btn-text">Know More</span>
                  <span className="btn-icon">
                    <i className="feather-arrow-right"></i>
                  </span>
                  <span className="btn-icon">
                    <i className="feather-arrow-right"></i>
                  </span>
                </span>
              </Link>
            </div>
            <div className="placementStats">
              {STATS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`placementCard ${item.featured ? "placementCard--featured" : ""}`}
                  style={{
                    "--delay": `${idx * 140}ms`,
                    "--progress": item.progress,
                  }}
                >
                  <div className="placementCardIcon">{item.icon}</div>
                  <div className="placementCardBody">
                    <h3>
                      <CountUp end={item.value} active={inView} />
                      {item.suffix && (
                        <span className="placementSuffix">{item.suffix}</span>
                      )}
                    </h3>
                    <span className="placementCardLabel">{item.label}</span>
                    <small className="placementCardSub">{item.sub}</small>
                  </div>
                  <div className="placementCardBar" aria-hidden="true">
                    <span />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section> */}
    </>
  );
}
