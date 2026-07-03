"use client";

import React, { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Mail, Phone, MapPin, MessageCircle, Clock, CheckCircle2, ArrowRight } from "lucide-react";

// Form Component that reads search parameters
function ContactFormContent() {
  const searchParams = useSearchParams();
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    material: "Granite",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const inquiry = searchParams.get("inquiry");
    if (inquiry) {
      setFormData((prev) => ({
        ...prev,
        message: `Hello SV Granite, I am inquiring about the ${inquiry} featured in your gallery. Please share price options.`,
      }));
    }
  }, [searchParams]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Mock API Submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <div className="glass-panel rounded-3xl p-8 border border-zinc-200 bg-white/80 shadow-md relative overflow-hidden">
      <div className="absolute top-0 right-0 w-48 h-48 bg-[#0054CE]/3 rounded-full blur-[60px] pointer-events-none" />

      {submitted ? (
        <div className="py-12 text-center flex flex-col items-center gap-5 animate-fade-in">
          <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-zinc-900 tracking-wide">Inquiry Received</h3>
            <p className="mt-2 text-xs sm:text-sm text-zinc-500 max-w-sm mx-auto leading-relaxed">
              Thank you for reaching out. A Shree Vishwakarma architectural consultant will contact you within 24 hours.
            </p>
          </div>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-4 px-6 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border border-zinc-250 hover:bg-zinc-50 transition-colors text-zinc-650"
          >
            Submit Another Query
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5">
          <h2 className="text-xl sm:text-2xl font-bold text-zinc-900 tracking-tight">
            Consult With Our Experts
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500">
            Tell us about your project requirements, and we will formulate customized estimates.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="Jane Doe"
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#0054CE] focus:bg-white transition duration-200"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                Phone Number *
              </label>
              <input
                type="tel"
                name="phone"
                required
                value={formData.phone}
                onChange={handleChange}
                placeholder="+91 98765 43210"
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#0054CE] focus:bg-white transition duration-200"
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="jane@architect.com"
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#0054CE] focus:bg-white transition duration-200"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                Interested In
              </label>
              <select
                name="material"
                value={formData.material}
                onChange={handleChange}
                className="w-full px-4 py-2.5 text-sm rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 focus:outline-none focus:border-[#0054CE] focus:bg-white transition duration-200"
              >
                <option value="Granite">Premium Granite</option>
                <option value="Marble">Imported Italian Marble</option>
                <option value="Both">Both Granite & Marble</option>
                <option value="Custom">Custom Fabrication</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
              Project Description *
            </label>
            <textarea
              name="message"
              required
              rows="4"
              value={formData.message}
              onChange={handleChange}
              placeholder="Describe your project size, colors, or specific stone cuts needed..."
              className="w-full px-4 py-2.5 text-sm rounded-xl bg-zinc-50 border border-zinc-200 text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-[#0054CE] focus:bg-white transition duration-200 resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-[#0054CE] hover:bg-[#0041a3] text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition duration-300 flex items-center justify-center gap-2 shadow-sm"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Submit Requirements</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
}

// Full Page Component with Suspense boundaries
export default function ContactPage() {
  return (
    <main className="min-h-screen pt-28 pb-20 bg-zinc-55 bg-luxury-gradient text-zinc-800">
      <div className="max-w-7xl mx-auto px-6">
        {/* Title */}
        <section className="text-center mb-16 animate-fade-in">
          <span className="text-xs uppercase tracking-[0.3em] font-semibold text-[#0054CE]">
            Connect With Us
          </span>
          <h1 className="mt-3 text-4xl sm:text-5xl font-extrabold tracking-tight text-zinc-950">
            Begin Your <span className="text-luxury-gold">Transformation</span>
          </h1>
          <p className="mt-4 text-sm text-zinc-500 max-w-xl mx-auto">
            Discuss direct container slab orders, residential countertops, and luxury commercial stone requirements.
          </p>
        </section>

        {/* Content Split Layout */}
        <section className="grid lg:grid-cols-12 gap-12 items-start mb-20">
          {/* Coordinates Block */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <h2 className="text-2xl font-bold text-zinc-900 tracking-tight">
              Shree Vishwakarma Granite
            </h2>
            <p className="text-sm text-zinc-650 leading-relaxed">
              We welcome builders, interior designers, architects, and homeowners to visit our showroom and browse raw premium slabs in person.
            </p>

            <div className="flex flex-col gap-4 mt-2">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5 text-[#EC1C24]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Headquarters</h4>
                  <p className="text-sm text-zinc-900 mt-0.5">
                    Gota, Ahmedabad, Gujarat, India
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-5 h-5 text-[#0054CE]" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Phone Directory</h4>
                  <a href="tel:+919999999999" className="text-sm text-zinc-900 hover:text-[#0054CE] transition mt-0.5 block font-semibold">
                    +91 99999 99999
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Email Address</h4>
                  <a href="mailto:info@shreevishwakarmagranite.com" className="text-sm text-zinc-900 hover:text-[#0054CE] transition mt-0.5 block font-semibold">
                    info@shreevishwakarmagranite.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-zinc-50 border border-zinc-200 flex items-center justify-center flex-shrink-0">
                  <Clock className="w-5 h-5 text-zinc-400" />
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-400">Showroom Hours</h4>
                  <p className="text-sm text-zinc-900 mt-0.5">
                    Mon - Sat: 9:00 AM - 7:00 PM
                  </p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Widget */}
            <div className="mt-4 border-t border-zinc-200 pt-6">
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-700 font-bold text-xs sm:text-sm uppercase tracking-wider px-6 py-3.5 rounded-full transition-all duration-300 shadow-sm w-full sm:w-auto justify-center"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Chat Direct on WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Form Block wrapped in Suspense */}
          <div className="lg:col-span-7">
            <Suspense fallback={
              <div className="glass-panel rounded-3xl p-8 h-[400px] flex items-center justify-center">
                <span className="w-8 h-8 border-4 border-[#0054CE] border-t-transparent rounded-full animate-spin" />
              </div>
            }>
              <ContactFormContent />
            </Suspense>
          </div>
        </section>

        {/* Embedded styled map frame */}
        <section className="rounded-3xl overflow-hidden border border-zinc-200 shadow-md h-[300px] sm:h-[400px] relative bg-zinc-100">
          <div className="absolute inset-0 bg-white/10 z-10 pointer-events-none" />
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14681.332301931885!2d72.53177112001928!3d23.084931327170135!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e831ed3e2bfeb%3A0xb304ef2399eb2a06!2sGota%2C%20Ahmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1717326000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(10%) contrast(90%) brightness(105%)" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Shree Vishwakarma Granite Showroom Location Map"
          />
        </section>
      </div>
    </main>
  );
}
