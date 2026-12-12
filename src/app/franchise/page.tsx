"use client";

import React, { useState } from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { useCms } from "@/lib/useCms";

export default function FranchisePage() {
  const { cms } = useCms();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [city, setCity] = useState("");
  const [budget, setBudget] = useState("5M - 8M TL");
  const [experience, setExperience] = useState("");
  const [storeStatus, setStoreStatus] = useState("Lokasyon arıyorum");
  const [message, setMessage] = useState("");
  const [kvkk, setKvkk] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!kvkk) return;
    setSubmitting(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "franchise",
          name,
          phone,
          email,
          city,
          budget,
          experience,
          storeStatus,
          extra: `${city} · ${budget} · ${storeStatus}`,
          message,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        setName("");
        setPhone("");
        setEmail("");
        setCity("");
        setExperience("");
        setMessage("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteShell>
      {({ lang }) => (
        <>
          <section className="w-full bg-[#9CC3BC] text-[#231710] border-b-2 border-[#231710] pt-32 sm:pt-40 pb-16 sm:pb-24">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-4">
                  ◆ {lang === "tr" ? "FRANCHISE FIRSATI · BERLIN ART BAKERY" : "FRANCHISE PARTNERSHIP"}
                </p>
                <h1 className="font-display font-extrabold text-5xl sm:text-7xl leading-[0.9] tracking-[-0.04em]">
                  {cms.franchise.headline}
                </h1>
                <p className="mt-6 text-lg sm:text-xl leading-relaxed max-w-2xl text-[#231710]/90">
                  {cms.franchise.subheadline}
                </p>
                <a
                  href="#franchise-form"
                  className="mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-full bg-[#E87722] text-[#FAF5EE] border-2 border-[#231710] shadow-ink font-display font-extrabold text-base hover:bg-[#231710] transition-colors"
                >
                  Franchise Başvurusu Yap <ArrowRight className="w-5 h-5" />
                </a>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-[2rem] border-[3px] border-[#231710] shadow-ink-lg overflow-hidden aspect-[4/3] bg-[#231710]">
                  <img
                    src="/media/photos/photo-04.jpg"
                    alt="Berlin Art Bakery Şube Atmosferi"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </section>

          {/* 5 Pillars */}
          <section className="w-full bg-[#F5C443] text-[#231710] border-b-2 border-[#231710] py-16 sm:py-20">
            <div className="max-w-[1440px] mx-auto px-5 sm:px-10">
              <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-3">
                ◆ NEDEN BERLIN ART BAKERY?
              </p>
              <h2 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight mb-10">
                5 güçlü sütun üzerinde yükselen marka.
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {cms.franchise.pillars.map((p, idx) => (
                  <div
                    key={p.title}
                    className="rounded-3xl bg-[#FAF5EE] border-2 border-[#231710] shadow-ink p-6 sm:p-7 flex flex-col justify-between"
                  >
                    <span className="font-display font-extrabold text-4xl text-[#E87722] mb-3">
                      0{idx + 1}
                    </span>
                    <div>
                      <h3 className="font-display font-extrabold text-2xl mb-2">{p.title}</h3>
                      <p className="text-sm leading-relaxed text-[#231710]/80">{p.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Application Form */}
          <section
            id="franchise-form"
            className="w-full bg-[#FAF5EE] text-[#231710] border-b-2 border-[#231710] py-16 sm:py-24"
          >
            <div className="max-w-3xl mx-auto px-5 sm:px-8">
              <div className="rounded-[2rem] bg-white border-[3px] border-[#231710] shadow-ink-lg p-7 sm:p-10">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87722] mb-2">
                  ◆ ÖN BAŞVURU FORMU
                </p>
                <h2 className="font-display font-extrabold text-3xl sm:text-5xl tracking-tight mb-8">
                  Franchise Başvurusu
                </h2>

                {submitted ? (
                  <div className="py-12 text-center space-y-4">
                    <CheckCircle2 className="w-16 h-16 text-[#E87722] mx-auto" />
                    <h3 className="font-display font-extrabold text-3xl">
                      Başvurunuz Alındı!
                    </h3>
                    <p className="text-base opacity-80 max-w-md mx-auto">
                      Franchise başvurunuz Firebase/Yönetim Paneli sistemimize kaydedildi. İş geliştirme
                      ekibimiz en kısa sürede sizinle iletişime geçecektir.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-3 rounded-full bg-[#231710] text-[#FAF5EE] font-display font-bold text-sm cursor-pointer"
                    >
                      Yeni Başvuru Gönder
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                          Ad Soyad *
                        </label>
                        <input
                          required
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Adınız Soyadınız"
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                          Telefon *
                        </label>
                        <input
                          required
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="05XX XXX XX XX"
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                          E-posta *
                        </label>
                        <input
                          required
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="ornek@mail.com"
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm"
                        />
                      </div>
                      <div>
                        <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                          Hedef Şehir / Semt *
                        </label>
                        <input
                          required
                          type="text"
                          value={city}
                          onChange={(e) => setCity(e.target.value)}
                          placeholder="Örn: İstanbul / Caddebostan"
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                          Planlanan Yatırım Bütçesi
                        </label>
                        <select
                          value={budget}
                          onChange={(e) => setBudget(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm bg-white"
                        >
                          <option>3M - 5M TL</option>
                          <option>5M - 8M TL</option>
                          <option>8M - 12M TL</option>
                          <option>12M TL ve üzeri</option>
                        </select>
                      </div>
                      <div>
                        <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                          Mağaza / Mülk Durumu
                        </label>
                        <select
                          value={storeStatus}
                          onChange={(e) => setStoreStatus(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm bg-white"
                        >
                          <option>Lokasyon arıyorum</option>
                          <option>Kiralık mağaza adayım var</option>
                          <option>Mülk sahibiyim</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                        Sektör / İşletme Tecrübesi
                      </label>
                      <input
                        type="text"
                        value={experience}
                        onChange={(e) => setExperience(e.target.value)}
                        placeholder="Gıda, kafe veya perakende geçmişiniz (kısaca)"
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm"
                      />
                    </div>

                    <div>
                      <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                        Ek Notlarınız
                      </label>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Lokasyon metrekare bilgisi veya sorularınız..."
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm"
                      />
                    </div>

                    <label className="flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer pt-1">
                      <input
                        required
                        type="checkbox"
                        checked={kvkk}
                        onChange={(e) => setKvkk(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[#E87722]"
                      />
                      <span>
                        <a
                          href="/docs/kvkk-aydinlatma-metni.pdf"
                          target="_blank"
                          rel="noreferrer"
                          className="underline font-bold text-[#E87722]"
                        >
                          KVKK Aydınlatma Metni
                        </a>{" "}
                        ve{" "}
                        <a
                          href="/docs/gizlilik-politikasi.pdf"
                          target="_blank"
                          rel="noreferrer"
                          className="underline font-bold text-[#E87722]"
                        >
                          Gizlilik Politikası
                        </a>{" "}
                        kapsamında başvurumun değerlendirilmesini onaylıyorum.
                      </span>
                    </label>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 rounded-full bg-[#E87722] text-[#FAF5EE] border-2 border-[#231710] shadow-ink font-display font-extrabold text-base hover:bg-[#231710] transition-colors cursor-pointer disabled:opacity-50"
                    >
                      {submitting ? "Gönderiliyor..." : "Franchise Başvurusunu Gönder →"}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </section>
        </>
      )}
    </SiteShell>
  );
}
