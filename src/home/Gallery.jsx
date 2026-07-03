"use client";

import { useState } from "react";
import ImageWithFallback from "../components/ui/ImageWithFallback";

const images = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b",
  "https://images.unsplash.com/photo-1615873968403-89e068629265",
  "https://images.unsplash.com/photo-1588854337221-4cf9fa96059c",
  "https://images.unsplash.com/photo-1618220179428-22790b461013",
  "https://images.unsplash.com/photo-1600585153490-76fb20a32601",
  "https://cdn.msisurfaces.com/images/roomscenes/medium/black-galaxy-a.jpg",
  "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b",
];

const Gallery = () => {
  const [activeImage, setActiveImage] = useState(null);

  return (
    <section
      id="gallery"
      className="relative bg-gray-950 text-white py-24 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-amber-600 text-xs font-semibold tracking-widest uppercase">
            Gallery
          </span>
          <h2 className="mt-3 text-4xl font-semibold tracking-tight">
            Granite in Real Spaces
          </h2>
          <p className="mt-4 text-gray-400">
            A glimpse of how our granite transforms kitchens, floors,
            staircases, and architectural spaces.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="mt-16 columns-2 md:columns-3 gap-6 space-y-6">
          {images.map((src, i) => (
            <div
              key={i}
              onClick={() => setActiveImage(src)}
              className="group relative overflow-hidden rounded-2xl cursor-pointer"
            >
              <ImageWithFallback
                src={src}
                alt="Granite project"
                width={500}
                height={500}
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
              />

              {/* Overlay */}
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Label */}
              <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <span className="px-3 py-1 text-xs bg-white/90 text-gray-900 rounded-full">
                  View
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-6"
          onClick={() => setActiveImage(null)}
        >
          <ImageWithFallback
            src={activeImage}
            alt="Granite preview"
            width={1200}
            height={800}
            className="max-h-full max-w-full rounded-xl shadow-2xl object-contain"
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;
