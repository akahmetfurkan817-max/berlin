"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { HERO_THEMES, type Lang } from "@/data/bakeryData";
import type { HeroCopyOverride } from "@/lib/cmsTypes";

interface PhysicsBody {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  angle: number;
  vAngle: number;
  imgSrc: string;
}

interface ShelfRect {
  left: number;
  right: number;
  top: number;
  bottom: number;
}

interface PhysicsHeroProps {
  lang: Lang;
  heroOverride?: HeroCopyOverride;
}

export default function PhysicsHero({ lang, heroOverride }: PhysicsHeroProps) {
  const [themeIndex, setThemeIndex] = useState(0);
  const [floodState, setFloodState] = useState<{
    active: boolean;
    x: number;
    y: number;
    prevBg: string;
  }>({ active: false, x: 50, y: 85, prevBg: HERO_THEMES[0].bg });

  const [mouseTilt, setMouseTilt] = useState({ x: 0, y: 0 });
  const [spawnCount, setSpawnCount] = useState(0);

  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const line1Ref = useRef<HTMLSpanElement>(null);
  const line2Ref = useRef<HTMLSpanElement>(null);

  const bodiesRef = useRef<PhysicsBody[]>([]);
  const imagesRef = useRef<Map<string, HTMLImageElement>>(new Map());
  const shelvesRef = useRef<ShelfRect[]>([]);
  const mouseRef = useRef({ x: -999, y: -999, vx: 0, vy: 0 });
  const themeRef = useRef(HERO_THEMES[0]);

  const theme = HERO_THEMES[themeIndex];
  themeRef.current = theme;

  // Preload all cutout PNGs
  // Re-seed physics pastries when theme changes
  useEffect(() => {
    const uniqueUrls = Array.from(
      new Set(HERO_THEMES.flatMap((t) => [...t.physicsCutouts, t.featuredCutout]))
    );
    uniqueUrls.forEach((src) => {
      if (!imagesRef.current.has(src)) {
        const img = new Image();
        img.src = src;
        imagesRef.current.set(src, img);
      }
    });
  }, []);

  const updateShelves = useCallback(() => {
    const hero = heroRef.current;
    if (!hero) return;
    const hRect = hero.getBoundingClientRect();
    const shelves: ShelfRect[] = [];

    [line1Ref.current, line2Ref.current].forEach((el) => {
      if (!el) return;
      const r = el.getBoundingClientRect();
      shelves.push({
        left: r.left - hRect.left + 8,
        right: r.right - hRect.left - 8,
        top: r.top - hRect.top + r.height * 0.26,
        bottom: r.bottom - hRect.top,
      });
    });

    shelvesRef.current = shelves;
  }, []);

  const spawnBody = useCallback((x?: number, y?: number, burst = false) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const w = canvas.clientWidth;
    const cutouts = themeRef.current.physicsCutouts;
    const imgSrc = cutouts[Math.floor(Math.random() * cutouts.length)];
    const isMobile = w < 640;
    const r = isMobile ? 26 + Math.random() * 12 : 34 + Math.random() * 18;

    const spawnX =
      x !== undefined ? x : Math.max(r + 20, Math.min(w * 0.72, Math.random() * w * 0.65 + 40));
    const spawnY = y !== undefined ? y : -r - Math.random() * 240;

    bodiesRef.current.push({
      x: spawnX,
      y: spawnY,
      vx: burst ? (Math.random() - 0.5) * 8 : (Math.random() - 0.5) * 2.2,
      vy: burst ? -4 - Math.random() * 4 : Math.random() * 1.5,
      r,
      angle: Math.random() * Math.PI * 2,
      vAngle: (Math.random() - 0.5) * 0.08,
      imgSrc,
    });

    // Cap at 26 objects for silky 60fps
    if (bodiesRef.current.length > 26) {
      bodiesRef.current.shift();
    }
  }, []);

  const isDefaultTheme = themeIndex === 0 && lang === "tr" && heroOverride;
  const line1Text = isDefaultTheme ? heroOverride.line1 : theme.headlineLines[lang][0];
  const line2Text = isDefaultTheme ? heroOverride.line2 : theme.headlineLines[lang][1];
  const subcopyText = isDefaultTheme ? heroOverride.subcopy : theme.subcopy[lang];
  // Re-seed physics pastries when theme changes
  useEffect(() => {
    bodiesRef.current = [];
    const timer = setTimeout(() => {
      updateShelves();
      const count = window.innerWidth < 640 ? 7 : 12;
      for (let i = 0; i < count; i++) {
        spawnBody();
      }
    }, 120);
    return () => clearTimeout(timer);
  }, [themeIndex, updateShelves, spawnBody]);

  // Main 60fps 2D physics loop
  // Re-seed physics pastries when theme changes
  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      updateShelves();
    };

    resize();
    window.addEventListener("resize", resize);

    const gravity = hero.clientWidth < 640 ? 0.58 : 0.42;
    const floorOffset = hero.clientWidth < 640 ? 92 : 104; // above bottom floor bar

    const step = () => {
      const w = hero.clientWidth;
      const h = hero.clientHeight;
      const floorY = h - floorOffset;
      const bodies = bodiesRef.current;
      const shelves = shelvesRef.current;
      const mouse = mouseRef.current;

      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        b.vy += gravity;
        b.vx *= 0.994;
        b.vy *= 0.996;
        b.x += b.vx;
        b.y += b.vy;
        b.angle += b.vAngle;
        b.vAngle *= 0.985;

        // Cursor nudge interaction
        const dxM = b.x - mouse.x;
        const dyM = b.y - mouse.y;
        const distM = Math.hypot(dxM, dyM);
        const pushRadius = b.r + 56;
        if (distM < pushRadius && distM > 0.1) {
          const force = (1 - distM / pushRadius) * 2.1;
          b.vx += (dxM / distM) * force + mouse.vx * 0.14;
          b.vy += (dyM / distM) * force + mouse.vy * 0.14 - 0.6;
          b.vAngle += (dxM > 0 ? 1 : -1) * 0.025;
        }

        // Collide with headline text shelves!
        for (let s = 0; s < shelves.length; s++) {
          const sh = shelves[s];
          if (b.x > sh.left && b.x < sh.right) {
            const prevY = b.y - b.vy;
            if (b.vy > 0 && prevY + b.r <= sh.top + 18 && b.y + b.r >= sh.top) {
              b.y = sh.top - b.r;
              b.vy = -b.vy * 0.34;
              if (Math.abs(b.vy) < 0.7) b.vy = 0;
              b.vx *= 0.92;
              b.vAngle = b.vx * 0.015;
            }
          }
        }

        // Floor collision
        if (b.y + b.r > floorY) {
          b.y = floorY - b.r;
          b.vy = -b.vy * 0.4;
          if (Math.abs(b.vy) < 0.8) b.vy = 0;
          b.vx *= 0.91;
          b.vAngle = b.vx * 0.015;
        }

        // Walls
        if (b.x - b.r < 0) {
          b.x = b.r;
          b.vx = Math.abs(b.vx) * 0.55;
        } else if (b.x + b.r > w) {
          b.x = w - b.r;
          b.vx = -Math.abs(b.vx) * 0.55;
        }
      }

      // Circle-circle collisions between pastries
      for (let i = 0; i < bodies.length; i++) {
        for (let j = i + 1; j < bodies.length; j++) {
          const a = bodies[i];
          const b = bodies[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dist = Math.hypot(dx, dy);
          const minDist = (a.r + b.r) * 0.88;
          if (dist < minDist && dist > 0.01) {
            const overlap = (minDist - dist) * 0.5;
            const nx = dx / dist;
            const ny = dy / dist;
            a.x -= nx * overlap;
            a.y -= ny * overlap;
            b.x += nx * overlap;
            b.y += ny * overlap;

            const rvx = b.vx - a.vx;
            const rvy = b.vy - a.vy;
            const velAlongNormal = rvx * nx + rvy * ny;
            if (velAlongNormal < 0) {
              const impulse = -(1 + 0.35) * velAlongNormal * 0.5;
              a.vx -= impulse * nx;
              a.vy -= impulse * ny;
              b.vx += impulse * nx;
              b.vy += impulse * ny;
              a.vAngle += (Math.random() - 0.5) * 0.02;
              b.vAngle += (Math.random() - 0.5) * 0.02;
            }
          }
        }
      }

      // Draw each pastry cutout with crisp drop shadow
      for (let i = 0; i < bodies.length; i++) {
        const b = bodies[i];
        const img = imagesRef.current.get(b.imgSrc);
        if (!img || !img.complete || img.naturalWidth === 0) continue;

        const aspect = img.naturalWidth / img.naturalHeight;
        const drawH = b.r * 2.15;
        const drawW = drawH * aspect;

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.angle);
        ctx.shadowColor = "rgba(35, 23, 16, 0.34)";
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 4;
        ctx.shadowOffsetY = 7;
        ctx.drawImage(img, -drawW / 2, -drawH / 2, drawW, drawH);
        ctx.restore();
      }

      mouse.vx *= 0.8;
      mouse.vy *= 0.8;

      animId = requestAnimationFrame(step);
    };

    animId = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, [updateShelves]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseRef.current = {
      vx: x - mouseRef.current.x,
      vy: y - mouseRef.current.y,
      x,
      y,
    };
    const nx = (x / rect.width - 0.5) * 2;
    const ny = (y / rect.height - 0.5) * 2;
    setMouseTilt({ x: nx * 14, y: ny * 10 });
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    const touch = e.touches[0];
    if (!rect || !touch) return;
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;
    mouseRef.current = {
      vx: x - mouseRef.current.x,
      vy: y - mouseRef.current.y,
      x,
      y,
    };
  };

  const handleHeroClick = (e: React.MouseEvent<HTMLElement>) => {
    // Ignore clicks on buttons/links
    if ((e.target as HTMLElement).closest("button, a")) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    spawnBody(e.clientX - rect.left, e.clientY - rect.top, true);
    setSpawnCount((c) => c + 1);
  };

  const handleSwitchTheme = (idx: number, e: React.MouseEvent<HTMLButtonElement>) => {
    if (idx === themeIndex) return;
    const rect = heroRef.current?.getBoundingClientRect();
    const fx = rect ? ((e.clientX - rect.left) / rect.width) * 100 : 50;
    const fy = rect ? ((e.clientY - rect.top) / rect.height) * 100 : 88;
    setFloodState({
      active: true,
      x: fx,
      y: fy,
      prevBg: HERO_THEMES[themeIndex].bg,
    });
    setThemeIndex(idx);
    setTimeout(() => {
      setFloodState((s) => ({ ...s, active: false }));
    }, 750);
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onClick={handleHeroClick}
      className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden select-none cursor-crosshair"
      style={{ backgroundColor: floodState.active ? floodState.prevBg : theme.bg }}
    >
      {/* Radial Color Flood Layer */}
      {floodState.active && (
        <div
          key={theme.id}
          className="absolute inset-0 pointer-events-none animate-radial-flood z-0"
          style={{
            backgroundColor: theme.bg,
            ["--fx" as string]: `${floodState.x}%`,
            ["--fy" as string]: `${floodState.y}%`,
          }}
        />
      )}

      {/* Subtle architectural grid lines */}
      <div
        className="absolute inset-0 pointer-events-none z-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #FAF5EE 1px, transparent 1px), linear-gradient(to bottom, #FAF5EE 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      {/* 2D Physics Canvas (pastries land on headline letters!) */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 pointer-events-none z-20"
      />

      {/* Main Hero Content */}
      <div className="relative z-10 flex-1 max-w-[1440px] w-full mx-auto px-5 sm:px-10 pt-28 sm:pt-36 pb-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8 flex flex-col items-start">
          <p
            className="relative z-30 font-mono text-xs sm:text-sm font-bold tracking-[0.18em] uppercase mb-5 px-3 py-1 rounded-full border border-current/30 backdrop-blur-[2px]"
            style={{ color: theme.textColor }}
          >
            {theme.eyebrow[lang]}
          </p>

          <h1
            className="font-display font-extrabold text-[3.4rem] sm:text-[5.5rem] md:text-[6.8rem] xl:text-[8.2rem] leading-[0.88] tracking-[-0.04em] flex flex-col items-start gap-1"
            style={{ color: theme.textColor }}
          >
            <span ref={line1Ref} className="inline-block px-1">
              {line1Text}
            </span>
            <span ref={line2Ref} className="inline-block px-1">
              {line2Text}
            </span>
          </h1>

          <p
            className="mt-7 max-w-xl text-base sm:text-xl font-medium leading-relaxed opacity-95"
            style={{ color: theme.textColor }}
          >
            {subcopyText}
          </p>
        </div>

        {/* Right Side Floating Signature Cutout */}
        <div className="lg:col-span-4 flex items-center justify-center relative pointer-events-none">
          <div
            className="relative transition-transform duration-300 ease-out"
            style={{
              transform: `translate3d(${mouseTilt.x}px, ${mouseTilt.y}px, 0) rotate(${
                -7 + mouseTilt.x * 0.25
              }deg)`,
            }}
          >
            {/* Sticker badge behind featured pastry */}
            <div className="absolute -top-4 -right-3 sm:-right-6 z-20 px-3.5 py-1.5 rounded-full bg-[#F5C443] text-[#231710] border-2 border-[#231710] shadow-ink-sm font-mono text-xs font-bold uppercase rotate-6">
              {lang === "tr" ? "GÜNLÜK TAZE" : "FRESH DAILY"}
            </div>
            <img
              key={theme.featuredCutout}
              src={theme.featuredCutout}
              alt={theme.featuredAlt}
              className="w-56 sm:w-72 lg:w-[340px] h-auto object-contain cutout-shadow transition-all duration-500"
            />
          </div>
        </div>
      </div>

      {/* Bottom Interactive Floor Bar (Prix Studio style) */}
      <div
        className="relative z-30 w-full border-t-2 border-[#231710] transition-colors duration-500"
        style={{ backgroundColor: theme.floorBg, color: theme.floorText }}
      >
        <div className="max-w-[1440px] mx-auto px-5 sm:px-10 py-4 flex flex-wrap items-center justify-between gap-4">
          {/* Left: Active Theme Tag + Flavor Switcher Pills */}
          <div className="flex flex-wrap items-center gap-3 sm:gap-5">
            <span className="font-mono text-[11px] sm:text-xs font-bold tracking-widest uppercase hidden xl:inline-block">
              {theme.floorTag[lang]}
            </span>

            <div className="flex items-center gap-2">
              {HERO_THEMES.map((t, idx) => {
                const active = idx === themeIndex;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={(e) => handleSwitchTheme(idx, e)}
                    className={`px-3.5 sm:px-4 py-1.5 rounded-full border-2 border-[#231710] font-display font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                      active
                        ? "bg-[#231710] text-[#FAF5EE] shadow-none translate-y-[2px]"
                        : "bg-[#FAF5EE] text-[#231710] shadow-ink-sm hover:-translate-y-0.5"
                    }`}
                  >
                    {t.chipLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Center: Physics Play Hint */}
          <div className="hidden md:flex items-center gap-2 font-mono text-xs opacity-80">
            <Sparkles className="w-3.5 h-3.5" />
            <span>
              {lang === "tr"
                ? `İmleçle it, tıkla, fırından yenisi düşsün.${spawnCount > 0 ? ` (+${spawnCount})` : ""}`
                : `Nudge with cursor, click to drop more.${spawnCount > 0 ? ` (+${spawnCount})` : ""}`}
            </span>
          </div>

          {/* Right: Primary CTA Pill */}
          <Link
            href="/urunler"
            className="px-5 py-2 rounded-full border-2 border-[#231710] shadow-ink-sm font-display font-extrabold text-xs sm:text-sm inline-flex items-center gap-2 hover:-translate-y-0.5 active:translate-y-0 transition-transform"
            style={{
              backgroundColor: theme.accentPillBg,
              color: theme.accentPillText,
            }}
          >
            {lang === "tr" ? "Tüm Ürünler" : "All Products"}
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
