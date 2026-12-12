"use client";

import React, { useState } from "react";
import Link from "next/link";
import { MapPin, Phone, Clock, ArrowUpRight } from "lucide-react";
import type { Branch, Lang } from "@/data/bakeryData";

interface BranchesAndFormsProps {
  lang: Lang;
  branches: Branch[];
}

export default function BranchesAndForms({
  lang,
  branches,
}: BranchesAndFormsProps) {
  const [filter, setFilter] = useState<"all" | "active" | "soon">("all");

  const visibleBranches = branches.filter((b) =>
    filter === "all" ? true : b.status === filter
  );
  const activeCount = branches.filter((b) => b.status === "active").length;
  const soonCount = branches.filter((b) => b.status === "soon").length;

  return (
    <section
      id="subeler"
      className="relative z-40 w-full bg-[#FAF5EE] text-[#231710] border-b-2 border-[#231710]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-16 sm:py-24">
        {/* Header & Filter Pills */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#E87722] mb-3">
              ◆ {lang === "tr" ? "ŞUBELERİMİZ · İSTANBUL" : "OUR BRANCHES · ISTANBUL"}
            </p>
            <h2 className="font-display font-extrabold text-5xl sm:text-7xl leading-[0.9] tracking-[-0.04em]">
              {lang === "tr" ? "Sana en yakın fırın." : "Your nearest bakery."}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {(
              [
                { id: "all", tr: `Tümü (${branches.length})`, en: `All (${branches.length})` },
                { id: "active", tr: `Açık (${activeCount})`, en: `Open (${activeCount})` },
                { id: "soon", tr: `Yakında (${soonCount})`, en: `Soon (${soonCount})` },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-4 py-2 rounded-full border-2 border-[#231710] font-mono text-xs font-bold uppercase transition-all cursor-pointer ${
                  filter === f.id
                    ? "bg-[#231710] text-[#FAF5EE]"
                    : "bg-[#FAF5EE] text-[#231710] shadow-ink-sm hover:bg-[#9CC3BC]"
                }`}
              >
                {lang === "tr" ? f.tr : f.en}
              </button>
            ))}

            <Link
              href="/subeler"
              className="px-4 py-2 rounded-full border-2 border-[#231710] bg-[#F5C443] text-[#231710] font-mono text-xs font-bold uppercase inline-flex items-center gap-1 shadow-ink-sm hover:-translate-y-0.5 transition-transform"
            >
              {lang === "tr" ? "Harita & Detay" : "Map & Details"}
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Editorial Branch Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {visibleBranches.map((b, idx) => (
            <article
              key={b.id}
              className={`rounded-3xl border-2 border-[#231710] p-6 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-1 ${
                b.status === "soon"
                  ? "bg-[#EADCCB] border-dashed"
                  : "bg-white shadow-ink"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="font-mono text-xs font-bold opacity-55">
                    0{idx + 1}
                  </span>
                  <span
                    className={`font-mono text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full border border-[#231710] ${
                      b.status === "soon"
                        ? "bg-[#F5C443] text-[#231710]"
                        : "bg-[#9CC3BC] text-[#231710]"
                    }`}
                  >
                    {b.status === "soon"
                      ? lang === "tr"
                        ? "YAKINDA"
                        : "SOON"
                      : lang === "tr"
                      ? "AÇIK"
                      : "OPEN"}
                  </span>
                </div>

                <h3 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight leading-none">
                  {b.name}
                </h3>
                <p className="font-mono text-xs font-bold text-[#E87722] uppercase tracking-wider mt-1.5">
                  {b.district}
                </p>

                <p className="mt-4 text-sm text-[#231710]/80 leading-relaxed flex items-start gap-2">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#E87722]" />
                  <span>{b.address}</span>
                </p>

                <p className="mt-2.5 text-xs font-mono opacity-75 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 shrink-0" />
                  <span>{b.hours}</span>
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#231710]/15 flex items-center gap-2">
                {b.phone ? (
                  <a
                    href={`tel:${b.phone.replace(/\s+/g, "")}`}
                    className="flex-1 py-2 px-3 rounded-full bg-[#FAF5EE] border-2 border-[#231710] font-mono text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-[#F5C443] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    {lang === "tr" ? "Ara" : "Call"}
                  </a>
                ) : null}
                <a
                  href={b.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2 px-3 rounded-full bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] font-mono text-xs font-bold inline-flex items-center justify-center gap-1 hover:bg-[#E87722] transition-colors"
                >
                  {lang === "tr" ? "Harita" : "Map"}
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Dedicated Franchise & Careers Banner Strip -> Links directly to /franchise & /kariyer */}
        <div className="mt-14 rounded-[2rem] bg-[#9CC3BC] border-2 border-[#231710] shadow-ink-lg p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] mb-2">
              ◆ {lang === "tr" ? "FRANCHISE & KARİYER" : "FRANCHISE & CAREERS"}
            </p>
            <h3 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight leading-[0.95]">
              {lang === "tr"
                ? "Güçlü bir markanın geleceğine ortak ol."
                : "Join the future of Berlin Art Bakery."}
            </h3>
          </div>
          <div className="lg:col-span-5 flex flex-wrap lg:justify-end gap-3">
            <Link
              href="/franchise"
              className="px-6 py-3.5 rounded-full bg-[#E87722] text-[#FAF5EE] border-2 border-[#231710] shadow-ink font-display font-extrabold text-sm sm:text-base hover:-translate-y-0.5 transition-transform"
            >
              {lang === "tr" ? "Franchise Sayfası →" : "Franchise Inquiry →"}
            </Link>
            <Link
              href="/kariyer"
              className="px-6 py-3.5 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] shadow-ink font-display font-extrabold text-sm sm:text-base hover:-translate-y-0.5 transition-transform"
            >
              {lang === "tr" ? "Kariyer / Ekibe Katıl" : "Careers"}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
