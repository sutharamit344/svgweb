"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import ImageWithFallback from "../components/ui/ImageWithFallback";
import { ArrowRight, Compass, Sparkles, MapPin, Shield, ChevronLeft, ChevronRight } from "lucide-react";

const heroSlides = [
  {
    id: 1,
    num: "01",
    title: "Statuario Italian Marble",
    tagline: "Unrivaled Elegance",
    image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=1200&q=80",
    desc: "Breathtaking milk-white Italian slabs with bold, dramatic grey veins.",
    origin: "Apuan Alps, Italy",
    finish: "7-Stage Italian Polish",
    rating: "Premium Calibrated"
  },
  {
    id: 2,
    num: "02",
    title: "Calacatta Gold Marble",
    tagline: "Prestigious Sophistication",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80",
    desc: "Crisp marble with beautiful golden and honey-hued linear veins.",
    origin: "Apuania, Italy",
    finish: "Mirror High Gloss",
    rating: "Direct Quarry Select"
  },
  {
    id: 3,
    num: "03",
    title: "Black Galaxy Granite",
    tagline: "Cosmic Depth",
    image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1200&q=80",
    desc: "High gloss pitch-black granite flecked with copper and gold crystals.",
    origin: "Andhra Pradesh, India",
    finish: "Diamond Polished",
    rating: "High Density Calibrated"
  },
  {
    id: 4,
    num: "04",
    title: "Alaska White Granite",
    tagline: "Dynamic Movement",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&q=80",
    desc: "Frosty silver and white quartz structures with contrasting grey patterns.",
    origin: "Espírito Santo, Brazil",
    finish: "Premium Polished",
    rating: "Extra Durable Grade"
  }
];

export default function HeroSection() {
  const [active, setActive] = useState(0);
  const [laserActive, setLaserActive] = useState(false);

  // Trigger laser scan animation on index change
  useEffect(() => {
    setLaserActive(true);
    const timer = setTimeout(() => setLaserActive(false), 1400);
    return () => clearTimeout(timer);
  }, [active]);

  // Autoplay loop switching slides
  useEffect(() => {
    const loop = setInterval(() => {
      setActive((curr) => (curr + 1) % heroSlides.length);
    }, 8500);
    return () => clearInterval(loop);
  }, []);

  const handlePrev = () => {
    setActive((curr) => (curr - 1 + heroSlides.length) % heroSlides.length);
  };

  const handleNext = () => {
    setActive((curr) => (curr + 1) % heroSlides.length);
  };

  return (
    <section className="relative min-h-screen bg-transparent text-zinc-800 flex items-center pt-24 pb-16 overflow-hidden">
      
      {/* Laser line keyframes */}
      <style>{`
        @keyframes laserSweep {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}</style>

      {/* Subtle radial gradients in brand colors */}
      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-[#0054CE]/2.5 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[40vw] h-[40vw] bg-[#EC1C24]/1 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        
        {/* LEFT COLUMN: Editorial Presentation */}
        <div className="lg:col-span-5 flex flex-col items-start gap-5 sm:gap-8 animate-fade-in-up">
          
          {/* Logo Brand Header */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-zinc-400">
              Shree Vishwakarma
            </span>
            <div className="h-[1px] w-12 bg-zinc-200" />
          </div>

          {/* Creative Brand Typography */}
          <h1 className="font-serif font-light text-4xl sm:text-5xl md:text-6xl lg:text-[4.2rem] text-zinc-950 leading-[1.1] tracking-tight">
            Curating Earth&apos;s <br />
            <span className="font-sans font-black text-zinc-950 text-gradient text-3xl sm:text-4xl md:text-[3.5rem] tracking-tight block mt-1 uppercase">
              Most Exquisite
            </span>
            Surfaces
          </h1>

          <p className="text-zinc-550 text-xs sm:text-sm sm:text-base leading-relaxed max-w-xl font-light">
            Direct importers and master fabricators of architectural-grade stone. Hand-selected for luxury residences, commercial facades, and sacred temple flooring. Crafted with precision, polished for eternity.
          </p>

          {/* Action CTAs */}
          <div className="flex flex-wrap items-center gap-4 sm:gap-6 mt-2">
            <Link
              href="/granite"
              className="px-6 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#0054CE] text-white text-[11px] sm:text-xs font-semibold uppercase tracking-widest hover:bg-[#0041a3] hover:shadow-lg hover:shadow-[#0054CE]/20 transition-all duration-300 shadow-sm"
            >
              Explore Collection
            </Link>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-[11px] sm:text-xs font-bold uppercase tracking-widest text-zinc-650 hover:text-zinc-950 transition duration-200"
            >
              <span>Consult Architect</span>
              <ArrowRight className="w-4 h-4 text-[#0054CE] transition-transform group-hover:translate-x-1" />
            </Link>
          </div>

          {/* Showroom stats bar */}
          <div className="mt-4 sm:mt-8 pt-4 sm:pt-8 border-t border-zinc-200/80 w-full flex items-baseline gap-6 sm:gap-8">
            <div>
              <p className="text-xl sm:text-2xl font-black text-zinc-950">80+</p>
              <p className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-zinc-400 mt-0.5">Slabs in Stock</p>
            </div>
            <div className="border-l border-zinc-200 pl-6 sm:pl-8">
              <p className="text-xl sm:text-2xl font-black text-zinc-950">15+</p>
              <p className="text-[9px] sm:text-[10px] uppercase font-bold tracking-wider text-zinc-400 mt-0.5">Years Sourcing</p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Creative Visualizers (Split Desktop / Mobile) */}
        
        {/* 1. DESKTOP VIEW: Interactive 3D Showroom Accordion Rack (Visible on MD and up) */}
        <div className="hidden md:flex lg:col-span-7 flex-col gap-6 w-full">
          <div className="flex justify-between items-center px-2">
            <span className="text-[10px] uppercase font-extrabold tracking-wider text-zinc-400 flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-[#0054CE] animate-spin-slow" />
              Interactive 3D Showroom Rack
            </span>
            <span className="text-xs font-semibold text-zinc-400">
              Click slabs to preview
            </span>
          </div>

          {/* Perspective Wrapper */}
          <div className="[perspective:1200px] w-full flex gap-4 items-center h-[500px]">
            {heroSlides.map((slide, idx) => {
              const isActive = idx === active;
              return (
                <div
                  key={slide.id}
                  onClick={() => setActive(idx)}
                  className={`relative rounded-3xl overflow-hidden border transition-all duration-700 ease-out cursor-pointer h-full ${
                    isActive 
                      ? "flex-[4.5] border-[#0054CE]/40 shadow-2xl z-20 bg-white" 
                      : "flex-[1.2] border-zinc-200/60 opacity-60 grayscale hover:opacity-95 hover:grayscale-0 z-10 bg-zinc-100"
                  }`}
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isActive 
                      ? "rotateY(0deg) translateZ(15px)" 
                      : "rotateY(-24deg) translateZ(-40px) rotateX(2deg)"
                  }}
                >
                  {/* Dynamic Slab Image */}
                  <ImageWithFallback
                    src={slide.image}
                    alt={slide.title}
                    fill
                    sizes="(max-width: 1024px) 70vw, 40vw"
                    className={`object-cover transition-transform duration-700 ${
                      isActive ? "scale-103" : "scale-100"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/50 via-transparent to-transparent pointer-events-none" />

                  {/* Active Laser Sweeping Indicator Line */}
                  {isActive && laserActive && (
                    <div 
                      className="absolute left-0 right-0 h-[3px] bg-gradient-to-r from-transparent via-[#0054CE] to-transparent shadow-[0_0_12px_rgba(0,84,206,1)] z-30 pointer-events-none"
                      style={{ animation: "laserSweep 1.4s ease-in-out forwards" }}
                    />
                  )}

                  {/* Vertical Numeral tag for Inactive Slabs */}
                  {!isActive && (
                    <div className="absolute inset-0 flex flex-col justify-between p-4 z-10 items-center">
                      <span className="text-xs font-bold text-white bg-zinc-950/60 px-2 py-0.5 rounded-full backdrop-blur-xs">
                        {slide.num}
                      </span>
                      <div className="writing-mode-vertical text-white text-[9px] uppercase font-bold tracking-widest bg-zinc-950/50 px-1.5 py-3 rounded-md backdrop-blur-xs select-none">
                        {slide.title.split(" ")[0]}
                      </div>
                    </div>
                  )}

                  {/* Interactive Details Overlay Card (only visible on Active Expanded Slab) */}
                  <div 
                    className={`absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border border-zinc-200/60 p-5 rounded-2xl z-20 flex flex-col justify-between gap-3 shadow-md transition-all duration-500 delay-150 ${
                      isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
                    }`}
                  >
                    <div>
                      <span className="text-[9px] uppercase font-bold tracking-[0.2em] text-[#0054CE] flex items-center gap-1">
                        <Sparkles className="w-3 h-3 animate-pulse" />
                        {slide.tagline}
                      </span>
                      <h3 className="text-base font-serif font-normal text-zinc-950 tracking-wide mt-1">
                        {slide.title}
                      </h3>
                      <p className="text-zinc-550 text-[11px] mt-0.5 leading-relaxed">
                        {slide.desc}
                      </p>
                    </div>

                    {/* Specification tags */}
                    <div className="flex gap-x-4 pt-2.5 border-t border-zinc-150 text-[10px] text-zinc-650">
                      <div className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#EC1C24]" />
                        <span>Origin: <strong className="text-zinc-900 font-semibold">{slide.origin}</strong></span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Shield className="w-3 h-3 text-[#0054CE]" />
                        <span>Finish: <strong className="text-zinc-900 font-semibold">{slide.finish.split(" ")[0]}</strong></span>
                      </div>
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        </div>

        {/* 2. MOBILE VIEW: Touch-Optimized Slider Card (Visible below MD) */}
        <div className="flex md:hidden flex-col gap-4 w-full mt-4 animate-fade-in">
          
          <span className="text-[9px] uppercase font-extrabold tracking-wider text-zinc-450 flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#0054CE]" />
            Showroom Showcase
          </span>

          {/* Slab Card Frame */}
          <div className="relative h-[290px] w-full rounded-2xl overflow-hidden border border-zinc-200/80 bg-zinc-50 shadow-md">
            <ImageWithFallback
              src={heroSlides[active].image}
              alt={heroSlides[active].title}
              fill
              sizes="90vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/70 via-transparent to-transparent" />

            {/* Laser Line animation on Mobile */}
            {laserActive && (
              <div 
                className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-[#0054CE] to-transparent shadow-[0_0_8px_rgba(0,84,206,1)] z-30 pointer-events-none"
                style={{ animation: "laserSweep 1.4s ease-in-out forwards" }}
              />
            )}

            {/* Left/Right overlay arrow selectors */}
            <button 
              onClick={handlePrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center border border-zinc-200 shadow-sm active:scale-95 transition-all z-20"
              aria-label="Previous Slab"
            >
              <ChevronLeft className="w-4 h-4 text-zinc-800" />
            </button>

            <button 
              onClick={handleNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/80 backdrop-blur-xs flex items-center justify-center border border-zinc-200 shadow-sm active:scale-95 transition-all z-20"
              aria-label="Next Slab"
            >
              <ChevronRight className="w-4 h-4 text-zinc-800" />
            </button>

            {/* Specification Badge overlay */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md border border-zinc-200/60 p-3.5 rounded-xl flex flex-col gap-1 shadow-sm">
              <span className="text-[8px] uppercase font-bold tracking-[0.2em] text-[#0054CE]">
                {heroSlides[active].tagline}
              </span>
              <h3 className="text-xs font-bold text-zinc-950">
                {heroSlides[active].title}
              </h3>
              <p className="text-[10px] text-zinc-500 truncate">
                Origin: {heroSlides[active].origin} &bull; {heroSlides[active].finish.split(" ")[0]}
              </p>
            </div>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-1">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActive(idx)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  idx === active ? "bg-[#0054CE] w-3" : "bg-zinc-300"
                }`}
                aria-label={`Slide ${idx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
