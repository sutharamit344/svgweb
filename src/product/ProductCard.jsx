import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import ImageWithFallback from "../components/ui/ImageWithFallback";

const ProductCard = ({ product }) => {
  return (
    <div
      className="
        group relative h-[420px] overflow-hidden rounded-2xl
        bg-white border border-zinc-200
        shadow-sm hover:shadow-lg hover:border-zinc-350
        transition-all duration-500
      "
    >
      {/* Slab Image */}
      <div className="absolute inset-0 h-[240px] w-full overflow-hidden border-b border-zinc-100">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="
            h-full w-full object-cover
            transition-transform duration-700 ease-out
            group-hover:scale-105
          "
        />
      </div>

      {/* Content layout (Below the image, giving a very clean, structured magazine grid look!) */}
      <div className="absolute bottom-0 inset-x-0 h-[180px] bg-white p-5 flex flex-col justify-between">
        
        <div className="flex flex-col gap-2">
          {/* Stone type and origin */}
          <div className="flex items-center gap-2">
            <span className="text-[8px] uppercase tracking-wider font-extrabold text-[#0054CE] px-2 py-0.5 rounded bg-[#0054CE]/5 border border-[#0054CE]/10">
              {product.type}
            </span>
            <span className="text-[10px] text-zinc-500 font-semibold flex items-center gap-1">
              <MapPin className="w-3 h-3 text-[#EC1C24]" />
              {product.origin.split(" (")[0]}
            </span>
          </div>

          {/* Product Name */}
          <h3 className="text-lg font-bold text-zinc-900 tracking-wide leading-tight group-hover:text-[#0054CE] transition-colors duration-300">
            {product.name}
          </h3>

          {/* Description */}
          <p className="text-xs sm:text-sm text-zinc-500 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Action Trigger */}
        <div className="pt-3 border-t border-zinc-100 flex justify-between items-center">
          <span className="text-[9px] uppercase font-bold text-zinc-400 group-hover:text-zinc-500 transition-colors">
            Thickness: {product.thickness.split(",")[0]}
          </span>
          <Link
            href={`/granite/${product.id}`}
            className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-50 text-zinc-500 border border-zinc-200 hover:bg-[#0054CE] hover:text-white hover:border-[#0054CE] transition-all duration-300"
          >
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Shimmer overlay sweep on hover */}
      <div
        className="
          pointer-events-none absolute inset-0
          opacity-0 group-hover:opacity-100
          transition duration-700
          bg-gradient-to-r from-transparent via-white/10 to-transparent
          animate-polish
        "
      />
    </div>
  );
};

export default ProductCard;
