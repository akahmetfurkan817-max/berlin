"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import type { Lang } from "@/data/bakeryData";

function InstagramIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

const PERCHED_CUTOUTS = [
  { src: "/media/cutouts/brezel.png", alt: "Brezel", pos: "left-[4%] -top-10 sm:-top-16 -rotate-12 w-16 sm:w-28" },
  { src: "/media/cutouts/croissant.png", alt: "Kruvasan", pos: "left-[22%] -top-8 sm:-top-14 rotate-6 w-20 sm:w-32" },
  { src: "/media/cutouts/berliner.png", alt: "Berliner", pos: "left-[42%] -top-10 sm:-top-16 -rotate-6 w-16 sm:w-28" },
  { src: "/media/cutouts/sourdough.png", alt: "Ekşi Maya", pos: "left-[61%] -top-8 sm:-top-14 rotate-12 w-20 sm:w-32" },
  { src: "/media/cutouts/coffee.png", alt: "Kahve", pos: "left-[78%] -top-12 sm:-top-20 -rotate-6 w-12 sm:w-20" },
  { src: "/media/cutouts/simit.png", alt: "Simit", pos: "right-[2%] -top-8 sm:-top-14 rotate-12 w-16 sm:w-24" },
];

export default function MonumentalFooter({
  lang,
}: {
  lang: Lang;
  onOpenFormModal?: (tab: "franchise" | "kariyer" | "iletisim") => void;
}) {
  return (
    <footer className="relative z-40 w-full bg-[#231710] text-[#FAF5EE] overflow-hidden pt-20 sm:pt-28 pb-10">
      {/* Monumental Edge-to-Edge Wordmark with Perched Cutouts */}
      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-8 mb-14 sm:mb-20 select-none">
        {PERCHED_CUTOUTS.map((c) => (
          <img
            key={c.alt}
            src={c.src}
            alt={c.alt}
            className={`absolute z-10 h-auto object-contain cutout-shadow-light pointer-events-none hover:scale-110 transition-transform ${c.pos}`}
          />
        ))}
        <div
          className="font-display font-extrabold text-[22vw] xl:text-[18rem] leading-[0.82] tracking-[-0.06em] text-center text-[#E87722]"
          style={{ textShadow: "8px 8px 0px #0F0906" }}
        >
          BERLIN
        </div>
      </div>

      {/* 4-Column Editorial Footer Grid */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 border-t-2 border-[#FAF5EE]/15 pt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9CC3BC] mb-4">
            {lang === "tr" ? "KEŞFET" : "EXPLORE"}
          </p>
          <ul className="space-y-2.5 font-display font-bold text-lg">
            <li>
              <Link href="/hakkimizda" className="hover:text-[#F5C443] transition-colors">
                {lang === "tr" ? "Hakkımızda" : "About Us"}
              </Link>
            </li>
            <li>
              <Link href="/urunler" className="hover:text-[#F5C443] transition-colors">
                {lang === "tr" ? "Ürünler & Menü" : "Products & Menu"}
              </Link>
            </li>
            <li>
              <Link href="/subeler" className="hover:text-[#F5C443] transition-colors">
                {lang === "tr" ? "Şubelerimiz" : "Our Branches"}
              </Link>
            </li>
            <li>
              <Link href="/admin" className="text-[#9CC3BC] hover:text-[#F5C443] transition-colors">
                {lang === "tr" ? "Yönetim Paneli" : "Admin Panel"}
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9CC3BC] mb-4">
            {lang === "tr" ? "KURUMSAL" : "PARTNERSHIP"}
          </p>
          <ul className="space-y-2.5 font-display font-bold text-lg">
            <li>
              <Link href="/franchise" className="hover:text-[#F5C443] transition-colors">
                Franchise
              </Link>
            </li>
            <li>
              <Link href="/kariyer" className="hover:text-[#F5C443] transition-colors">
                {lang === "tr" ? "Kariyer" : "Careers"}
              </Link>
            </li>
            <li>
              <Link href="/iletisim" className="hover:text-[#F5C443] transition-colors">
                {lang === "tr" ? "İletişim" : "Contact"}
              </Link>
            </li>
            <li>
              <a
                href="https://qr.sebastianlogic.com/menu/151"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#F5C443] transition-colors"
              >
                QR Menü <ArrowUpRight className="w-4 h-4" />
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9CC3BC] mb-4">
            {lang === "tr" ? "GENEL MÜDÜRLÜK" : "HEADQUARTERS"}
          </p>
          <a
            href="tel:+905321731708"
            className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#F5C443] inline-flex items-center gap-2 hover:text-[#FAF5EE] transition-colors"
          >
            <Phone className="w-5 h-5" /> 0532 173 17 08
          </a>
          <p className="mt-3 text-sm text-[#FAF5EE]/75 leading-relaxed">
            Mimar Sinan Mah. Balaban Cad. No:2, Üsküdar / İstanbul
          </p>
          <a
            href="mailto:info@berlinbakerytr.com"
            className="mt-3 inline-flex items-center gap-2 font-mono text-xs text-[#FAF5EE]/85 hover:text-[#E87722]"
          >
            <Mail className="w-3.5 h-3.5" /> info@berlinbakerytr.com
          </a>
        </div>

        <div>
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#9CC3BC] mb-4">
            {lang === "tr" ? "TAKİP ET" : "FOLLOW US"}
          </p>
          <a
            href="https://www.instagram.com/berlinbakerytr/"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 px-5 py-3 rounded-full bg-[#E87722] text-[#FAF5EE] border-2 border-[#FAF5EE] font-display font-extrabold text-sm hover:bg-[#F5C443] hover:text-[#231710] transition-colors"
          >
            <InstagramIcon className="w-4 h-4" /> @berlinbakerytr
          </a>
          <p className="mt-4 text-xs text-[#FAF5EE]/60 leading-relaxed">
            {lang === "tr"
              ? "Üretim Tesisi: Bulgurlu Mh. Kısacık Sk. No:2, Üsküdar / İstanbul"
              : "Production Facility: Bulgurlu Mh. Kısacık Sk. No:2, Üsküdar / Istanbul"}
          </p>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 mt-12 pt-6 border-t border-[#FAF5EE]/15 flex flex-wrap items-center justify-between gap-3 font-mono text-xs text-[#FAF5EE]/65">
        <span>
          © 2026 Berlin Art Bakery. {lang === "tr" ? "Tüm hakları saklıdır." : "All rights reserved."}
        </span>
        <div className="flex flex-wrap items-center gap-4">
          <a
            href="/docs/kvkk-aydinlatma-metni.pdf"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#F5C443] underline underline-offset-4"
          >
            KVKK Aydınlatma Metni
          </a>
          <a
            href="/docs/gizlilik-politikasi.pdf"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#F5C443] underline underline-offset-4"
          >
            Gizlilik Politikası
          </a>
          <a
            href="/docs/cerez-politikasi.pdf"
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#F5C443] underline underline-offset-4"
          >
            Çerez Politikası
          </a>
        </div>
      </div>
    </footer>
  );
}
