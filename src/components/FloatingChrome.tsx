"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, ArrowUpRight, Phone, MapPin } from "lucide-react";
import type { Lang } from "@/data/bakeryData";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface FloatingChromeProps {
  lang: Lang;
  onToggleLang: () => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
  onOpenFormModal?: (tab: "franchise" | "kariyer" | "iletisim") => void;
}

export function BerlinBadge({ className = "w-16 h-16" }: { className?: string }) {
  return (
    <div
      className={`relative rounded-full shadow-ink flex items-center justify-center select-none transition-transform duration-300 hover:scale-105 hover:-rotate-3 overflow-hidden bg-[#E87722] ${className}`}
    >
      <img
        src="/media/berlin-logo.webp"
        alt="Berlin Bakery Logo"
        className="w-full h-full object-cover"
      />
    </div>
  );
}

export default function FloatingChrome({
  lang,
  onToggleLang,
  menuOpen,
  setMenuOpen,
}: FloatingChromeProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setMenuOpen]);

  const navItems = [
    { num: "01", href: "/", tr: "Ana Sayfa", en: "Home" },
    { num: "02", href: "/hakkimizda", tr: "Hakkımızda", en: "About Us" },
    { num: "03", href: "/urunler", tr: "Ürünler & Menü", en: "Products & Menu" },
    { num: "04", href: "/subeler", tr: "Şubelerimiz", en: "Our Branches" },
    { num: "05", href: "/franchise", tr: "Franchise", en: "Franchise" },
    { num: "06", href: "/kariyer", tr: "Kariyer", en: "Careers" },
    { num: "07", href: "/iletisim", tr: "İletişim", en: "Contact" },
  ];

  return (
    <>
      {/* Fixed Floating Top Chrome */}
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none px-4 sm:px-7 pt-4 sm:pt-6 flex items-start justify-between">
        <Link
          href="/"
          aria-label="Berlin Art Bakery Ana Sayfa"
          className="pointer-events-auto inline-flex items-center gap-3 group"
        >
          <BerlinBadge className="w-14 h-14 sm:w-16 sm:h-16" />
        </Link>

        <div className="pointer-events-auto flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/urunler"
            className="hidden sm:inline-flex items-center h-11 sm:h-12 px-5 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink-sm font-display font-bold text-xs sm:text-sm hover:bg-[#9CC3BC] hover:-translate-y-0.5 transition-all"
          >
            {lang === "tr" ? "Ürünler" : "Products"}
          </Link>

          <Link
            href="/franchise"
            className="hidden md:inline-flex items-center h-11 sm:h-12 px-5 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink-sm font-display font-bold text-xs sm:text-sm hover:bg-[#E87722] hover:text-[#FAF5EE] hover:-translate-y-0.5 transition-all"
          >
            Franchise
          </Link>

          <button
            type="button"
            onClick={onToggleLang}
            className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink-sm font-mono text-xs sm:text-sm font-bold tracking-wider hover:-translate-y-0.5 active:translate-y-0 transition-transform cursor-pointer"
            aria-label="Dil değiştir"
          >
            {lang === "tr" ? "EN" : "TR"}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="h-11 sm:h-12 px-5 sm:px-6 rounded-full bg-[#F5C443] text-[#231710] border-2 border-[#231710] shadow-ink font-display font-extrabold text-xs sm:text-sm tracking-wider uppercase hover:bg-[#9CC3BC] hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
          >
            {lang === "tr" ? "MENÜ" : "MENU"}
          </button>
        </div>
      </header>

      {/* Full-screen Prix-style Takeover Menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Ana Menü"
          className="fixed inset-0 z-[100] bg-[#9CC3BC] text-[#231710] flex flex-col justify-between p-5 sm:p-10 overflow-y-auto animate-radial-flood"
          style={{ ["--fx" as string]: "92%", ["--fy" as string]: "6%" }}
        >
          {/* Top Bar inside Overlay */}
          <div className="flex items-center justify-between border-b-2 border-[#231710] pb-4">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3"
            >
              <BerlinBadge className="w-12 h-12 sm:w-14 sm:h-14" />
              <div>
                <p className="font-display font-extrabold text-lg sm:text-xl leading-none tracking-tight">
                  BERLIN ART BAKERY
                </p>
                <p className="font-mono text-[11px] uppercase tracking-widest mt-1 opacity-80">
                  {lang === "tr"
                    ? "Berlin’den ilham alan fırın kültürü"
                    : "A bakery culture inspired by Berlin"}
                </p>
              </div>
            </Link>

            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Menüyü kapat"
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] shadow-orange flex items-center justify-center hover:rotate-90 transition-transform duration-300 cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 py-5 flex-1 items-center">
            <nav className="lg:col-span-8 flex flex-col divide-y-2 divide-[#231710]/20">
              {navItems.map((item) => (
                <Link
                  key={item.num}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="group py-2.5 sm:py-3 flex items-baseline gap-4 sm:gap-6 transition-all"
                >
                  <span className="font-mono text-sm sm:text-base font-bold opacity-60 group-hover:opacity-100">
                    {item.num}
                  </span>
                  <span className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl tracking-tight leading-[0.95] group-hover:translate-x-3 group-hover:text-[#FAF5EE] transition-all duration-200">
                    {lang === "tr" ? item.tr : item.en}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Right Sidebar */}
            <div className="lg:col-span-4 flex flex-col gap-5 lg:border-l-2 lg:border-[#231710] lg:pl-8">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest mb-3">
                  ◆ {lang === "tr" ? "HIZLI İŞLEMLER" : "QUICK ACTIONS"}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <Link
                    href="/franchise"
                    onClick={() => setMenuOpen(false)}
                    className="px-4 py-2.5 rounded-full bg-[#E87722] text-[#FAF5EE] border-2 border-[#231710] shadow-ink-sm font-display font-bold text-sm hover:-translate-y-0.5 transition-transform"
                  >
                    Franchise Başvurusu
                  </Link>
                  <Link
                    href="/kariyer"
                    onClick={() => setMenuOpen(false)}
                    className="px-4 py-2.5 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink-sm font-display font-bold text-sm hover:-translate-y-0.5 transition-transform"
                  >
                    {lang === "tr" ? "Kariyer / Ekibe Katıl" : "Careers"}
                  </Link>
                  <a
                    href="https://qr.sebastianlogic.com/menu/151"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2.5 rounded-full bg-[#F5C443] text-[#231710] border-2 border-[#231710] shadow-ink-sm font-display font-bold text-sm inline-flex items-center gap-1.5 hover:-translate-y-0.5 transition-transform"
                  >
                    QR Menü <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>

              <div className="border-t-2 border-[#231710]/20 pt-4">
                <p className="font-mono text-xs font-bold uppercase tracking-widest mb-2">
                  ◆ {lang === "tr" ? "GENEL MÜDÜRLÜK" : "HEADQUARTERS"}
                </p>
                <a
                  href="tel:+905321731708"
                  className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight inline-flex items-center gap-2 hover:text-[#FAF5EE] transition-colors"
                >
                  <Phone className="w-5 h-5" /> +90 532 173 17 08
                </a>
                <p className="text-sm mt-2 opacity-85 flex items-start gap-1.5">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  Mimar Sinan Mah. Balaban Cad. No:2, Üsküdar / İstanbul
                </p>
              </div>

              <div className="border-t-2 border-[#231710]/20 pt-4 flex items-center justify-between">
                <a
                  href="https://www.instagram.com/berlinbakerytr/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-sm font-bold hover:underline"
                >
                  <InstagramIcon className="w-4 h-4" /> @berlinbakerytr
                </a>
                <button
                  type="button"
                  onClick={onToggleLang}
                  className="px-4 py-1.5 rounded-full bg-[#231710] text-[#FAF5EE] font-mono text-xs font-bold cursor-pointer"
                >
                  {lang === "tr" ? "Switch to English" : "Türkçe’ye Geç"}
                </button>
              </div>
            </div>
          </div>

          <div className="border-t-2 border-[#231710] pt-4 flex flex-wrap items-center justify-between gap-2 font-mono text-xs opacity-80">
            <span>© 2026 BERLIN ART BAKERY</span>
            <div className="flex items-center gap-4">
              <span>6 AKTİF ŞUBE · İSTANBUL</span>
              <Link
                href="/admin"
                onClick={() => setMenuOpen(false)}
                className="px-3 py-1 rounded-full bg-[#231710] text-[#FAF5EE] hover:bg-[#E87722] transition-colors"
              >
                ADMIN PANEL →
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
