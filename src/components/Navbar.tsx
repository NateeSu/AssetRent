"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Building2, Phone } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-400 to-yellow-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <span
              className={`text-xl font-bold tracking-tight transition-colors ${
                scrolled ? "text-gray-900" : "text-white"
              }`}
            >
              Asset<span className="gradient-text">Rent</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {[
              { label: "หน้าแรก", href: "/" },
              { label: "ทรัพย์สินทั้งหมด", href: "/properties" },
              { label: "เกี่ยวกับเรา", href: "/about" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors hover:text-yellow-400 ${
                  scrolled ? "text-gray-700" : "text-white/90"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <a
              href="tel:1888"
              className={`flex items-center gap-1.5 text-sm font-medium transition-colors hover:text-yellow-400 ${
                scrolled ? "text-gray-700" : "text-white/90"
              }`}
            >
              <Phone className="w-4 h-4" />
              1888
            </a>
            <Link
              href="/properties"
              className="btn-gold px-5 py-2 rounded-xl text-sm font-semibold"
            >
              ดูทรัพย์สิน
            </Link>
          </nav>

          {/* Mobile burger */}
          <button
            className={`md:hidden p-2 rounded-lg transition-colors ${
              scrolled ? "text-gray-700" : "text-white"
            }`}
            onClick={() => setOpen(!open)}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-white border-t border-yellow-100 shadow-xl">
          <div className="px-4 py-4 space-y-3">
            {[
              { label: "หน้าแรก", href: "/" },
              { label: "ทรัพย์สินทั้งหมด", href: "/properties" },
              { label: "เกี่ยวกับเรา", href: "/about" },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="block py-2 text-gray-700 font-medium hover:text-yellow-600"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/properties"
              onClick={() => setOpen(false)}
              className="block btn-gold text-center py-2.5 rounded-xl text-sm font-semibold mt-2"
            >
              ดูทรัพย์สิน
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
