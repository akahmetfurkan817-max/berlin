"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STATS, type Lang } from "@/data/bakeryData";

gsap.registerPlugin(ScrollTrigger);

export default function StatsBand({ lang }: { lang: Lang }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".stat-num", {
        y: 50,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="w-full bg-[#F5C443] text-[#231710] border-b-2 border-[#231710]"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 pt-10 sm:pt-14 pb-12 sm:pb-16">
        <div className="flex items-center justify-between mb-8">
          <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
            ◆ {lang === "tr" ? "SAYILARLA BERLİN" : "BERLIN IN NUMBERS"}
          </p>
          <span className="font-mono text-xs uppercase tracking-widest opacity-70 hidden sm:inline">
            {lang === "tr" ? "GÜNDOĞUMUNDAN GECEYE" : "FROM DAWN TO DUSK"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t-2 border-l-2 border-[#231710]">
          {STATS.map((s) => (
            <div
              key={s.index}
              className="border-r-2 border-b-2 border-[#231710] p-6 sm:p-8 flex flex-col justify-between min-h-[220px] sm:min-h-[260px] group hover:bg-[#FAF5EE] transition-colors duration-300"
            >
              <div className="overflow-hidden">
                <div className="stat-num font-display font-extrabold text-6xl sm:text-7xl xl:text-[5.25rem] leading-[0.88] tracking-[-0.04em]">
                  {lang === "tr" ? s.value : s.enValue}
                </div>
              </div>

              <div className="mt-8 flex items-end justify-between gap-4">
                <p className="text-sm sm:text-[15px] font-medium leading-snug max-w-[230px]">
                  {s.label[lang]}
                </p>
                <span className="font-mono text-xs font-bold opacity-55 shrink-0">
                  {s.index}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
