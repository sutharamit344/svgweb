import ImageWithFallback from "../../components/ui/ImageWithFallback";
import { Award, Compass, ShieldCheck, Gem, Users, Landmark } from "lucide-react";

export const metadata = {
  title: "About Us | Shree Vishwakarma Granite",
  description: "Learn about Shree Vishwakarma Granite (SV Granite), our history, our values, our rigorous quality control processes, and why top builders and architects trust us.",
};

export default function AboutPage() {
  const stats = [
    { label: "Years of Experience", value: "15+" },
    { label: "Elite Projects Completed", value: "500+" },
    { label: "Stone Varieties Sourced", value: "80+" },
    { label: "Architects & Builders Partnered", value: "120+" },
  ];

  const values = [
    {
      icon: <Gem className="w-6 h-6 text-[#0054CE]" />,
      title: "Direct Sourcing Excellence",
      description: "We travel directly to famous Italian quarries and Indian mines to handpick block slabs, ensuring we secure only premium visual movement and structural strength.",
    },
    {
      icon: <ShieldCheck className="w-6 h-6 text-[#EC1C24]" />,
      title: "Compromise-Free Inspection",
      description: "Every single slab goes through a rigorous multi-point inspection for micro-cracks, surface flatness, calibration accuracy, and gloss reflection prior to delivery.",
    },
    {
      icon: <Compass className="w-6 h-6 text-[#D4AF37]" />,
      title: "Architectural Customization",
      description: "Our high-end facilities execute custom CNC stone fabrication, edge profiling, and bookmatching to align precisely with blueprint plans of luxury estates.",
    },
  ];

  return (
    <main className="min-h-screen pt-28 pb-20 bg-zinc-55 bg-luxury-gradient text-zinc-800">
      {/* Hero Banner Section */}
      <section className="max-w-7xl mx-auto px-6 mb-16 text-center animate-fade-in">
        <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
          Our Legacy
        </span>
        <h1 className="mt-3 text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-zinc-950 max-w-4xl mx-auto leading-none">
          Crafting Nature&apos;s Masterpieces For <span className="text-luxury-gold">Timeless Spaces</span>
        </h1>
        <p className="mt-6 text-sm sm:text-base text-zinc-600 max-w-2xl mx-auto leading-relaxed">
          At Shree Vishwakarma Granite, we believe stone is not just a material; it is an enduring statement of elegance, power, and history. We curate the finest granite and Italian marble to bring architectural visions to life.
        </p>
      </section>

      {/* Grid Stats Block */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="glass-panel rounded-2xl p-6 sm:p-8 hover:border-zinc-300 hover:shadow-md transition duration-300 bg-white/70">
              <p className="text-3xl sm:text-4xl md:text-5xl font-black text-zinc-950 leading-none">
                {stat.value}
              </p>
              <p className="mt-3 text-xs sm:text-sm font-semibold tracking-wide text-zinc-500 uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Company Story & Visuals */}
      <section className="max-w-7xl mx-auto px-6 mb-28">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Text content */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <span className="text-xs uppercase tracking-[0.3em] font-bold text-[#EC1C24] leading-none">
              Company Story
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-955 leading-tight">
              A Journey Rooted in Craftsmanship and Absolute Integrity
            </h2>
            <p className="text-zinc-650 text-sm sm:text-base leading-relaxed">
              Established with a clear objective to fill the gap between premium natural stone production and client-focused consultation, Shree Vishwakarma Granite has emerged as a premium provider for builders, interior designers, and homeowners.
            </p>
            <p className="text-zinc-650 text-sm sm:text-base leading-relaxed">
              We operate on the principles of transparency and expertise. By using advanced Italian stone-cutting and polishing machineries, we ensure that our slabs are calibrated perfectly. From grand hotel foyers to personal villa countertops, we deliver quality that endures.
            </p>
            <div className="flex flex-wrap gap-4 mt-2">
              <div className="flex items-center gap-2 border border-zinc-200 rounded-full px-4 py-2 bg-white/80 shadow-sm">
                <Users className="w-4 h-4 text-[#0054CE]" />
                <span className="text-xs font-semibold text-zinc-600">Architects&apos; Choice</span>
              </div>
              <div className="flex items-center gap-2 border border-zinc-200 rounded-full px-4 py-2 bg-white/80 shadow-sm">
                <Landmark className="w-4 h-4 text-[#EC1C24]" />
                <span className="text-xs font-semibold text-zinc-600">Commercial Supplier</span>
              </div>
            </div>
          </div>

          {/* Visual Display Card */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4">
            <div className="relative rounded-2xl overflow-hidden h-[300px] sm:h-[400px] border border-zinc-200 shadow-sm bg-white">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80"
                alt="Polishing raw blocks in factory"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="relative rounded-2xl overflow-hidden h-[240px] sm:h-[320px] mt-12 border border-zinc-200 shadow-sm bg-white">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1615873968403-89e068629265?w=400&q=80"
                alt="Italian marble flooring layout"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="max-w-7xl mx-auto px-6 mb-28 border-t border-zinc-200 pt-20">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
            Our Foundation
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950">
            The Standards We Stand By
          </h2>
          <p className="mt-4 text-sm text-zinc-500">
            How we ensure every architectural stone project exceeds premium luxury expectations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {values.map((val) => (
            <div key={val.title} className="glass-panel rounded-2xl p-8 hover:border-zinc-350 hover:bg-white transition duration-300 bg-white/50 shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-zinc-50 flex items-center justify-center border border-zinc-200 shadow-sm">
                {val.icon}
              </div>
              <h3 className="mt-6 text-lg sm:text-xl font-bold text-zinc-900 tracking-wide">
                {val.title}
              </h3>
              <p className="mt-3 text-xs sm:text-sm text-zinc-500 leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trust Quote CTA */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="relative glass-panel rounded-3xl overflow-hidden py-16 px-8 sm:px-12 text-center border-l-4 border-l-[#0054CE] bg-white shadow-sm">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#0054CE]/3 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#EC1C24]/1 rounded-full blur-[100px] pointer-events-none" />

          <Landmark className="w-10 h-10 text-zinc-400 mx-auto opacity-40 mb-6" />
          <h3 className="text-2xl sm:text-3xl font-extrabold text-zinc-900 tracking-tight max-w-2xl mx-auto leading-snug">
            &ldquo;We build trust slab by slab. Our stones adorn spaces that will hold memories for generations.&rdquo;
          </h3>
          <p className="mt-4 text-xs font-bold uppercase tracking-widest text-[#0054CE]">
            Shree Vishwakarma Granite &bull; Founder Commitment
          </p>
        </div>
      </section>
    </main>
  );
}
