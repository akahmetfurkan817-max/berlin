"use client";

import React from "react";
import { GALLERY_PHOTOS, type Lang } from "@/data/bakeryData";

export default function ManifestoAndGallery({ lang }: { lang: Lang }) {
  const doubled = [...GALLERY_PHOTOS, ...GALLERY_PHOTOS];

  return (
    <section id="hikaye" className="relative z-40 w-full">
      {/* Editorial Manifesto Spread (Dimes 'Kurucumuz' homage) */}
      <div className="w-full bg-[#F5C443] text-[#231710] border-b-2 border-[#231710]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-5">
              ◆ {lang === "tr" ? "BERLİN’DEN İSTANBUL’A" : "FROM BERLIN TO ISTANBUL"}
            </p>
            <blockquote className="font-display font-extrabold text-3xl sm:text-5xl lg:text-[3.75rem] leading-[1.02] tracking-[-0.03em]">
              {lang === "tr"
                ? "“Gelenekten ilham alıyor, Alman fırın disiplinini Fransız pastacılık ustalığı ve İstanbul’un sıcaklığıyla yeniden yorumluyoruz.”"
                : "“Inspired by tradition, we reinterpret German baking discipline with French pastry craft and Istanbul neighborhood warmth.”"}
            </blockquote>
            <p className="mt-6 font-mono text-xs sm:text-sm font-bold uppercase tracking-widest opacity-75">
              — BERLIN ART BAKERY · SINIRLARI OLMAYAN FIRIN
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <div className="relative">
              <img
                src="/media/cutouts/croissant.png"
                alt="Artizan Kruvasan"
                className="w-60 sm:w-72 h-auto object-contain cutout-shadow -rotate-6 hover:rotate-3 transition-transform duration-500"
              />
              <div className="absolute -bottom-3 -left-3 px-4 py-2 rounded-2xl bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] shadow-orange font-mono text-xs font-bold uppercase">
                {lang === "tr" ? "TAŞ FIRIN · EL İŞÇİLİĞİ" : "STONE OVEN · HANDCRAFTED"}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real Drive Photography Lookbook Marquee */}
      <div className="w-full bg-[#FAF5EE] text-[#231710] border-b-2 border-[#231710] py-14 sm:py-20 overflow-hidden">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#E87722] mb-2">
              ◆ {lang === "tr" ? "FIRINDAN KARELER" : "FRESH FROM THE OVEN"}
            </p>
            <h3 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-none">
              {lang === "tr" ? "Gerçek dokular, gerçek lezzetler." : "Real textures, real flavor."}
            </h3>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest opacity-60 hidden sm:inline">
            @berlinbakerytr
          </span>
        </div>

        <div className="relative w-full overflow-hidden">
          <div className="flex gap-5 sm:gap-7 w-max animate-marquee px-4">
            {doubled.map((photo, idx) => (
              <figure
                key={`${photo.src}-${idx}`}
                className="w-[290px] sm:w-[380px] shrink-0 rounded-3xl border-2 border-[#231710] shadow-ink bg-[#231710] overflow-hidden group"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.caption}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <figcaption className="px-4 py-3 bg-[#FAF5EE] text-[#231710] border-t-2 border-[#231710] flex items-center justify-between font-mono text-xs font-bold">
                  <span>{photo.caption}</span>
                  <span className="opacity-50">0{(idx % GALLERY_PHOTOS.length) + 1}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
