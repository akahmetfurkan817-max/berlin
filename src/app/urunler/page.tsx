"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { useCms } from "@/lib/useCms";

export default function UrunlerPage() {
  const { cms } = useCms();
  const [selectedCategory, setSelectedCategory] = useState("Tümü");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const cats = Array.from(new Set(cms.products.map((p) => p.category)));
    return ["Tümü", ...cats];
  }, [cms.products]);

  const filtered = useMemo(() => {
    return cms.products.filter((p) => {
      if (!p.available) return false;
      const matchesCat =
        selectedCategory === "Tümü" || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQ =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [cms.products, selectedCategory, query]);

  return (
    <SiteShell>
      {({ lang }) => (
        <>
          {/* Hero Header */}
          <section className="w-full bg-[#E87722] text-[#FAF5EE] border-b-2 border-[#231710] pt-32 sm:pt-40 pb-14 sm:pb-20">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div>
                <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#231710] mb-3">
                  ◆ {lang === "tr" ? "BERLİN FIRINI · ÜRÜN KATALOĞU" : "BERLIN BAKERY · CATALOG"}
                </p>
                <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-[5.5rem] leading-[0.88] tracking-[-0.04em]">
                  {lang === "tr" ? "Lezzetlerimizi" : "Explore our"}
                  <br />
                  <span className="text-[#F5C443]">
                    {lang === "tr" ? "keşfet." : "flavors."}
                  </span>
                </h1>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="https://qr.sebastianlogic.com/menu/151"
                  target="_blank"
                  rel="noreferrer"
                  className="px-6 py-3.5 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink font-display font-extrabold text-sm inline-flex items-center justify-center gap-2 hover:bg-[#F5C443] transition-colors"
                >
                  {lang === "tr" ? "29 Kategorili Tam QR Menü" : "Full 29-Category QR Menu"}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </section>

          {/* Search & Category Filter Bar */}
          <section className="w-full bg-[#FAF5EE] border-b-2 border-[#231710] py-8">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 space-y-5">
              <div className="relative max-w-md">
                <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 opacity-60" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    lang === "tr"
                      ? "Ürün veya kategori ara (örn. Berliner, Kruvasan...)"
                      : "Search products..."
                  }
                  className="w-full pl-11 pr-4 py-3 rounded-full bg-white border-2 border-[#231710] shadow-ink-sm text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#E87722]"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-4 py-2 rounded-full border-2 border-[#231710] font-mono text-xs font-bold uppercase transition-all cursor-pointer ${
                      selectedCategory === cat
                        ? "bg-[#231710] text-[#FAF5EE]"
                        : "bg-white text-[#231710] shadow-ink-sm hover:bg-[#9CC3BC]"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </section>

          {/* Product Grid */}
          <section className="w-full bg-[#FAF5EE] py-14 sm:py-20 border-b-2 border-[#231710]">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
              {filtered.length === 0 ? (
                <div className="rounded-3xl bg-white border-2 border-[#231710] p-12 text-center">
                  <p className="font-display font-extrabold text-2xl">
                    {lang === "tr" ? "Aradığınız lezzet bulunamadı." : "No matching products found."}
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {filtered.map((product) => (
                    <Link
                      key={product.id}
                      href={`/urunler/${product.slug}`}
                      className="group rounded-3xl bg-white border-2 border-[#231710] shadow-ink overflow-hidden flex flex-col justify-between hover:-translate-y-1.5 transition-all duration-300"
                    >
                      <div>
                        <div className="relative aspect-[4/3] bg-[#231710] overflow-hidden border-b-2 border-[#231710]">
                          <img
                            src={product.photo}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <img
                            src={product.image}
                            alt=""
                            className="absolute right-3 bottom-3 w-20 h-20 object-contain cutout-shadow-light -rotate-6 group-hover:rotate-3 transition-transform duration-300"
                          />
                          <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#F5C443] text-[#231710] border border-[#231710] font-mono text-[10px] font-bold uppercase">
                            {product.tag}
                          </span>
                        </div>

                        <div className="p-5">
                          <p className="font-mono text-[11px] font-bold uppercase text-[#E87722] mb-1">
                            {product.category}
                          </p>
                          <h2 className="font-display font-extrabold text-2xl tracking-tight leading-tight group-hover:text-[#E87722] transition-colors">
                            {lang === "tr" ? product.name : product.enName}
                          </h2>
                          <p className="mt-2.5 text-sm text-[#231710]/75 line-clamp-2 leading-relaxed">
                            {lang === "tr" ? product.description : product.enDescription}
                          </p>
                        </div>
                      </div>

                      <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-[#231710]/10">
                        {product.showPrice && product.price > 0 ? (
                          <span className="font-display font-extrabold text-lg text-[#231710]">
                            {product.price} ₺
                          </span>
                        ) : (
                          <span className="font-mono text-[11px] font-bold uppercase opacity-60">
                            {lang === "tr" ? "Günlük Taze" : "Fresh Daily"}
                          </span>
                        )}
                        <span className="font-mono text-xs font-bold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                          {lang === "tr" ? "İncele" : "View"} <ArrowUpRight className="w-3.5 h-3.5" />
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
