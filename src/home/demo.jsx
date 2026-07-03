import { useEffect, useRef, useState } from "react";
import { graniteList } from "../product/productsData";

const Demo = () => {
  const [active, setActive] = useState(0);
  const timerRef = useRef(null);
  const DURATION = 8000;

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);

    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % graniteList.length);
    }, DURATION);
  };

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, [active]);

  return (
    <section className="relative h-screen bg-black overflow-hidden">
      {/* Background image */}
      <img
        src={graniteList[active].image}
        alt={graniteList[active].name}
        className="absolute inset-0 w-full h-full object-cover scale-105 transition-all duration-1000"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

      {/* Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex items-center">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-widest text-amber-400">
            Premium Granite Collection
          </p>

          <h1 className="mt-4 text-4xl md:text-5xl font-semibold text-white leading-tight">
            {graniteList[active].name}
          </h1>

          <p className="mt-4 text-gray-300 leading-relaxed">
            {graniteList[active].description}
          </p>

          {/* Usage */}
          <div className="flex flex-wrap gap-3 mt-6">
            {graniteList[active].usage.map((u) => (
              <span
                key={u}
                className="text-xs px-4 py-2 rounded-full border border-white/10 bg-white/5 text-gray-300"
              >
                {u}
              </span>
            ))}
          </div>

          {/* CTA */}
          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 rounded-lg bg-amber-500 text-black text-sm font-medium hover:bg-amber-400 transition">
              View Details
            </button>
            <button className="px-6 py-3 rounded-lg border border-white/20 text-white text-sm hover:bg-white/10 transition">
              Get Quote
            </button>
          </div>
        </div>
      </div>

      {/* Thumbnails */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-4 z-20">
        {graniteList.map((item, index) => {
          const isActive = index === active;

          return (
            <button
              key={item.id}
              onClick={() => setActive(index)}
              onMouseEnter={() => clearInterval(timerRef.current)}
              onMouseLeave={resetTimer}
              className={`
                relative h-20 w-28 rounded-xl overflow-hidden
                border transition-all duration-500
                ${isActive ? "border-amber-500 scale-105" : "border-white/10 opacity-60"}
              `}
            >
              <img
                src={item.image}
                alt={item.name}
                className="h-full w-full object-cover"
              />

              {/* Progress bar */}
              {isActive && (
                <span
                  className="absolute bottom-0 left-0 h-[2px] bg-amber-500 animate-[progress_8s_linear]"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Animation */}
      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
};

const PremiumSplitHero = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % graniteList.length);
    }, 9000);
    return () => clearInterval(id);
  }, []);

  const item = graniteList[active];

  return (
    <section className="min-h-screen bg-neutral-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* LEFT – Content */}
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-widest text-amber-400">
            Natural Stone Collection
          </p>

          <h1 className="mt-4 text-4xl md:text-5xl font-semibold leading-tight">
            {item.name}
          </h1>

          <p className="mt-5 text-gray-400 leading-relaxed">
            {item.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {item.usage.map((u) => (
              <span
                key={u}
                className="text-xs px-4 py-2 rounded-full border border-white/10 bg-white/5"
              >
                {u}
              </span>
            ))}
          </div>

          <div className="mt-10 flex gap-4">
            <button className="px-6 py-3 rounded-lg bg-amber-500 text-black text-sm font-medium hover:bg-amber-400 transition">
              View Details
            </button>
            <button className="px-6 py-3 rounded-lg border border-white/20 text-sm hover:bg-white/10 transition">
              Get Quote
            </button>
          </div>
        </div>

        {/* RIGHT – Interactive Selector */}
        <div className="relative h-[520px] rounded-3xl overflow-hidden border border-white/10">
          
          {/* Active Image */}
          <img
            src={item.image}
            alt={item.name}
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
          />

          <div className="absolute inset-0 bg-gradient-to-l from-black/60 via-black/20 to-transparent" />

          {/* Selector */}
          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col gap-4">
            {graniteList.slice(0, 6).map((g, i) => (
              <button
                key={g.id}
                onClick={() => setActive(i)}
                className={`
                  h-12 w-12 rounded-full overflow-hidden border transition
                  ${i === active ? "border-amber-400 scale-110" : "border-white/20 opacity-60"}
                `}
              >
                <img
                  src={g.image}
                  alt={g.name}
                  className="h-full w-full object-cover"
                />
              </button>
            ))}
          </div>

          {/* Label */}
          <div className="absolute bottom-6 left-6">
            <p className="text-sm text-gray-300">
              {item.color} Granite
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

const LuxuryGalleryHero = () => {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % graniteList.length);
    }, 10000);
    return () => clearInterval(id);
  }, []);

  const item = graniteList[active];

  return (
    <section className="relative min-h-screen bg-neutral-950 overflow-hidden">
      
      {/* Background image */}
      <img
        src={item.image}
        alt={item.name}
        className="absolute inset-0 w-full h-full object-cover scale-105 transition-transform duration-1000"
      />

      {/* Dim overlay */}
      <div className="absolute inset-0 bg-black/65" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
        
        {/* Left rail */}
        <div className="hidden lg:flex flex-col gap-6">
          {graniteList.slice(0, 5).map((g, i) => (
            <button
              key={g.id}
              onClick={() => setActive(i)}
              className={`
                text-left transition
                ${i === active ? "text-amber-400" : "text-gray-400 hover:text-white"}
              `}
            >
              <p className="text-sm font-medium">{g.name}</p>
              <span className="block mt-1 h-px bg-white/10 w-24" />
            </button>
          ))}
        </div>

        {/* Center image focus */}
        <div className="relative lg:col-span-2 rounded-3xl overflow-hidden border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.7)]">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-[520px] object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

          {/* Floating info panel */}
          <div className="absolute bottom-6 left-6 right-6 backdrop-blur-xl bg-black/60 border border-white/10 rounded-2xl p-6">
            <p className="text-xs uppercase tracking-widest text-amber-400">
              {item.color} Granite
            </p>

            <h2 className="mt-2 text-2xl font-semibold text-white">
              {item.name}
            </h2>

            <p className="mt-3 text-sm text-gray-300 line-clamp-2">
              {item.description}
            </p>

            <div className="mt-4 flex gap-3">
              <button className="px-5 py-2 rounded-lg bg-amber-500 text-black text-sm hover:bg-amber-400 transition">
                View Details
              </button>
              <button className="px-5 py-2 rounded-lg border border-white/20 text-sm hover:bg-white/10 transition">
                Enquire
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const SwipeHero = () => {
  const [active, setActive] = useState(0);
  const startX = useRef(0);
  const timerRef = useRef(null);
  const DURATION = 9000;

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % graniteList.length);
    }, DURATION);
  };

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, [active]);

  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
    clearInterval(timerRef.current);
  };

  const onTouchEnd = (e) => {
    const diff = startX.current - e.changedTouches[0].clientX;
    if (diff > 50) setActive((a) => (a + 1) % graniteList.length);
    if (diff < -50)
      setActive((a) => (a - 1 + graniteList.length) % graniteList.length);
    resetTimer();
  };

  const item = graniteList[active];

  return (
    <section
      className="relative h-screen bg-black overflow-hidden"
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      {/* Image */}
      <img
        src={item.image}
        alt={item.name}
        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-700"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/20" />

      {/* Desktop content */}
      <div className="hidden md:flex relative z-10 h-full max-w-7xl mx-auto px-6 items-center">
        <div className="max-w-lg">
          <p className="text-xs uppercase tracking-widest text-amber-400">
            Premium Granite
          </p>
          <h1 className="mt-4 text-5xl font-semibold text-white">
            {item.name}
          </h1>
          <p className="mt-4 text-gray-300">
            {item.description}
          </p>

          <div className="mt-8 flex gap-4">
            <button className="px-6 py-3 rounded-lg bg-amber-500 text-black text-sm hover:bg-amber-400 transition">
              View Details
            </button>
            <button className="px-6 py-3 rounded-lg border border-white/20 text-sm hover:bg-white/10 transition">
              Get Quote
            </button>
          </div>
        </div>
      </div>

      {/* Mobile glass panel */}
      <div className="md:hidden absolute bottom-0 left-0 right-0 z-10">
        <div className="backdrop-blur-xl bg-black/70 border-t border-white/10 rounded-t-3xl p-6">
          <p className="text-xs uppercase tracking-widest text-amber-400">
            {item.color} Granite
          </p>
          <h2 className="mt-2 text-2xl font-semibold text-white">
            {item.name}
          </h2>
          <p className="mt-2 text-sm text-gray-300 line-clamp-2">
            {item.description}
          </p>

          <div className="mt-4 flex gap-3">
            <button className="flex-1 py-3 rounded-lg bg-amber-500 text-black text-sm">
              Details
            </button>
            <button className="flex-1 py-3 rounded-lg border border-white/20 text-sm">
              Quote
            </button>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="absolute bottom-28 md:bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {graniteList.map((_, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            className={`h-2.5 rounded-full transition-all
              ${i === active ? "w-8 bg-amber-400" : "w-2.5 bg-white/40"}
            `}
          />
        ))}
      </div>
    </section>
  );
};


const ArchitecturalHero = () => {
  const [active, setActive] = useState(0);
  const item = graniteList[active];

  return (
    <section className="bg-neutral-100 py-20">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-3 gap-10 items-center">

        {/* LEFT – Product Image */}
        <div className="relative lg:col-span-2 rounded-3xl overflow-hidden bg-neutral-200">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-[420px] object-cover"
          />

          {/* Minimal info overlay */}
          <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur rounded-2xl px-6 py-4 max-w-md">
            <p className="text-xs uppercase tracking-widest text-neutral-500">
              {item.color} Granite
            </p>
            <h2 className="mt-1 text-2xl font-semibold text-neutral-900">
              {item.name}
            </h2>
          </div>
        </div>

        {/* RIGHT – Interactive List */}
        <div className="flex flex-col gap-4">
          {graniteList.slice(0, 6).map((g, i) => (
            <button
              key={g.id}
              onClick={() => setActive(i)}
              className={`
                text-left rounded-2xl px-5 py-4 transition
                border
                ${
                  i === active
                    ? "bg-neutral-900 text-white border-neutral-900"
                    : "bg-white text-neutral-700 border-neutral-200 hover:border-neutral-400"
                }
              `}
            >
              <p className="text-sm font-medium">{g.name}</p>
              <p className="text-xs mt-1 opacity-70">{g.usage[0]}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ArchitecturalHero;

