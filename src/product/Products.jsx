"use client";

import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { graniteList } from "./productsData";
import { Search, Filter, SlidersHorizontal } from "lucide-react";

const Products = () => {
  const [activeType, setActiveType] = useState("All");
  const [activeColor, setActiveColor] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  // Material types list
  const types = ["All", "Granite", "Marble"];

  // Colors list based on our product range
  const colors = ["All", "White", "Black", "Grey", "Gold", "Beige"];

  // Filter logic
  const filteredProducts = graniteList.filter((product) => {
    const matchesType = activeType === "All" || product.type === activeType;
    const matchesColor = activeColor === "All" || product.color === activeColor;
    const matchesSearch =
      product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.origin.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesType && matchesColor && matchesSearch;
  });

  return (
    <section className="min-h-screen pt-28 pb-20 bg-zinc-55 bg-luxury-gradient text-zinc-800 px-5 animate-fade-in">
      {/* Page Header */}
      <div className="max-w-7xl mx-auto mb-12 text-center flex flex-col items-center">
        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
          Exclusive Catalog
        </span>
        <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 leading-tight">
          Granite & Italian Marble Collection
        </h1>
        <p className="text-zinc-500 text-sm mt-3 max-w-xl mx-auto">
          Browse our selected inventory of calibrated slab materials, direct from the source. Filter by material type, origin color, or keywords.
        </p>
      </div>

      {/* Control panel (Search & Filters) */}
      <div className="max-w-7xl mx-auto mb-10 flex flex-col gap-5 bg-white/70 border border-zinc-200 p-6 rounded-2xl backdrop-blur-md shadow-sm">
        
        {/* Search input */}
        <div className="relative w-full">
          <Search className="absolute left-4 top-3.5 w-4 h-4 text-zinc-400" />
          <input
            type="text"
            placeholder="Search by name, origin (e.g. Italy, India), finish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl bg-white border border-zinc-200 text-sm text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#0054CE] focus:ring-1 focus:ring-[#0054CE]/10 transition duration-200"
          />
        </div>

        {/* Filter controls */}
        <div className="flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
          {/* Material Type Tabs */}
          <div className="flex flex-col gap-2">
            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0054CE]" />
              Material Class
            </span>
            <div className="flex gap-1.5 p-1 rounded-lg bg-zinc-50 border border-zinc-150">
              {types.map((type) => (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`px-4 py-1.5 text-xs font-semibold rounded-md transition-all duration-200 ${
                    activeType === type
                      ? "bg-[#0054CE] text-white shadow-sm"
                      : "text-zinc-500 hover:text-zinc-800"
                  }`}
                >
                  {type}s
                </button>
              ))}
            </div>
          </div>

          {/* Color Tabs */}
          <div className="flex flex-col gap-2 w-full sm:w-auto">
            <span className="text-[10px] uppercase font-bold tracking-wider text-zinc-500 flex items-center gap-1.5">
              <Filter className="w-3.5 h-3.5 text-[#EC1C24]" />
              Color Hue
            </span>
            <div className="flex flex-wrap gap-1.5">
              {colors.map((color) => (
                <button
                  key={color}
                  onClick={() => setActiveColor(color)}
                  className={`px-3.5 py-1.5 text-xs font-semibold rounded-lg border transition-all duration-200 ${
                    activeColor === color
                      ? "bg-zinc-900 text-white border-zinc-900 shadow-sm"
                      : "bg-white text-zinc-650 border-zinc-200 hover:border-zinc-350 hover:text-zinc-800"
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      <div className="max-w-7xl mx-auto">
        {filteredProducts.length === 0 ? (
          <div className="py-20 text-center flex flex-col items-center gap-4 border border-dashed border-zinc-200 rounded-2xl bg-white/50 shadow-sm">
            <SlidersHorizontal className="w-10 h-10 text-zinc-400 animate-pulse" />
            <h3 className="text-lg font-bold text-zinc-800">No Stone Match</h3>
            <p className="text-zinc-500 text-xs sm:text-sm max-w-xs leading-relaxed">
              No materials match your current search queries or filter selections. Try clearing your queries.
            </p>
            <button
              onClick={() => {
                setActiveType("All");
                setActiveColor("All");
                setSearchQuery("");
              }}
              className="mt-2 px-5 py-2.5 rounded-full bg-white text-zinc-650 text-xs font-semibold uppercase tracking-wider border border-zinc-200 hover:bg-zinc-50 transition shadow-sm"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Products;
