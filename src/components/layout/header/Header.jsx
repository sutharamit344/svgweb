"use client";

import { useEffect, useState } from "react";
import Button from "../../ui/Button";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import Logo from "../../ui/Logo";

const Header = () => {
  const [open, setOpen] = useState(false);
  const [scrollY, setScrollY] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY >= 50) {
        setScrollY(true);
      } else {
        setScrollY(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Collection", href: "/granite" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrollY
          ? "bg-white/80 backdrop-blur-md border-b border-zinc-200/60 shadow-sm py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 flex items-center justify-between">
        {/* Logo Component */}
        <div
          className="flex items-center cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
          onClick={() => router.push("/")}
        >
          {/* Logo component will render light/dark text based on parent class context */}
          <div className="text-zinc-900">
            <Logo showText={true} />
          </div>
        </div>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className={`relative py-1 transition-colors duration-200 ${
                isActive(link.href)
                  ? "text-zinc-900 font-semibold"
                  : "text-zinc-500 hover:text-zinc-800"
              }`}
            >
              {link.name}
              {isActive(link.href) && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-gradient-to-r from-[#EC1C24] to-[#0054CE]" />
              )}
            </Link>
          ))}
        </nav>

        {/* CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            href="/contact"
            className="px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-full border border-zinc-200 bg-white hover:bg-zinc-50 hover:text-zinc-900 transition-all duration-300 text-zinc-600 shadow-sm"
          >
            Get Quote
          </Link>
          <a
            href="https://wa.me/919999999999"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-full bg-[#0054CE] text-white hover:bg-[#0041a3] shadow-sm transition-all duration-300"
          >
            Consultation
          </a>
        </div>

        {/* Mobile Toggle */}
        <Button
          className="md:hidden text-zinc-600 bg-white border border-zinc-200 rounded-lg p-2 hover:bg-zinc-50 transition"
          onClick={() => setOpen(!open)}
        >
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          )}
        </Button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-white/95 border-b border-zinc-200 shadow-xl backdrop-blur-md animate-fade-in">
          <nav className="flex flex-col px-6 py-6 gap-4 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className={`py-2 border-b border-zinc-100 transition-colors ${
                  isActive(link.href) ? "text-zinc-900 font-semibold" : "text-zinc-500 hover:text-zinc-800"
                }`}
              >
                {link.name}
              </Link>
            ))}

            <div className="pt-4 flex gap-3">
              <Link
                href="/contact"
                className="flex-1 text-center py-2.5 rounded-full border border-zinc-200 text-zinc-600 text-xs font-semibold uppercase tracking-wider bg-white"
                onClick={() => setOpen(false)}
              >
                Get Quote
              </Link>
              <a
                href="https://wa.me/919999999999"
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 text-center py-2.5 rounded-full bg-[#0054CE] text-white text-xs font-semibold uppercase tracking-wider"
                onClick={() => setOpen(false)}
              >
                WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
