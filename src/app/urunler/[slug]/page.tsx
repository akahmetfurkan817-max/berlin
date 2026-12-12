"use client";

import React, { Suspense, useMemo } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Coffee,
  MapPin,
  Sparkles,
} from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { MENU_CATEGORIES } from "@/data/bakeryData";
import { slugify, type ProductItem } from "@/lib/cmsTypes";
import { useCms } from "@/lib/useCms";

function ProductDetailInner() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug || "";
  const { cms, loaded } = useCms();

  const product: ProductItem | null = useMemo(() => {
    const direct = cms.products.find((p) => p.slug === slug);
    if (direct) return direct;

    // Fallback: synthesize clean detail page for any curated menu item slug
    for (const cat of MENU_CATEGORIES) {
      for (const itemName of cat.items) {
        if (slugify(itemName) === slug) {
          return {
            id: slug,
            slug,
            name: itemName,
            enName: itemName,
            category: cat.name.tr,
            price: 0,
            showPrice: false,
            tag: "GÜNLÜK TAZE ÜRETİM",
            description:
              "Berlin Art Bakery ustaları tarafından her sabah gün doğmadan seçkin malzemelerle hazırlanan günlük taze imza lezzet.",
            enDescription:
              "Crafted fresh before sunrise by Berlin Art Bakery artisans using carefully selected ingredients.",
            ingredients: "Günlük taze hamur ve doğal seçkin malzemeler",
            allergens: ["Gluten", "Süt", "Yumurta"],
            pairing: "Berlin Özel Kavrum Kahve veya Taze Demleme Çay",
            image: cat.previewCutout,
            photo: cat.previewPhoto,
            featuredOnShelf: false,
            available: true,
          };
        }
      }
    }
    return null;
  }, [cms.products, slug]);

  const related = useMemo(() => {
    if (!product) return cms.products.slice(0, 3);
    const sameCat = cms.products.filter(
      (p) => p.slug !== product.slug && p.category === product.category
    );
    const others = cms.products.filter(
      (p) => p.slug !== product.slug && p.category !== product.category
    );
    return [...sameCat, ...others].slice(0, 3);
  }, [cms.products, product]);

  return (
    <SiteShell>
      {({ lang }) => (
        <>
          {!product && !loaded ? (
            <section className="min-h-[70vh] bg-[#E87722] text-[#FAF5EE] flex flex-col items-center justify-center p-10 text-center pt-32">
              <p className="font-display font-extrabold text-3xl animate-pulse">
                {lang === "tr" ? "Lezzet hazırlanıyor..." : "Loading product..."}
              </p>
            </section>
          ) : !product ? (
            <section className="min-h-[70vh] bg-[#FAF5EE] flex flex-col items-center justify-center p-10 text-center pt-32">
              <h1 className="font-display font-extrabold text-4xl sm:text-6xl mb-4">
                {lang === "tr" ? "Ürün Bulunamadı" : "Product Not Found"}
              </h1>
              <Link
                href="/urunler"
                className="px-6 py-3 rounded-full bg-[#E87722] text-[#FAF5EE] border-2 border-[#231710] shadow-ink font-display font-extrabold"
              >
                ← {lang === "tr" ? "Tüm Ürünlere Dön" : "Back to Products"}
              </Link>
            </section>
          ) : (
            <>
              {/* Hero Showcase */}
              <section className="w-full bg-[#E87722] text-[#FAF5EE] border-b-2 border-[#231710] pt-32 sm:pt-36 pb-16 sm:pb-24">
                <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
                  <Link
                    href="/urunler"
                    className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest px-4 py-2 rounded-full bg-[#231710] text-[#FAF5EE] mb-8 hover:bg-[#FAF5EE] hover:text-[#231710] transition-colors"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    {lang === "tr" ? "Tüm Ürünler" : "All Products"} / {product.category}
                  </Link>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-6 space-y-6">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-3.5 py-1.5 rounded-full bg-[#F5C443] text-[#231710] border-2 border-[#231710] shadow-ink-sm font-mono text-xs font-bold uppercase">
                          {product.tag}
                        </span>
                        <span className="px-3.5 py-1.5 rounded-full bg-[#9CC3BC] text-[#231710] border-2 border-[#231710] shadow-ink-sm font-mono text-xs font-bold uppercase">
                          {product.category}
                        </span>
                      </div>

                      <h1 className="font-display font-extrabold text-5xl sm:text-7xl xl:text-[5.25rem] leading-[0.88] tracking-[-0.04em]">
                        {lang === "tr" ? product.name : product.enName}
                      </h1>

                      {product.showPrice && product.price > 0 && (
                        <div className="inline-block px-5 py-2 rounded-2xl bg-[#231710] text-[#F5C443] border-2 border-[#FAF5EE] font-display font-extrabold text-3xl">
                          {product.price} ₺
                        </div>
                      )}

                      <p className="text-lg sm:text-xl font-medium leading-relaxed max-w-xl text-[#FAF5EE]/95">
                        {lang === "tr" ? product.description : product.enDescription}
                      </p>

                      <div className="flex flex-wrap gap-3 pt-2">
                        <Link
                          href="/subeler"
                          className="px-6 py-3.5 rounded-full bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] shadow-ink font-display font-extrabold text-sm inline-flex items-center gap-2 hover:bg-[#FAF5EE] hover:text-[#231710] transition-colors"
                        >
                          <MapPin className="w-4 h-4" />
                          {lang === "tr" ? "Şubelerimizde Dene" : "Find in Branches"}
                        </Link>
                        <a
                          href="https://qr.sebastianlogic.com/menu/151"
                          target="_blank"
                          rel="noreferrer"
                          className="px-6 py-3.5 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink font-display font-extrabold text-sm inline-flex items-center gap-2 hover:bg-[#F5C443] transition-colors"
                        >
                          QR Menü <ArrowUpRight className="w-4 h-4" />
                        </a>
                      </div>
                    </div>

                    {/* Visual Stage */}
                    <div className="lg:col-span-6 relative">
                      <div className="relative rounded-[2rem] border-[3px] border-[#231710] shadow-ink-lg overflow-hidden bg-[#231710] aspect-[4/3]">
                        <img
                          src={product.photo}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#231710]/60 via-transparent to-transparent" />
                      </div>

                      <img
                        src={product.image}
                        alt=""
                        className="hidden sm:block absolute -bottom-10 -left-8 w-44 md:w-52 h-auto object-contain cutout-shadow -rotate-6 pointer-events-none"
                      />
                    </div>
                  </div>
                </div>
              </section>

              {/* Craft Details Band */}
              <section className="w-full bg-[#FAF5EE] text-[#231710] border-b-2 border-[#231710] py-14 sm:py-20">
                <div className="max-w-[1440px] mx-auto px-5 sm:px-10 grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="rounded-3xl bg-[#F5C443] border-2 border-[#231710] shadow-ink p-6 sm:p-7">
                    <p className="font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-3">
                      <Sparkles className="w-4 h-4" />
                      {lang === "tr" ? "İÇERİK & ÜRETİM" : "CRAFT & INGREDIENTS"}
                    </p>
                    <p className="font-display font-bold text-lg leading-snug">
                      {product.ingredients ||
                        "Taş değirmen unu, doğal fermantasyon ve el işçiliğiyle her sabah taze üretim."}
                    </p>
                  </div>

                  <div className="rounded-3xl bg-[#9CC3BC] border-2 border-[#231710] shadow-ink p-6 sm:p-7">
                    <p className="font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-3">
                      <Coffee className="w-4 h-4" />
                      {lang === "tr" ? "EŞLİK ÖNERİSİ" : "PAIRING NOTE"}
                    </p>
                    <p className="font-display font-bold text-lg leading-snug">
                      {product.pairing}
                    </p>
                  </div>

                  <div className="rounded-3xl bg-white border-2 border-[#231710] shadow-ink p-6 sm:p-7">
                    <p className="font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-3">
                      <AlertCircle className="w-4 h-4" />
                      {lang === "tr" ? "ALERJEN BİLGİSİ" : "ALLERGENS"}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {product.allergens.map((a) => (
                        <span
                          key={a}
                          className="px-3.5 py-1.5 rounded-full bg-[#FAF5EE] border-2 border-[#231710] font-mono text-xs font-bold"
                        >
                          {a}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </section>

              {/* Related Products */}
              <section className="w-full bg-[#231710] text-[#FAF5EE] py-16 sm:py-20 border-b-2 border-[#231710]">
                <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
                  <div className="flex items-end justify-between mb-10">
                    <div>
                      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#9CC3BC] mb-2">
                        ◆ {lang === "tr" ? "BUNLARI DA DENEYİN" : "TRY THESE NEXT"}
                      </p>
                      <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight">
                        {lang === "tr" ? "Fırından diğer seçimler." : "More from the oven."}
                      </h2>
                    </div>
                    <Link
                      href="/urunler"
                      className="font-mono text-xs font-bold uppercase underline underline-offset-4 hover:text-[#F5C443]"
                    >
                      {lang === "tr" ? "Tümü →" : "All →"}
                    </Link>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {related.map((r) => (
                      <Link
                        key={r.id}
                        href={`/urunler/${r.slug}`}
                        className="group rounded-3xl bg-[#FAF5EE] text-[#231710] border-2 border-[#FAF5EE] shadow-orange overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-transform"
                      >
                        <div className="aspect-[16/10] bg-[#231710] relative overflow-hidden border-b-2 border-[#231710]">
                          <img
                            src={r.photo}
                            alt={r.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                          <img
                            src={r.image}
                            alt=""
                            className="absolute right-3 bottom-3 w-16 h-16 object-contain cutout-shadow-light"
                          />
                        </div>
                        <div className="p-5 flex items-center justify-between">
                          <div>
                            <p className="font-mono text-[10px] font-bold uppercase text-[#E87722]">
                              {r.category}
                            </p>
                            <h3 className="font-display font-extrabold text-xl">
                              {lang === "tr" ? r.name : r.enName}
                            </h3>
                          </div>
                          <ArrowUpRight className="w-5 h-5 shrink-0" />
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              </section>
            </>
          )}
        </>
      )}
    </SiteShell>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FAF5EE] flex items-center justify-center font-display font-bold text-xl text-[#231710]">
          Yükleniyor...
        </div>
      }
    >
      <ProductDetailInner />
    </Suspense>
  );
}
