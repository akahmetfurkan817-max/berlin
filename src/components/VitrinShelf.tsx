"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Lang } from "@/data/bakeryData";
import type { ProductItem } from "@/lib/cmsTypes";

const TILTS = ["-rotate-6", "rotate-3", "-rotate-3", "rotate-2", "-rotate-6", "rotate-6"];
const SCALES = [
  "w-32 sm:w-40 md:w-44",
  "w-36 sm:w-44 md:w-48",
  "w-32 sm:w-40 md:w-44",
  "w-36 sm:w-44 md:w-48",
  "w-24 sm:w-28 md:w-32",
  "w-32 sm:w-40 md:w-44",
];

interface VitrinShelfProps {
  lang: Lang;
  products: ProductItem[];
}

export default function VitrinShelf({ lang, products }: VitrinShelfProps) {
  const shelfItems = products.filter((p) => p.featuredOnShelf && p.available).slice(0, 6);
  const [activeId, setActiveId] = useState<string>(shelfItems[0]?.id ?? "");
  const activeItem =
    shelfItems.find((i) => i.id === activeId) ?? shelfItems[0];

  if (!activeItem) return null;

  return (
    <section
      id="vitrin"
      className="w-full bg-[#231710] text-[#FAF5EE] border-b-2 border-[#231710] overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div>
            <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#9CC3BC] mb-3">
              ◆ {lang === "tr" ? "VİTRİN" : "THE SHELF"}
            </p>
            <h2 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.9] tracking-[-0.04em]">
              {lang === "tr" ? "Altı imza." : "Six icons."}
              <br />
              <span className="text-[#E87722]">
                {lang === "tr" ? "Hepsi taze." : "All fresh."}
              </span>
            </h2>
          </div>

          <p className="font-mono text-xs sm:text-sm uppercase tracking-wider text-[#FAF5EE]/75 max-w-xs md:text-right">
            {lang === "tr"
              ? "Ürünün üzerine gel sallansın, tıkla kendi sayfasına git."
              : "Hover any pastry to inspect, click to open its product page."}
          </p>
        </div>

        {/* Interactive Staggered Shelf (Cutouts link directly to /urunler/[slug]) */}
        <div className="relative pt-4 pb-6">
          <div className="grid grid-cols-3 md:grid-cols-6 gap-3 sm:gap-5 items-end justify-items-center relative z-10 px-2 sm:px-6 -mb-5">
            {shelfItems.map((item, idx) => {
              const isSelected = item.id === activeItem.id;
              return (
                <Link
                  key={item.id}
                  href={`/urunler/${item.slug}`}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  className={`group relative flex flex-col items-center justify-end focus:outline-none transition-transform duration-300 ${
                    isSelected ? "-translate-y-4 scale-105" : "hover:-translate-y-3"
                  }`}
                >
                  <img
                    src={item.image}
                    alt={lang === "tr" ? item.name : item.enName}
                    className={`${SCALES[idx % SCALES.length]} ${TILTS[idx % TILTS.length]} h-auto object-contain cutout-shadow-light hover-wobble transition-transform duration-300`}
                  />
                </Link>
              );
            })}
          </div>

          {/* Bold Mint Pill Shelf Bar with Hard Orange Offset Shadow */}
          <div className="w-full h-7 sm:h-9 rounded-full bg-[#9CC3BC] border-2 border-[#FAF5EE] shadow-orange relative z-0" />
        </div>

        {/* Active Item Readout Strip */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-center bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-orange rounded-3xl p-6 sm:p-8 transition-all">
          <div className="md:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-3">
              <span className="font-mono text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full bg-[#E87722] text-[#FAF5EE] border border-[#231710]">
                {activeItem.tag}
              </span>
              {activeItem.showPrice && activeItem.price > 0 && (
                <span className="font-mono text-sm font-extrabold text-[#231710]">
                  {activeItem.price} ₺
                </span>
              )}
            </div>
            <h3 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-none">
              {lang === "tr" ? activeItem.name : activeItem.enName}
            </h3>
          </div>

          <div className="md:col-span-4">
            <p className="text-base sm:text-lg font-medium leading-relaxed text-[#231710]/90">
              {lang === "tr" ? activeItem.description : activeItem.enDescription}
            </p>
          </div>

          <div className="md:col-span-3 flex flex-col items-start md:items-end gap-4">
            <Link
              href={`/urunler/${activeItem.slug}`}
              className="px-5 py-2.5 rounded-full bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] shadow-orange font-display font-extrabold text-sm inline-flex items-center gap-1.5 hover:bg-[#E87722] transition-colors"
            >
              {lang === "tr" ? "Ürünü İncele" : "View Product"}
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <div className="flex gap-1.5">
              {shelfItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveId(item.id)}
                  aria-label={item.name}
                  className={`h-2.5 rounded-full border border-[#231710] transition-all cursor-pointer ${
                    item.id === activeItem.id
                      ? "w-8 bg-[#E87722]"
                      : "w-2.5 bg-[#231710]/20 hover:bg-[#231710]/50"
                  }`}
                  title={`0${idx + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
