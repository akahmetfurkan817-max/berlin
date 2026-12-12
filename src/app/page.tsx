"use client";

import React, { useState } from "react";
import type { Lang } from "@/data/bakeryData";
import { useCms } from "@/lib/useCms";
import FloatingChrome from "@/components/FloatingChrome";
import PhysicsHero from "@/components/PhysicsHero";
import StatsBand from "@/components/StatsBand";
import VitrinShelf from "@/components/VitrinShelf";
import ProcessStack from "@/components/ProcessStack";
import MenuDirectory from "@/components/MenuDirectory";
import ManifestoAndGallery from "@/components/ManifestoAndGallery";
import BranchesAndForms from "@/components/BranchesAndForms";
import MonumentalFooter from "@/components/MonumentalFooter";

export default function HomePage() {
  const [lang, setLang] = useState<Lang>("tr");
  const [menuOpen, setMenuOpen] = useState(false);
  const { cms } = useCms();

  return (
    <div className="min-h-screen w-full relative">
      <FloatingChrome
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === "tr" ? "en" : "tr"))}
        menuOpen={menuOpen}
        setMenuOpen={setMenuOpen}
      />

      <main>
        <PhysicsHero lang={lang} heroOverride={cms.hero} />
        <StatsBand lang={lang} />
        <VitrinShelf lang={lang} products={cms.products} />
        <ProcessStack lang={lang} />
        <MenuDirectory lang={lang} products={cms.products} />
        <ManifestoAndGallery lang={lang} />
        <BranchesAndForms lang={lang} branches={cms.branches} />
      </main>

      <MonumentalFooter lang={lang} />
    </div>
  );
}
