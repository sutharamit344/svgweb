"use client";

import { useEffect } from "react";
import Link from "next/link";
import { 
  ShieldCheck, 
  Cpu, 
  MapPin, 
  MessageSquare, 
  ArrowRight, 
  Gem, 
  UserCheck2
} from "lucide-react";
import HeroSection from "./HeroSection";
import Loader from "../components/ui/Loader";
import SparkleOverlay from "../components/ui/SparkleOverlay";
import ImageWithFallback from "../components/ui/ImageWithFallback";
import { graniteList } from "../product/productsData";

const Home = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Slices for Featured Collection (show 4 top items)
  const featuredSlabs = graniteList.slice(0, 4);

  // Applications dataset
  const applications = [
    {
      title: "Luxury Villas & Homes",
      desc: "Stunning Italian marble foyer flooring and custom granite kitchen platforms.",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=500&q=80",
    },
    {
      title: "Premium Hotels & Lobbies",
      desc: "Grand open-space reception counters, pillar claddings, and durable elevator borders.",
      image: "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=500&q=80",
    },
    {
      title: "Corporate Offices",
      desc: "Polished boardroom tables, conference backdrops, and elevator lobbies.",
      image: "https://images.unsplash.com/photo-1600585153490-76fb20a32601?w=500&q=80",
    },
    {
      title: "Sacred Temple Architectures",
      desc: "Specialized non-slip granite staircases and intricate stone pillars built for generations.",
      image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=500&q=80",
    }
  ];

  // Sourcing & Process dataset
  const processSteps = [
    {
      step: "01",
      title: "Quarry Hand-Selection",
      desc: "Our quality team hand-selects raw stone blocks directly from premium Italian Alps and Indian mines."
    },
    {
      step: "02",
      title: "Precision Diamond Cutting",
      desc: "Raw blocks are sliced into exact slab sizes using computer-guided gang saw technology."
    },
    {
      step: "03",
      title: "7-Stage Italian Polishing",
      desc: "Using multi-head polishers to achieve high-reflectivity mirror shine or custom leather textures."
    },
    {
      step: "04",
      title: "Laser Calibration & Install",
      desc: "Slabs are calibrated for uniform thickness, inspected for cracks, and deployed on-site."
    }
  ];

  // Testimonials dataset
  const testimonials = [
    {
      quote: "The slab selections at SV Granite are unparalleled. Their Statuario bookmatch layouts became the highlight of our modern villa project. Highly recommended.",
      author: "Ar. Rajesh Mehta",
      role: "Principal Architect, Studio Linea"
    },
    {
      quote: "We partnered with them for over 15,000 sq ft of Granite facades. Deliveries were on schedule, and thickness calibration was spot on. True professionals.",
      author: "Vikram Shah",
      role: "Director, Apex Infra Developers"
    }
  ];

  return (
    <>
      <Loader />

      {/* HERO SECTION */}
      <HeroSection />

      <SparkleOverlay color="gray" count={20} />

      {/* WHY CHOOSE US */}
      <section className="relative py-24 bg-transparent overflow-hidden border-t border-zinc-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left: Text blocks */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
                Why Choose Us
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 leading-tight">
                Crafting Exceptional Natural Stones With Precision & Unwavering Trust
              </h2>
              <p className="text-zinc-650 text-sm sm:text-base leading-relaxed">
                Shree Vishwakarma Granite sources and processes architectural-grade stones globally. We stand as a bridge between direct quarry resources and premium structures.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-4 mt-2">
                <div className="flex gap-3">
                  <ShieldCheck className="w-5 h-5 text-[#EC1C24] flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900">Quality Calibration</h4>
                    <p className="text-xs text-zinc-500 mt-1">Laser-calibrated 16mm/18mm/20mm slabs.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Cpu className="w-5 h-5 text-[#0054CE] flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900">Advanced Machinery</h4>
                    <p className="text-xs text-zinc-500 mt-1">Italian automatic polishing lines.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Gem className="w-5 h-5 text-amber-600 flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900">Exclusive Slabs</h4>
                    <p className="text-xs text-zinc-500 mt-1">Directly handpicked imported marble.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <UserCheck2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-zinc-900">Dedicated Support</h4>
                    <p className="text-xs text-zinc-500 mt-1">Expert consultation for architectural layouts.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Graphic showcase image */}
            <div className="lg:col-span-6 relative rounded-3xl overflow-hidden h-[360px] sm:h-[450px] border border-zinc-200 shadow-xl bg-white">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1615873968403-89e068629265?w=800&q=80"
                alt="Granite quarry block polishing process"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/20 via-transparent to-transparent" />
              
              {/* Overlay Stat tags */}
              <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 gap-4 text-center bg-white/90 backdrop-blur-md p-4 rounded-xl border border-zinc-200/60 shadow-sm">
                <div>
                  <p className="text-2xl font-black text-zinc-950">15+</p>
                  <p className="text-[9px] uppercase tracking-wider text-zinc-550 font-medium">Years Active</p>
                </div>
                <div className="border-x border-zinc-200">
                  <p className="text-2xl font-black text-zinc-950">500+</p>
                  <p className="text-[9px] uppercase tracking-wider text-zinc-550 font-medium">Projects Done</p>
                </div>
                <div>
                  <p className="text-2xl font-black text-[#0054CE]">100%</p>
                  <p className="text-[9px] uppercase tracking-wider text-zinc-550 font-medium">Inspected</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED COLLECTION */}
      <section className="py-24 bg-transparent border-t border-zinc-200 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-16">
            <div>
              <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
                Exquisite Selection
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 mt-3">
                Featured Granite & Marbles
              </h2>
            </div>
            <Link 
              href="/granite"
              className="text-xs font-bold uppercase tracking-wider text-zinc-600 hover:text-zinc-900 transition flex items-center gap-1.5 border-b border-zinc-200 pb-1"
            >
              <span>View All 80+ Slabs</span>
              <ArrowRight className="w-4 h-4 text-[#0054CE]" />
            </Link>
          </div>

          {/* Slabs Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredSlabs.map((sl) => (
              <div 
                key={sl.id} 
                className="group relative h-[360px] rounded-2xl overflow-hidden border border-zinc-200 bg-zinc-50 shadow-md transition-all duration-500 hover:border-zinc-350 hover:shadow-lg"
              >
                <ImageWithFallback
                  src={sl.image}
                  alt={sl.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent" />
                
                <div className="absolute bottom-5 left-5 right-5 z-10">
                  <span className="text-[9px] uppercase font-bold tracking-widest text-[#D4AF37]">
                    {sl.type} &bull; {sl.origin.split(" ")[0]}
                  </span>
                  <h3 className="text-lg font-bold text-white tracking-wide mt-1">
                    {sl.name}
                  </h3>
                  <p className="text-xs text-zinc-200 mt-2 line-clamp-2 leading-relaxed">
                    {sl.description}
                  </p>
                  <Link 
                    href={`/granite/${sl.id}`}
                    className="inline-flex items-center gap-1 mt-4 text-[10px] uppercase tracking-wider font-extrabold text-white group-hover:text-[#D4AF37] transition-colors"
                  >
                    <span>Inspect Slab</span>
                    <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="py-24 bg-transparent border-t border-zinc-200 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
              Applications
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950">
              Endless Architectural Spaces
            </h2>
            <p className="mt-4 text-sm text-zinc-500">
              Slabs specifically finished and cut to meet structural and aesthetic layouts.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {applications.map((item) => (
              <div
                key={item.title}
                className="group relative rounded-2xl overflow-hidden h-72 border border-zinc-200 shadow-sm bg-white"
              >
                <ImageWithFallback
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/80 via-zinc-950/20 to-transparent" />

                <div className="absolute bottom-0 p-5 z-10">
                  <h3 className="text-base sm:text-lg font-bold text-white tracking-wide">{item.title}</h3>
                  <p className="mt-2 text-xs text-zinc-200 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="py-24 bg-transparent border-t border-zinc-200 relative">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
            Gallery Teaser
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 max-w-xl mx-auto leading-tight">
            See SV Granite Slabs In Actual Completed Spaces
          </h2>
          <p className="mt-4 text-sm text-zinc-500 max-w-lg mx-auto">
            Take a look at how our calibrated panels look inside high-end dining complexes, foyer spaces, and master suites.
          </p>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=400&q=80",
              "https://images.unsplash.com/photo-1618220179428-22790b461013?w=400&q=80",
              "https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=400&q=80",
              "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&q=80"
            ].map((img, idx) => (
              <div key={idx} className="relative h-44 sm:h-56 rounded-xl overflow-hidden border border-zinc-200 group bg-zinc-50 shadow-sm">
                <ImageWithFallback
                  src={img}
                  alt={`Gallery project teaser ${idx + 1}`}
                  fill
                  sizes="200px"
                  className="object-cover transition duration-550 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-black/0 transition duration-300" />
              </div>
            ))}
          </div>

          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 mt-10 px-6 py-3 rounded-full bg-white border border-zinc-200 text-zinc-600 text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-zinc-50 hover:text-zinc-955 transition-all duration-300 shadow-sm"
          >
            <span>Explore Complete Gallery</span>
            <ArrowRight className="w-4 h-4 text-[#0054CE]" />
          </Link>
        </div>
      </section>

      {/* THE PROCESS TIMELINE */}
      <section className="py-24 bg-transparent border-t border-zinc-200 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
              Our Process
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950">
              The Journey of Stone
            </h2>
            <p className="mt-4 text-sm text-zinc-500">
              How we transform raw quarry boulders into luxurious finishes.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div key={step.step} className="relative flex flex-col gap-4">
                <div className="w-11 h-11 rounded-xl bg-white border border-zinc-200 text-zinc-900 flex items-center justify-center font-bold text-sm shadow-sm">
                  {step.step}
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-zinc-900 tracking-wide">{step.title}</h3>
                  <p className="mt-2 text-xs sm:text-sm text-zinc-500 leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CUSTOMER TESTIMONIALS */}
      <section className="py-24 bg-transparent border-t border-zinc-200 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
              Testimonials
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-955">
              Trusted by Architects & Builders
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {testimonials.map((t, idx) => (
              <div key={idx} className="glass-panel rounded-2xl p-8 border border-zinc-200 hover:border-zinc-300 transition duration-300 bg-white/80 shadow-sm">
                <p className="text-zinc-600 text-sm sm:text-base italic leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="w-1 h-8 bg-gradient-to-b from-[#EC1C24] to-[#0054CE] rounded" />
                  <div>
                    <p className="text-xs sm:text-sm font-bold text-zinc-900 tracking-wide">{t.author}</p>
                    <p className="text-[10px] text-zinc-400 font-medium uppercase tracking-wider mt-0.5">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CONTACT CTA */}
      <section className="py-20 bg-transparent border-t border-zinc-200 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-[#0054CE]/3 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#EC1C24]/1 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 flex flex-col items-center gap-6">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
            Build Your Legacy
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-950 leading-tight">
            Ready to Select Your Slabs?
          </h2>
          <p className="text-zinc-600 text-sm sm:text-base leading-relaxed max-w-xl">
            Whether building a custom residence or contracting a commercial property lobby, our experts can guide your material selections.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center w-full sm:w-auto mt-4">
            <a
              href="tel:+919999999999"
              className="px-8 py-3.5 rounded-full bg-zinc-900 hover:bg-zinc-800 text-white text-xs sm:text-sm font-bold uppercase tracking-wider transition duration-300 text-center shadow-md"
            >
              Call Showroom
            </a>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 rounded-full bg-[#0054CE] hover:bg-[#0041a3] text-white text-xs sm:text-sm font-bold uppercase tracking-wider shadow-md transition duration-300 text-center flex items-center justify-center gap-2"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Consultation</span>
            </a>

            <Link
              href="/contact"
              className="px-8 py-3.5 rounded-full border border-zinc-200 bg-white text-zinc-650 text-xs sm:text-sm font-bold uppercase tracking-wider hover:bg-zinc-50 hover:text-zinc-900 transition duration-300 text-center shadow-sm"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
