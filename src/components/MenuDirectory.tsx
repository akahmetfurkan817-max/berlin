"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { MENU_CATEGORIES, type Lang } from "@/data/bakeryData";
import { slugify, type ProductItem } from "@/lib/cmsTypes";

interface MenuDirectoryProps {
  lang: Lang;
  products: ProductItem[];
}

export default function MenuDirectory({ lang, products }: MenuDirectoryProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>("kahvaltilar");

  return (
    <section
      id="lezzetler"
      className="relative z-40 w-full bg-[#E87722] text-[#FAF5EE] border-t-2 border-b-2 border-[#231710]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#231710] mb-3">
              ◆ {lang === "tr" ? "LEZZET DİZİNİ · 29 KATEGORİ" : "FLAVOR DIRECTORY · 29 CATEGORIES"}
            </p>
            <h2 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.9] tracking-[-0.04em]">
              {lang === "tr" ? "Bugün ne alırdınız?" : "What are you craving?"}
            </h2>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/urunler"
              className="px-6 py-3 rounded-full bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] shadow-ink font-display font-extrabold text-sm inline-flex items-center gap-2 hover:bg-[#9CC3BC] hover:text-[#231710] hover:-translate-y-0.5 transition-all"
            >
              {lang === "tr" ? "Tüm Ürün Sayfası" : "All Products"}
              <ArrowUpRight className="w-4 h-4" />
            </Link>
            <a
              href="https://qr.sebastianlogic.com/menu/151"
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink font-display font-extrabold text-sm inline-flex items-center gap-2 hover:bg-[#F5C443] hover:-translate-y-0.5 transition-all"
            >
              {lang === "tr" ? "QR Menü" : "QR Menu"}
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Hairline-Ruled Interactive Directory */}
        <div className="border-t-2 border-[#231710]">
          {MENU_CATEGORIES.map((cat) => {
            const isHovered = hoveredId === cat.id;
            const isOpen = openId === cat.id;

            const cmsProductsInCat = products.filter(
              (p) => p.category === cat.name.tr && p.available
            );

            // Merge CMS products + curated items, each with a guaranteed working slug link!
            const dishMap = new Map<string, { label: string; slug: string }>();
            for (const p of cmsProductsInCat) {
              dishMap.set(p.name.toLowerCase(), { label: p.name, slug: p.slug });
            }
            for (const name of cat.items) {
              const key = name.toLowerCase();
              if (!dishMap.has(key)) {
                const found = products.find((p) => p.name.toLowerCase() === key);
                dishMap.set(key, { label: name, slug: found?.slug || slugify(name) });
              }
            }
            const dishEntries = Array.from(dishMap.values());

            return (
              <div
                key={cat.id}
                onMouseEnter={() => setHoveredId(cat.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative border-b-2 border-[#231710] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : cat.id)}
                  className="w-full py-5 sm:py-7 flex items-center justify-between gap-4 text-left cursor-pointer group"
                >
                  <div className="flex items-center gap-4 sm:gap-6">
                    <span
                      className={`font-display font-extrabold text-3xl sm:text-5xl md:text-6xl tracking-[-0.03em] leading-[0.95] transition-all duration-200 ${
                        isHovered || isOpen
                          ? "text-[#F5C443] translate-x-3 sm:translate-x-5"
                          : "text-[#FAF5EE]"
                      }`}
                    >
                      {cat.name[lang]}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 sm:gap-6 shrink-0">
                    <div
                      className={`pointer-events-none transition-all duration-300 ${
                        isHovered || isOpen
                          ? "opacity-100 scale-100 rotate-6 translate-y-0"
                          : "hidden md:block opacity-0 scale-75 -rotate-12 translate-y-2"
                      }`}
                    >
                      <img
                        src={cat.previewCutout}
                        alt={cat.name[lang]}
                        className="w-12 h-12 sm:w-20 sm:h-20 object-contain cutout-shadow-light"
                      />
                    </div>

                    <span className="font-mono text-xs sm:text-sm font-bold px-3.5 py-1.5 rounded-full bg-[#231710] text-[#FAF5EE] border border-[#231710]">
                      {Math.max(cat.count, dishEntries.length)} {lang === "tr" ? "ÜRÜN" : "ITEMS"}
                    </span>

                    <ChevronDown
                      className={`w-6 h-6 text-[#231710] transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {/* Expandable Clickable Dish Pills -> direct navigation to /urunler/[slug] */}
                {isOpen && (
                  <div className="pb-7 pt-1 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                    <div className="md:col-span-7 flex flex-wrap gap-2.5">
                      {dishEntries.map((dish) => (
                        <Link
                          key={dish.label}
                          href={`/urunler/${dish.slug}`}
                          className="px-4 py-2 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink-sm font-display font-bold text-sm sm:text-base hover:bg-[#F5C443] hover:-translate-y-0.5 transition-all inline-flex items-center gap-1.5"
                        >
                          {dish.label}
                          <ArrowUpRight className="w-3.5 h-3.5 opacity-60" />
                        </Link>
                      ))}
                    </div>

                    <div className="md:col-span-5 flex items-center justify-end gap-4">
                      <div className="w-full max-w-[280px] aspect-[16/10] rounded-2xl border-2 border-[#231710] shadow-ink overflow-hidden bg-[#231710]">
                        <img
                          src={cat.previewPhoto}
                          alt={cat.name[lang]}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
