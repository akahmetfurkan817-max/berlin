"use client";

import React, { useMemo, useState } from "react";
import { MapPin, Phone, Clock, ArrowUpRight, Search, Building2, Factory } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { useCms } from "@/lib/useCms";

export default function SubelerPage() {
  const { cms } = useCms();
  const [filter, setFilter] = useState<"all" | "active" | "soon">("all");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cms.branches.filter((b) => {
      const okStatus = filter === "all" || b.status === filter;
      const okSearch =
        !q ||
        b.name.toLowerCase().includes(q) ||
        b.district.toLowerCase().includes(q) ||
        b.address.toLowerCase().includes(q);
      return okStatus && okSearch;
    });
  }, [cms.branches, filter, query]);

  return (
    <SiteShell>
      {({ lang }) => (
        <>
          <section className="w-full bg-[#9CC3BC] text-[#231710] border-b-2 border-[#231710] pt-32 sm:pt-40 pb-14 sm:pb-20">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
              <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-3">
                ◆ {lang === "tr" ? "ŞUBELERİMİZ · İSTANBUL" : "OUR BRANCHES · ISTANBUL"}
              </p>
              <h1 className="font-display font-extrabold text-5xl sm:text-7xl leading-[0.88] tracking-[-0.04em]">
                {lang === "tr" ? "Sana en yakın" : "Find your nearest"}
                <br />
                Berlin Bakery.
              </h1>

              <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="relative max-w-md w-full">
                  <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 opacity-60" />
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={lang === "tr" ? "Şube veya semt ara..." : "Search branch or district..."}
                    className="w-full pl-11 pr-4 py-3 rounded-full bg-[#FAF5EE] border-2 border-[#231710] shadow-ink-sm text-sm font-medium focus:outline-none"
                  />
                </div>

                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "all", label: `Tümü (${cms.branches.length})` },
                      {
                        id: "active",
                        label: `Açık (${cms.branches.filter((b) => b.status === "active").length})`,
                      },
                      {
                        id: "soon",
                        label: `Yakında (${cms.branches.filter((b) => b.status === "soon").length})`,
                      },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setFilter(f.id)}
                      className={`px-4 py-2 rounded-full border-2 border-[#231710] font-mono text-xs font-bold uppercase cursor-pointer ${
                        filter === f.id
                          ? "bg-[#231710] text-[#FAF5EE]"
                          : "bg-[#FAF5EE] text-[#231710] shadow-ink-sm"
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="w-full bg-[#FAF5EE] text-[#231710] border-b-2 border-[#231710] py-14 sm:py-20">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 space-y-14">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((b, idx) => (
                  <article
                    key={b.id}
                    className={`rounded-3xl border-2 border-[#231710] p-6 sm:p-7 flex flex-col justify-between ${
                      b.status === "soon"
                        ? "bg-[#EADCCB] border-dashed"
                        : "bg-white shadow-ink"
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <span className="font-mono text-xs font-bold opacity-55">0{idx + 1}</span>
                        <span
                          className={`font-mono text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full border border-[#231710] ${
                            b.status === "soon" ? "bg-[#F5C443]" : "bg-[#9CC3BC]"
                          }`}
                        >
                          {b.status === "soon" ? "YAKINDA SİZLERLE" : "AÇIK"}
                        </span>
                      </div>
                      <h2 className="font-display font-extrabold text-3xl tracking-tight">
                        {b.name}
                      </h2>
                      <p className="font-mono text-xs font-bold text-[#E87722] uppercase mt-1">
                        {b.district}
                      </p>
                      <p className="mt-4 text-sm opacity-80 flex items-start gap-2 leading-relaxed">
                        <MapPin className="w-4 h-4 shrink-0 mt-0.5 text-[#E87722]" />
                        <span>{b.address}</span>
                      </p>
                      <p className="mt-2.5 text-xs font-mono opacity-75 flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{b.hours}</span>
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#231710]/15 flex items-center gap-2.5">
                      {b.phone && (
                        <a
                          href={`tel:${b.phone.replace(/\s+/g, "")}`}
                          className="flex-1 py-2.5 px-4 rounded-full bg-[#FAF5EE] border-2 border-[#231710] font-mono text-xs font-bold inline-flex items-center justify-center gap-1.5 hover:bg-[#F5C443]"
                        >
                          <Phone className="w-3.5 h-3.5" /> {b.phone}
                        </a>
                      )}
                      <a
                        href={b.mapsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="flex-1 py-2.5 px-4 rounded-full bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] font-mono text-xs font-bold inline-flex items-center justify-center gap-1 hover:bg-[#E87722]"
                      >
                        Yol Tarifi <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>

              {/* HQ & Production Facility */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="rounded-3xl bg-[#F5C443] border-2 border-[#231710] shadow-ink p-7 sm:p-8">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest flex items-center gap-2 mb-3">
                    <Building2 className="w-4 h-4" /> GENEL MÜDÜRLÜK
                  </p>
                  <h3 className="font-display font-extrabold text-3xl mb-2">Üsküdar Merkez</h3>
                  <p className="text-sm font-medium opacity-85 mb-4">{cms.contact.hqAddress}</p>
                  <a
                    href={`tel:${cms.contact.hqPhone.replace(/\s+/g, "")}`}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#231710] text-[#FAF5EE] font-mono text-xs font-bold"
                  >
                    <Phone className="w-3.5 h-3.5" /> {cms.contact.hqPhone}
                  </a>
                </div>

                <div className="rounded-3xl bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] shadow-orange p-7 sm:p-8">
                  <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#9CC3BC] flex items-center gap-2 mb-3">
                    <Factory className="w-4 h-4" /> ÜRETİM TESİSLERİ
                  </p>
                  <h3 className="font-display font-extrabold text-3xl mb-2">Bulgurlu Fırın Atölyesi</h3>
                  <p className="text-sm opacity-80 mb-4">{cms.contact.factoryAddress}</p>
                  <span className="inline-block px-4 py-1.5 rounded-full bg-[#E87722] font-mono text-xs font-bold">
                    TÜM ŞUBELERE GÜNLÜK TAZE DAĞITIM
                  </span>
                </div>
              </div>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
