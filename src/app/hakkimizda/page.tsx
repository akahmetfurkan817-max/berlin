"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { useCms } from "@/lib/useCms";

export default function HakkimizdaPage() {
  const { cms } = useCms();

  return (
    <SiteShell>
      {({ lang }) => (
        <>
          {/* Hero */}
          <section className="w-full bg-[#231710] text-[#FAF5EE] border-b-2 border-[#231710] pt-32 sm:pt-40 pb-16 sm:pb-24">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#9CC3BC] mb-4">
                  ◆ {lang === "tr" ? "HİKÂYEMİZ · BERLIN ART BAKERY" : "OUR STORY · BERLIN ART BAKERY"}
                </p>
                <h1 className="font-display font-extrabold text-5xl sm:text-7xl lg:text-[5rem] leading-[0.9] tracking-[-0.04em]">
                  {cms.about.headline}
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-[#FAF5EE]/85 leading-relaxed max-w-2xl">
                  {cms.about.intro}
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[2rem] border-[3px] border-[#FAF5EE] shadow-orange overflow-hidden aspect-[4/4] bg-[#E87722]">
                  <video
                    src="/media/videos/berlin-1.mp4"
                    poster="/media/photos/photo-01.jpg"
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 4 Alternating Editorial Blocks (Editable from /admin!) */}
          <section className="w-full bg-[#FAF5EE] text-[#231710] border-b-2 border-[#231710]">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24 space-y-16 sm:space-y-24">
              {cms.about.blocks.map((block, idx) => {
                const reversed = idx % 2 === 1;
                return (
                  <div
                    key={block.id}
                    className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
                  >
                    <div className={`lg:col-span-6 ${reversed ? "lg:order-2" : ""}`}>
                      <span className="inline-block font-mono text-xs font-bold uppercase tracking-widest px-3.5 py-1.5 rounded-full bg-[#F5C443] border-2 border-[#231710] shadow-ink-sm mb-4">
                        {block.eyebrow}
                      </span>
                      <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[0.98] mb-5">
                        {block.title}
                      </h2>
                      <p className="text-base sm:text-lg leading-relaxed text-[#231710]/85 bg-white border-2 border-[#231710] shadow-ink rounded-3xl p-6 sm:p-7">
                        {block.body}
                      </p>
                    </div>

                    <div className={`lg:col-span-6 ${reversed ? "lg:order-1" : ""}`}>
                      <div className="rounded-[2rem] border-2 border-[#231710] shadow-ink-lg overflow-hidden aspect-[16/11] bg-[#231710]">
                        <img
                          src={block.photo}
                          alt={block.title}
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* CTA Strip */}
              <div className="rounded-[2rem] bg-[#E87722] text-[#FAF5EE] border-2 border-[#231710] shadow-ink-lg p-8 sm:p-12 flex flex-wrap items-center justify-between gap-6">
                <div>
                  <h3 className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">
                    {lang === "tr"
                      ? "Fırınlarımızı ziyaret etmeye hazır mısın?"
                      : "Ready to visit our bakeries?"}
                  </h3>
                  <p className="mt-2 text-[#FAF5EE]/90">
                    Acarkent, Ethem Efendi, Üsküdar, Riva, Zekeriyaköy ve Ömerli’de her gün taze.
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/subeler"
                    className="px-6 py-3 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink font-display font-extrabold text-sm inline-flex items-center gap-2 hover:bg-[#F5C443]"
                  >
                    Şubeleri Gör <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/franchise"
                    className="px-6 py-3 rounded-full bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] shadow-ink font-display font-extrabold text-sm inline-flex items-center gap-2 hover:bg-[#9CC3BC] hover:text-[#231710]"
                  >
                    Franchise Başvurusu
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
