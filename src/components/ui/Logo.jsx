import React from "react";

const Logo = ({ className = "", showText = true }) => {
  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* SV Logo Mark */}
      <div className="flex flex-col items-center">
        {/* S & V Letters */}
        <div className="flex items-baseline leading-none font-sans font-black text-3xl sm:text-4xl">
          <span className="text-[#EC1C24] tracking-tighter">S</span>
          <span className="text-[#0054CE] tracking-tighter -ml-0.5">V</span>
        </div>
        {/* Underline bar */}
        <div className="w-10 sm:w-12 h-[2.5px] bg-[#0054CE] -mt-0.5" />
        {/* GRANITE spacer text */}
        <span className="text-[7px] sm:text-[8px] font-extrabold tracking-[0.25em] text-[#0054CE] mt-0.5 uppercase leading-none">
          GRANITE
        </span>
      </div>

      {/* Corporate Identity Text */}
      {showText && (
        <div className="flex flex-col justify-center border-l border-zinc-200 pl-3">
          <span className="text-xs sm:text-sm font-bold tracking-wider text-zinc-900 uppercase leading-none">
            Shree Vishwakarma
          </span>
          <span className="text-[8px] sm:text-[9px] tracking-[0.2em] text-zinc-500 font-medium uppercase mt-1">
            Granite & Italian Marble
          </span>
        </div>
      )}
    </div>
  );
};

export default Logo;
