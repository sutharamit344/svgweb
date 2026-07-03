import ImageWithFallback from "../../../components/ui/ImageWithFallback";
import { notFound } from "next/navigation";
import { graniteList } from "../../../product/productsData";
import Link from "next/link";
import { ArrowLeft, MessageSquare, MapPin } from "lucide-react";

export async function generateStaticParams() {
  return graniteList.map((g) => ({
    id: String(g.id),
  }));
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const product = graniteList.find((g) => g.id === Number(id));
  
  if (!product) {
    return {
      title: "Product Not Found | Shree Vishwakarma Granite",
    };
  }

  return {
    title: `${product.name} | Shree Vishwakarma Granite`,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

export default async function ProductDetailPage({ params }) {
  const { id } = await params;
  const product = graniteList.find((g) => g.id === Number(id));

  if (!product) {
    notFound();
  }

  // Get similar products (same material type or same color, excluding active one)
  const similarProducts = graniteList
    .filter((g) => g.id !== product.id && (g.type === product.type || g.color === product.color))
    .slice(0, 3);

  return (
    <section className="min-h-screen pt-28 pb-20 bg-zinc-55 bg-luxury-gradient text-zinc-800 px-6 animate-fade-in">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto mb-10">
        <Link
          href="/granite"
          className="inline-flex items-center gap-2 text-zinc-500 hover:text-zinc-950 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-colors group"
        >
          <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
          <span>Back to Collection</span>
        </Link>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        {/* Left Column: Visual Showcase Frame */}
        <div className="relative rounded-2xl overflow-hidden border border-zinc-200 bg-white h-[300px] sm:h-[450px] lg:h-[520px] shadow-lg group">
          <ImageWithFallback
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
            className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
          
          {/* Polish Shine Line Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none animate-polish" />
        </div>

        {/* Right Column: Specifications & Copy */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#0054CE] px-3 py-1 rounded bg-[#0054CE]/5 border border-[#0054CE]/10">
              {product.type} Selection
            </span>
            <span className="text-zinc-500 text-xs font-semibold flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#EC1C24]" />
              {product.origin}
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-zinc-950 leading-none">
            {product.name}
          </h1>

          <p className="text-zinc-650 text-sm sm:text-base leading-relaxed max-w-xl">
            {product.description}
          </p>

          {/* Core Specifications Table */}
          <div className="border-t border-b border-zinc-200 py-6 my-2 space-y-4">
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400">
              Stone Character
            </h3>
            <div className="grid grid-cols-2 gap-y-4 gap-x-8 text-xs sm:text-sm">
              <div className="flex justify-between border-b border-zinc-100 pb-2">
                <span className="text-zinc-500 font-medium">Origin</span>
                <span className="text-zinc-900 font-bold">{product.origin.split(" (")[0]}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-100 pb-2">
                <span className="text-zinc-500 font-medium">Thickness</span>
                <span className="text-zinc-900 font-bold">{product.thickness}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-100 pb-2">
                <span className="text-zinc-500 font-medium">Finish</span>
                <span className="text-zinc-900 font-bold line-clamp-1">{product.finish.split(" / ")[0]}</span>
              </div>
              <div className="flex justify-between border-b border-zinc-100 pb-2">
                <span className="text-zinc-500 font-medium">Class</span>
                <span className="text-zinc-900 font-bold">{product.type}</span>
              </div>
            </div>
          </div>

          {/* Recommended Usage */}
          <div>
            <h3 className="text-xs uppercase font-extrabold tracking-wider text-zinc-400 mb-3">
              Recommended Applications
            </h3>
            <div className="flex flex-wrap gap-2">
              {product.usage.map((u) => (
                <span
                  key={u}
                  className="
                    text-xs px-4 py-2 rounded-full
                    border border-zinc-200
                    bg-white text-zinc-650
                    hover:border-zinc-350 hover:text-zinc-900 transition duration-200
                  "
                >
                  {u}
                </span>
              ))}
            </div>
          </div>

          {/* Actions - Prefills the contact form! */}
          <div className="flex flex-wrap gap-4 mt-4">
            <Link
              href={`/contact?inquiry=${encodeURIComponent(product.name)}`}
              className="
                flex-1 sm:flex-initial px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider
                bg-[#0054CE] text-white hover:bg-[#0041a3] text-center
                shadow-md hover:shadow-lg hover:shadow-[#0054CE]/30 transition-all duration-300
              "
            >
              Get Custom Quote
            </Link>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="
                flex-1 sm:flex-initial px-8 py-3.5 rounded-full text-xs sm:text-sm font-bold uppercase tracking-wider
                border border-zinc-200 bg-white text-zinc-600 hover:bg-zinc-50 hover:text-zinc-900 text-center
                transition duration-300 flex items-center justify-center gap-2 shadow-sm
              "
            >
              <MessageSquare className="w-4 h-4 text-emerald-600" />
              <span>WhatsApp Direct</span>
            </a>
          </div>
        </div>
      </div>

      {/* Recommended Slabs / Similar Products section */}
      {similarProducts.length > 0 && (
        <div className="max-w-7xl mx-auto mt-24 border-t border-zinc-200 pt-16">
          <div className="flex justify-between items-end mb-10">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-[#0054CE]">
                Alternative Options
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-950 mt-2">
                Similar Slabs & Sourcing
              </h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-3 gap-6">
            {similarProducts.map((sim) => (
              <div 
                key={sim.id}
                className="group relative h-[300px] rounded-2xl overflow-hidden border border-zinc-200 bg-white shadow-sm hover:shadow-md hover:border-zinc-300 transition-all duration-300"
              >
                <ImageWithFallback
                  src={sim.image}
                  alt={sim.name}
                  fill
                  sizes="33vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 z-10">
                  <span className="text-[9px] font-bold text-[#D4AF37] uppercase tracking-wider">
                    {sim.type}
                  </span>
                  <h3 className="text-base font-bold text-white tracking-wide mt-0.5">
                    {sim.name}
                  </h3>
                  <Link
                    href={`/granite/${sim.id}`}
                    className="inline-flex items-center gap-1 text-[9.5px] uppercase font-extrabold text-zinc-200 mt-2 hover:text-[#D4AF37] transition-colors"
                  >
                    <span>View Slab</span>
                    <ArrowLeft className="w-3 h-3 rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
