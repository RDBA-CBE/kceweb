"use client";

import { useEffect, useState } from "react";

function useCountUp(value, duration = 1600) {
  const isString = typeof value === "string";
  const match = isString ? value.trim().match(/^(\d+(?:\.\d+)?)(.*)$/) : null;
  const target = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";

  const [display, setDisplay] = useState(target !== null ? `0${suffix}` : value);

  useEffect(() => {
    if (target === null) {
      setDisplay(value);
      return;
    }

    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      setDisplay(`${current}${suffix}`);

      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplay(`${target}${suffix}`);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [value, target, suffix, duration]);

  return target !== null ? display : value;
}

export default function StatCard({ value, label, isLast }) {
  const animatedValue = useCountUp(value);

  return (
    <div
      className="stat-card-inn"
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "6px",
        borderRight: isLast ? "none" : "1px solid #ccc",
        paddingRight: isLast ? "0" : "20px",
        paddingLeft: "20px",
      }}
    >
      <div
        className="stat-number"
        style={{ fontSize: "40px", fontWeight: 600, color: "#c34f00" }}
      >
        {animatedValue}
      </div>
      <div className="stat-label" style={{ fontSize: "17px", color: "#0b2545" }}>
        {label}
      </div>
    </div>
  );
}
