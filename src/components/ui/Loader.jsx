"use client";

import { useEffect, useState } from "react";
import SparkleOverlay from "./SparkleOverlay";

const loadingStates = [
  "Quarry Block Selection",
  "Laser Saw Calibration",
  "7-Stage Italian Polish",
  "SV Showroom Layout"
];

const Loader = ({ text }) => {
  const [isLoading, setIsLoading] = useState(true);
  const [textIdx, setTextIdx] = useState(0);
  const [progress, setProgress] = useState(0);
  const [fade, setFade] = useState(true);

  // Initial loading timeout (2.2 seconds total to show complete process)
  useEffect(() => {
    if (text) return;

    const loadingTimeout = setTimeout(() => {
      setIsLoading(false);
    }, 2200);

    return () => clearTimeout(loadingTimeout);
  }, [text]);

  // Cycle loading messages with a smooth fade in/out
  useEffect(() => {
    if (!isLoading || text) return;
    const msgTimer = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setTextIdx((prev) => (prev + 1) % loadingStates.length);
        setFade(true);
      }, 300);
    }, 1500);

    return () => clearInterval(msgTimer);
  }, [isLoading, text]);

  // Sync loading progress bar
  useEffect(() => {
    if (!isLoading || text) return;
    const interval = 30; // tick rate
    const step = (interval / 2200) * 100;

    const progTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100;
        return prev + step;
      });
    }, interval);

    return () => clearInterval(progTimer);
  }, [isLoading, text]);

  if (!isLoading && !text) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FDFDFD]/95 dark:bg-zinc-950/95 backdrop-blur-md">
      {/* Background marble ambient lighting dots - very subtle */}
      <div className="absolute top-1/4 left-1/4 w-[25vw] h-[25vw] bg-[#0054CE]/2 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[25vw] h-[25vw] bg-[#EC1C24]/1 rounded-full blur-[100px] pointer-events-none" />
      
      <SparkleOverlay color="gray" count={10} />

      {/* Minimal Loader Content Container */}
      <div className="flex flex-col items-center gap-4 text-center z-10">
        
        {/* Brand SVG Spinner */}
        <div className="relative w-20 h-20 flex items-center justify-center">
          {/* Thin elegant rotating gradient arc */}
          <svg className="absolute inset-0 w-full h-full animate-spin" style={{ animationDuration: '2s' }} viewBox="0 0 100 100">
            <circle
              cx="50"
              cy="50"
              r="44"
              stroke="currentColor"
              className="text-zinc-100 dark:text-zinc-900"
              strokeWidth="1.5"
              fill="none"
            />
            <circle
              cx="50"
              cy="50"
              r="44"
              stroke="url(#loader-grad)"
              strokeWidth="2"
              strokeDasharray="65 210"
              strokeLinecap="round"
              fill="none"
            />
            <defs>
              <linearGradient id="loader-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0054CE" />
                <stop offset="100%" stopColor="#EC1C24" />
              </linearGradient>
            </defs>
          </svg>
          
          {/* Center Monogram */}
          <div className="flex flex-col items-center select-none">
            <div className="flex items-baseline leading-none font-sans font-black text-xl">
              <span className="text-[#EC1C24] tracking-tighter">S</span>
              <span className="text-[#0054CE] tracking-tighter -ml-0.5">V</span>
            </div>
            <span className="text-[6px] font-extrabold uppercase text-[#0054CE] tracking-[0.2em] mt-0.5">
              Granite
            </span>
          </div>
        </div>

        {/* Dynamic status text */}
        <div className="h-10 flex flex-col justify-center items-center mt-2">
          <p 
            className={`text-[10px] font-bold uppercase tracking-[0.25em] text-zinc-700 dark:text-zinc-350 transition-opacity duration-300 ${
              fade ? "opacity-100" : "opacity-0"
            }`}
          >
            {text || loadingStates[textIdx]}
          </p>
          {!text && (
            <p className="text-[8px] font-medium text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.2em] mt-1">
              Fabricating Timeless Spaces
            </p>
          )}
        </div>

        {/* Interactive progress bar */}
        {!text && (
          <div className="w-32 h-[1.5px] bg-zinc-150 dark:bg-zinc-800 rounded-full overflow-hidden relative mt-1">
            <div 
              className="absolute inset-y-0 left-0 bg-gradient-to-r from-[#0054CE] to-[#EC1C24] transition-all duration-75"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

      </div>
    </div>
  );
};

export default Loader;
