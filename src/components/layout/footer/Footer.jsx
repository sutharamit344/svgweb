import { Mail, MapPin, MessageCircle, Phone, Clock, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import Logo from "../../ui/Logo";

const Footer = () => {
  return (
    <footer className="bg-zinc-100 text-zinc-600 border-t border-zinc-200">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand & Mission */}
          <div className="md:col-span-1 flex flex-col gap-4">
            <Logo showText={true} />
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-zinc-500">
              Shree Vishwakarma Granite supplies premium architectural-grade granite and luxury Italian marble slabs. Direct quarry imports, precision laser calibrations, and master-level polishings.
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse" />
              <span className="text-[10px] sm:text-xs tracking-wider uppercase font-semibold text-zinc-500">
                Architect & Builder Approved
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs sm:text-sm font-bold text-zinc-800 uppercase tracking-widest">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/" className="hover:text-zinc-900 transition-colors flex items-center gap-1 group">
                  Home
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#0054CE]" />
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-zinc-900 transition-colors flex items-center gap-1 group">
                  About Us
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#0054CE]" />
                </Link>
              </li>
              <li>
                <Link href="/granite" className="hover:text-zinc-900 transition-colors flex items-center gap-1 group">
                  Collection
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#0054CE]" />
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-zinc-900 transition-colors flex items-center gap-1 group">
                  Gallery
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#0054CE]" />
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-zinc-900 transition-colors flex items-center gap-1 group">
                  Contact
                  <ArrowUpRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-[#0054CE]" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Slabs & Materials */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs sm:text-sm font-bold text-zinc-800 uppercase tracking-widest">
              Our Materials
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-500">
              <li className="hover:text-zinc-700 transition-colors">Imported Italian Marbles</li>
              <li className="hover:text-zinc-700 transition-colors">Premium Indian Granites</li>
              <li className="hover:text-zinc-700 transition-colors">Luxury Kitchen Counters</li>
              <li className="hover:text-zinc-700 transition-colors">Grand Foyer Flooring</li>
              <li className="hover:text-zinc-700 transition-colors">CNC Stone Cut Design</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs sm:text-sm font-bold text-zinc-800 uppercase tracking-widest">
              Direct Contact
            </h4>
            <ul className="space-y-3.5 text-xs sm:text-sm">
              <li className="flex gap-2.5 items-start">
                <MapPin className="w-5 h-5 text-[#EC1C24] flex-shrink-0 mt-0.5" />
                <span className="text-zinc-600">Gota, Ahmedabad, Gujarat, India</span>
              </li>
              <li className="flex gap-2.5 items-center">
                <Phone className="w-4 h-4 text-[#0054CE] flex-shrink-0" />
                <a href="tel:+919999999999" className="hover:text-zinc-950 transition-colors">
                  +91 99999 99999
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <MessageCircle className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <a
                  href="https://wa.me/919999999999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-950 transition-colors"
                >
                  WhatsApp Chat
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Mail className="w-4 h-4 text-amber-600 flex-shrink-0" />
                <a href="mailto:info@shreevishwakarmagranite.com" className="hover:text-zinc-950 transition-colors">
                  info@shreevishwakarmagranite.com
                </a>
              </li>
              <li className="flex gap-2.5 items-center">
                <Clock className="w-4 h-4 text-zinc-400 flex-shrink-0" />
                <span className="text-zinc-500 text-xs">Mon - Sat: 9:00 AM - 7:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-14 border-t border-zinc-200 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-500 gap-4">
          <p>© {new Date().getFullYear()} Shree Vishwakarma Granite. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-zinc-700 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-zinc-700 transition-colors cursor-pointer">Terms of Service</span>
          </div>
          <p className="text-zinc-400">
            Sourced Globally • Crafted Professionally
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
