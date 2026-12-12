"use client";

import React, { useState } from "react";
import type { Lang } from "@/data/bakeryData";
import FloatingChrome from "./FloatingChrome";
import MonumentalFooter from "./MonumentalFooter";

interface SiteShellProps {
  children: React.ReactNode | ((ctx: { lang: Lang }) => React.ReactNode);
}

export default function SiteShell({ children }: SiteShellProps) {
  const [lang, setLang] = useState<Lang>("tr");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen w-full relative flex flex-col">
      <FloatingChrome
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "tr" ? "en" : "tr"))}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />
      <main className="flex-1">
        {typeof children === "function" ? children({ lang }) : children}
      </main>
      <MonumentalFooter lang={lang} />
    </div>
  );
}
