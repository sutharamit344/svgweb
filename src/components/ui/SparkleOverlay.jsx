"use client";

import { useEffect, useState } from "react";

const SparkleOverlay = ({ count = 14, color = "white" }) => {
  const [sparkles, setSparkles] = useState([]);

  // create sparkles once
  useEffect(() => {
    const initial = Array.from({ length: count }).map(() => ({
      id: Math.random().toString(36).slice(2),
      top: Math.random() * 100,
      left: Math.random() * 100,
      size: Math.random() * 6 + 3,
      duration: Math.random() * 4 + 3,
    }));

    setSparkles(initial);
  }, [count]);

  // gently move sparkles
  useEffect(() => {
    const interval = setInterval(() => {
      setSparkles((prev) =>
        prev.map((s) => ({
          ...s,
          top: Math.min(100, Math.max(0, s.top + (Math.random() * 10 - 5))),
          left: Math.min(100, Math.max(0, s.left + (Math.random() * 10 - 5))),
        }))
      );
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {sparkles.map((s) => (
        <span
          key={s.id}
          className={`
            absolute rounded-full opacity-70
            transition-all ease-in-out
            animate-sparkle
            ${color === "gold" ? "bg-amber-300" : "bg-white"}
          `}
          style={{
            top: `${s.top}%`,
            left: `${s.left}%`,
            width: `${s.size}px`,
            height: `${s.size}px`,
            transitionDuration: "2.5s",
            animationDuration: `${s.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

export default SparkleOverlay;
