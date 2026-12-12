"use client";

import React, { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { useCms } from "@/lib/useCms";

const CAREER_POSITIONS = [
  "Barista",
  "Kıdemli Barista / Baş Barista",
  "Laminasyon & Kruvasan Ustası",
  "Ekşi Maya Fırın Ustası",
  "Pastane Şefi / Pastry Chef",
  "Sıcak Mutfak & Kahvaltı Aşçısı",
  "Pasta & Tatlı Dekorasyon Ustası",
  "Sandviç & Hazırlık Personeli",
  "Kasiyer & Vitrinci",
  "Servis Personeli / Garson",
  "Şube Müdür Yardımcısı",
  "Şube Müdürü",
  "Üretim Tesisi Sorumlusu",
  "Lojistik & Sevkiyat Sürücüsü",
  "Kalite Kontrol Uzmanı",
  "Genel Müdürlük / Ofis Pozisyonları",
];

export default function KariyerPage() {
  const { cms } = useCms();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [position, setPosition] = useState(CAREER_POSITIONS[0]);
  const [preferredBranch, setPreferredBranch] = useState("Fark Etmez (Tüm Şubeler)");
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
          type: "kariyer",
          name,
          phone,
          email,
          position,
          preferredBranch,
          extra: `${position} · ${preferredBranch}`,
          message,
        }),
      });
      if (res.ok) {
        setSubmitted(true);
        setName("");
        setPhone("");
        setEmail("");
        setMessage("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteShell>
      {({ lang }) => (
        <section className="w-full bg-[#FAF5EE] text-[#231710] border-b-2 border-[#231710] pt-32 sm:pt-40 pb-20">
          <div className="max-w-[1440px] mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left Intro & Photo Card */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#E87722] mb-3">
                  ◆ {lang === "tr" ? "KARİYER · EKİBİMİZE KATIL" : "CAREERS · JOIN OUR TEAM"}
                </p>
                <h1 className="font-display font-extrabold text-5xl sm:text-6xl leading-[0.9] tracking-[-0.04em]">
                  Fırının kalbinde yerini al.
                </h1>
                <p className="mt-4 text-base sm:text-lg text-[#231710]/80 leading-relaxed">
                  Alman fırıncılık disipliniyle Fransız pastacılık zanaatini aynı çatı altında
                  üreten tutkulu ekibimize katılın.
                </p>
              </div>

              <div className="rounded-[2rem] border-2 border-[#231710] shadow-ink-lg overflow-hidden aspect-[4/3] bg-[#231710]">
                <img
                  src="/media/photos/photo-05.jpg"
                  alt="Berlin Art Bakery Ekibi"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="rounded-2xl bg-[#F5C443] border-2 border-[#231710] shadow-ink-sm p-5 text-sm font-medium">
                Başvurunuz{" "}
                <a
                  href="/docs/kvkk-aydinlatma-metni.pdf"
                  target="_blank"
                  rel="noreferrer"
                  className="underline font-bold"
                >
                  İş Başvurusu Adayı KVKK Aydınlatma Metni
                </a>{" "}
                kapsamında değerlendirilir.
              </div>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7 rounded-[2rem] bg-white border-[3px] border-[#231710] shadow-ink-lg p-7 sm:p-10">
              <h2 className="font-display font-extrabold text-3xl mb-6">İş Başvuru Formu</h2>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-[#E87722] mx-auto" />
                  <h3 className="font-display font-extrabold text-3xl">Başvurunuz Alındı!</h3>
                  <p className="text-base opacity-80">
                    İnsan kaynakları ekibimiz başvurunuzu panel üzerinden inceleyip size dönüş
                    yapacaktır.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-full bg-[#231710] text-[#FAF5EE] font-display font-bold text-sm cursor-pointer"
                  >
                    Yeni Başvuru Yap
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

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                        Başvurulan Pozisyon
                      </label>
                      <select
                        value={position}
                        onChange={(e) => setPosition(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm bg-white"
                      >
                        {CAREER_POSITIONS.map((pos) => (
                          <option key={pos}>{pos}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                        Tercih Edilen Şube / Bölge
                      </label>
                      <select
                        value={preferredBranch}
                        onChange={(e) => setPreferredBranch(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm bg-white"
                      >
                        <option>Fark Etmez (Tüm Şubeler)</option>
                        <option>Üretim Tesisi (Bulgurlu)</option>
                        <option>Genel Müdürlük (Üsküdar)</option>
                        {cms.branches.map((b) => (
                          <option key={b.id}>{b.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                      Deneyim & Kısa Özgeçmiş Özeti
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Daha önceki iş deneyimlerinizden ve yetkinliklerinizden kısaca bahsedin..."
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm"
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-xs leading-relaxed cursor-pointer">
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
                        İş Başvurusu Adayı KVKK Aydınlatma Metni
                      </a>
                      ’ni okudum ve kişisel verilerimin işlenmesini onaylıyorum.
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-full bg-[#231710] text-[#FAF5EE] border-2 border-[#231710] shadow-orange font-display font-extrabold text-base hover:bg-[#E87722] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? "Gönderiliyor..." : "Kariyer Başvurusunu Gönder →"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      )}
    </SiteShell>
  );
}
