"use client";

import { useState } from "react";
import ImageWithFallback from "../../components/ui/ImageWithFallback";
import { X, ZoomIn, Eye } from "lucide-react";

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxImage, setLightboxImage] = useState(null);

  const categories = ["All", "Kitchen", "Flooring", "Facade", "Bathroom"];

  const items = [
    {
      id: 1,
      category: "Kitchen",
      stone: "Black Galaxy Granite",
      location: "Luxury Penthouse Kitchen Counter",
      image: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80",
    },
    {
      id: 2,
      category: "Flooring",
      stone: "Statuario Italian Marble",
      location: "Grand Villa Foyer Flooring",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80",
    },
    {
      id: 3,
      category: "Bathroom",
      stone: "Carrara White Marble",
      location: "Modern Suite Bathroom Cladding",
      image: "https://images.unsplash.com/photo-1618220179428-22790b461013?w=800&q=80",
    },
    {
      id: 4,
      category: "Facade",
      stone: "Steel Grey Granite",
      location: "Corporate HQ Exterior Facade",
      image: "https://images.unsplash.com/photo-1600585153490-76fb20a32601?w=800&q=80",
    },
    {
      id: 5,
      category: "Flooring",
      stone: "Botticino Classico Marble",
      location: "Hotel Lobby Open Plan Floor",
      image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=800&q=80",
    },
    {
      id: 6,
      category: "Kitchen",
      stone: "Alaska White Granite",
      location: "Villa Dining Table & Backsplash",
      image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&q=80",
    },
    {
      id: 7,
      category: "Bathroom",
      stone: "Nero Marquina Marble",
      location: "Master Bath Vanity & Border Inlays",
      image: "https://images.unsplash.com/photo-1600573472591-ee6b68d14c68?w=800&q=80",
    },
    {
      id: 8,
      category: "Facade",
      stone: "Absolute Black Granite",
      location: "Minimalist Staircase Cladding",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800&q=80",
    },
  ];

  const filteredItems =
    activeCategory === "All"
      ? items
      : items.filter((item) => item.category === activeCategory);

  return (
    <main className="min-h-screen pt-28 pb-20 bg-zinc-55 bg-luxury-gradient text-zinc-800">
      {/* Title */}
      <section className="max-w-7xl mx-auto px-6 mb-12 text-center animate-fade-in">
        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
          Portfolio of Stone
        </span>
        <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-950">
          Our Projects & <span className="text-luxury-gold">Applications</span>
        </h1>
        <p className="mt-4 text-sm text-zinc-500 max-w-xl mx-auto">
          Explore how our premium granites and imported Italian marbles elevate modern architectures, villas, offices, and hotels.
        </p>
      </section>

      {/* Categories Filter Tabs */}
      <section className="max-w-7xl mx-auto px-6 mb-12 flex justify-center">
        <div className="flex gap-2 p-1.5 rounded-full bg-zinc-100 border border-zinc-200 overflow-x-auto max-w-full shadow-sm">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-zinc-900 text-white shadow-sm"
                  : "text-zinc-550 hover:text-zinc-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Masonry Grid */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 space-y-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group relative overflow-hidden rounded-2xl border border-zinc-200 cursor-pointer break-inside-avoid shadow-sm hover:shadow-lg hover:border-zinc-300 bg-white"
            >
              <div className="relative w-full overflow-hidden">
                {/* Image */}
                <ImageWithFallback
                  src={item.image}
                  alt={item.stone}
                  width={600}
                  height={600}
                  className="w-full h-auto object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Hover Details Overlay (keep dark gradient overlay on hover so text inside card remains readable!) */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/90 via-zinc-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

              {/* Static details showing on hover */}
              <div className="absolute bottom-0 left-0 right-0 p-5 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent pt-12 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 z-10">
                <span className="text-[10px] uppercase font-bold tracking-wider text-[#D4AF37]">
                  {item.category} &bull; {item.stone}
                </span>
                <h3 className="mt-1 text-sm sm:text-base font-bold text-white tracking-wide leading-tight">
                  {item.location}
                </h3>
                <div className="flex items-center gap-1.5 mt-2.5 text-zinc-200 text-xs font-medium">
                  <Eye className="w-3.5 h-3.5 text-[#0054CE]" />
                  <span>Expand Preview</span>
                </div>
              </div>

              {/* Small floating zoom action */}
              <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/90 backdrop-blur border border-zinc-200 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-4 h-4 text-zinc-650" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Preview */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-[100] bg-zinc-950/95 flex items-center justify-center p-4 sm:p-8 animate-fade-in"
          onClick={() => setLightboxImage(null)}
        >
          {/* Close trigger */}
          <button
            onClick={() => setLightboxImage(null)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-zinc-900/80 border border-zinc-800 text-zinc-300 flex items-center justify-center hover:bg-zinc-800 hover:text-white transition duration-300 z-[110]"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Lightbox box */}
          <div
            className="relative max-w-5xl max-h-[85vh] w-full flex flex-col items-center bg-zinc-900 border border-zinc-850 rounded-2xl overflow-hidden shadow-2xl animate-fade-in-up"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-[50vh] sm:h-[60vh] bg-zinc-950">
              <ImageWithFallback
                src={lightboxImage.image}
                alt={lightboxImage.stone}
                fill
                sizes="(max-width: 1024px) 100vw, 75vw"
                className="object-contain"
              />
            </div>
            
            {/* Info bar */}
            <div className="w-full bg-zinc-900 px-6 py-5 border-t border-zinc-850 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#D4AF37]">
                  {lightboxImage.category} &bull; {lightboxImage.stone}
                </span>
                <h2 className="mt-1 text-lg sm:text-xl font-bold text-white tracking-wide">
                  {lightboxImage.location}
                </h2>
              </div>
              <a
                href={`/contact?inquiry=${encodeURIComponent(lightboxImage.stone + " Project Quote")}`}
                className="px-5 py-2.5 text-center text-xs font-bold uppercase tracking-wider rounded-full bg-[#0054CE] text-white hover:bg-[#0041a3] transition duration-300 flex-shrink-0"
              >
                Inquire About Stone
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
