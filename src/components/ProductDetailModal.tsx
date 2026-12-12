"use client";

import React from "react";
import { X, Coffee, AlertCircle, MapPin, ArrowUpRight } from "lucide-react";
import type { ProductItem } from "@/lib/cmsTypes";
import type { Lang } from "@/data/bakeryData";

interface ProductDetailModalProps {
  product: ProductItem | null;
  lang: Lang;
  onClose: () => void;
}

export default function ProductDetailModal({
  product,
  lang,
  onClose,
}: ProductDetailModalProps) {
  if (!product) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-[120] bg-[#231710]/75 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-[2rem] bg-[#FAF5EE] text-[#231710] border-[3px] border-[#231710] shadow-ink-lg overflow-hidden relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Visual Banner */}
        <div className="relative h-56 sm:h-64 bg-[#231710] overflow-hidden border-b-2 border-[#231710]">
          <img
            src={product.photo}
            alt={product.name}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#231710] via-transparent to-transparent" />

          {/* Floating Cutout Sticker */}
          <img
            src={product.image}
            alt={product.name}
            className="absolute right-5 bottom-4 w-28 sm:w-36 h-auto object-contain cutout-shadow-light -rotate-6 pointer-events-none"
          />

          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="absolute top-4 right-4 w-11 h-11 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink-sm flex items-center justify-center hover:bg-[#E87722] hover:text-[#FAF5EE] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-5 flex flex-wrap items-center gap-2">
            <span className="px-3 py-1 rounded-full bg-[#E87722] text-[#FAF5EE] border border-[#231710] font-mono text-xs font-bold uppercase">
              {product.tag}
            </span>
            <span className="px-3 py-1 rounded-full bg-[#9CC3BC] text-[#231710] border border-[#231710] font-mono text-xs font-bold uppercase">
              {product.category}
            </span>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-3 mb-4">
            <h3 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight leading-none">
              {lang === "tr" ? product.name : product.enName}
            </h3>
            <span className="font-display font-extrabold text-2xl sm:text-3xl text-[#E87722]">
              {product.price} ₺
            </span>
          </div>

          <p className="text-base sm:text-lg leading-relaxed text-[#231710]/85 mb-6">
            {lang === "tr" ? product.description : product.enDescription}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-7">
            <div className="rounded-2xl bg-[#F5C443]/35 border-2 border-[#231710] p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1.5">
                <Coffee className="w-3.5 h-3.5" />
                {lang === "tr" ? "EŞLİK ÖNERİSİ" : "PAIRING NOTE"}
              </p>
              <p className="font-display font-bold text-sm">{product.pairing}</p>
            </div>

            <div className="rounded-2xl bg-[#9CC3BC]/35 border-2 border-[#231710] p-4">
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1.5">
                <AlertCircle className="w-3.5 h-3.5" />
                {lang === "tr" ? "ALERJEN BİLGİSİ" : "ALLERGENS"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.allergens.map((a) => (
                  <span
                    key={a}
                    className="px-2.5 py-0.5 rounded-full bg-white border border-[#231710] font-mono text-[11px] font-bold"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href="#subeler"
              onClick={onClose}
              className="flex-1 min-w-[160px] py-3 px-5 rounded-full bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] shadow-orange font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#E87722] transition-colors"
            >
              <MapPin className="w-4 h-4" />
              {lang === "tr" ? "En Yakın Şubede Dene" : "Find Nearest Branch"}
            </a>
            <a
              href="https://qr.sebastianlogic.com/menu/151"
              target="_blank"
              rel="noreferrer"
              className="py-3 px-5 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink-sm font-display font-extrabold text-sm inline-flex items-center gap-1.5 hover:bg-[#F5C443] transition-colors"
            >
              QR Menü <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
