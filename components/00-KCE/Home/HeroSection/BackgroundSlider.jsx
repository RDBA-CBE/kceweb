"use client";

import { useEffect, useState, useCallback } from "react";
import "./BackgroundSlider.css";

export default function BackgroundSlider({
  images = [],
  interval = 5000,
}) {
  const [current, setCurrent] = useState(0);
  const total = images.length;

  const goTo = useCallback(
    (index) => {
      if (total <= 1) return;
      setCurrent(((index % total) + total) % total);
    },
    [total]
  );

  const handlePrev = () => goTo(current - 1);
  const handleNext = () => goTo(current + 1);

  useEffect(() => {
    if (!images || total <= 1) return;

    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % total);
    }, interval);

    return () => clearInterval(timer);
  }, [images, total, interval, current]);

  if (!images || total === 0) {
    return null;
  }

  return (
    <div className="background-slider">
      {images.map((item, index) => {
        const src = typeof item === "string" ? item : item.src;
        const link = typeof item === "object" ? item.link : null;
        const slideContent = (
          <>
            <div
              className="background-slide-blur"
              style={{ backgroundImage: `url("${src}")` }}
            />
            <img
              src={src}
              alt=""
              className="background-slide-image"
              loading={index === 0 ? "eager" : "lazy"}
              draggable="false"
            />
          </>
        );
        return (
          <div
            key={`${src}-${index}`}
            className={`background-slide ${index === current ? "active" : ""}`}
          >
            {link ? (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "contents" }}
              >
                {slideContent}
              </a>
            ) : (
              slideContent
            )}
          </div>
        );
      })}

      {/* Modern Bottom Slider Navigation */}
      {total > 1 && (
        <div className="hero-slider-nav" aria-label="Banner navigation">
          <button
            type="button"
            className="hero-nav-arrow"
            onClick={handlePrev}
            aria-label="Previous slide"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="hero-nav-dots" role="tablist" aria-label="Choose slide">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={index === current}
                aria-label={`Go to slide ${index + 1}`}
                className={`hero-nav-dot ${index === current ? "active" : ""}`}
                onClick={() => goTo(index)}
              />
            ))}
          </div>

          <button
            type="button"
            className="hero-nav-arrow"
            onClick={handleNext}
            aria-label="Next slide"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
