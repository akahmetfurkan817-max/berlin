"use client";

import React from "react";
import { PROCESS_STEPS, type Lang } from "@/data/bakeryData";

export default function ProcessStack({ lang }: { lang: Lang }) {
  return (
    <section id="surec" className="relative w-full bg-[#231710]">
      {/* Intro Eyebrow Strip */}
      <div className="bg-[#FAF5EE] text-[#231710] border-b-2 border-[#231710] px-5 sm:px-10 py-6">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-4">
          <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase">
            ◆ {lang === "tr" ? "HAMURDAN FIRINA · 3 ADIMDA ZANAAT" : "FROM DOUGH TO OVEN · 3 STEPS"}
          </p>
          <div className="flex items-center gap-3 font-mono text-xs font-bold">
            <span>01</span>
            <span className="w-6 h-[2px] bg-[#231710]" />
            <span>02</span>
            <span className="w-6 h-[2px] bg-[#231710]" />
            <span>03</span>
          </div>
        </div>
      </div>

      {/* Story Cards: natural vertical scroll on mobile so full video is never cut off; sticky stacking on lg+ */}
      <div className="relative">
        {PROCESS_STEPS.map((step, index) => (
          <div
            key={step.num}
            className="relative lg:sticky lg:top-0 lg:min-h-screen w-full flex items-center border-t-2 border-[#231710] rounded-t-[2rem] sm:rounded-t-[3rem] overflow-hidden shadow-[0_-14px_30px_rgba(35,23,16,0.28)]"
            style={{
              backgroundColor: step.bg,
              zIndex: 10 + index,
            }}
          >
            <div className="max-w-[1440px] w-full mx-auto px-5 sm:px-10 py-12 sm:py-16 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-center">
              {/* Left Editorial Copy + Giant Outlined Numeral */}
              <div className="lg:col-span-6 flex flex-col items-start text-[#231710]">
                <div className="flex items-center gap-3 sm:gap-4 mb-3 sm:mb-4">
                  <span className="stroke-num font-display font-extrabold text-[4.75rem] sm:text-[8.5rem] lg:text-[11rem] leading-[0.82] tracking-tighter select-none">
                    {step.num}
                  </span>
                  <div className="flex flex-col gap-1.5">
                    <span
                      className="font-mono text-[10px] sm:text-xs font-bold uppercase tracking-widest px-3 py-1.5 rounded-full border-2 border-[#231710] shadow-ink-sm"
                      style={{
                        backgroundColor: step.pillBg,
                        color: step.pillText,
                      }}
                    >
                      {step.subtitle[lang]}
                    </span>
                    <span className="font-mono text-xs font-bold opacity-70 pl-1">
                      {index + 1} / {PROCESS_STEPS.length}
                    </span>
                  </div>
                </div>

                <h3 className="font-display font-extrabold text-4xl sm:text-7xl xl:text-[5.5rem] leading-[0.9] tracking-[-0.04em] mt-1">
                  {step.title[lang]}
                </h3>

                <p className="mt-4 sm:mt-6 text-base sm:text-xl font-medium leading-relaxed max-w-xl bg-[#FAF5EE]/90 border-2 border-[#231710] shadow-ink rounded-2xl p-4 sm:p-6">
                  {step.body[lang]}
                </p>
              </div>

              {/* Right Framed Real Ondigital Video Showcase (Full portrait ratio on mobile so nothing crops) */}
              <div className="lg:col-span-6 flex justify-center lg:justify-end">
                <div className="relative w-full max-w-[340px] sm:max-w-[440px] lg:max-w-[500px] aspect-[9/14] sm:aspect-[9/12] lg:aspect-[4/4.6] rounded-[1.75rem] sm:rounded-[2rem] border-[3px] border-[#231710] shadow-ink-lg overflow-hidden bg-[#231710]">
                  <video
                    src={step.video}
                    poster={step.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    controls={false}
                    preload="metadata"
                    className="w-full h-full object-cover"
                  />
                  {/* Corner Film Badge */}
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#231710]/85 text-[#FAF5EE] border border-[#FAF5EE]/30 font-mono text-[10px] sm:text-[11px] font-bold tracking-widest uppercase backdrop-blur-sm">
                    ● BERLIN ATÖLYE · {step.num}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
