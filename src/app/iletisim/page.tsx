"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone, ArrowUpRight } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { useCms } from "@/lib/useCms";

export default function IletisimPage() {
  const { cms } = useCms();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("Genel Bilgi");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await fetch("/api/submissions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "iletisim",
          name,
          phone,
          email,
          subject,
          extra: subject,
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
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-6">
              <div>
                <p className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-[#E87722] mb-3">
                  ◆ {lang === "tr" ? "İLETİŞİM · BİZE ULAŞIN" : "CONTACT US"}
                </p>
                <h1 className="font-display font-extrabold text-5xl sm:text-6xl leading-[0.9] tracking-[-0.04em]">
                  Sınırları olmayan fırınla konuşun.
                </h1>
              </div>

              <div className="rounded-3xl bg-[#F5C443] border-2 border-[#231710] shadow-ink p-6 sm:p-7 space-y-4">
                <p className="font-mono text-xs font-bold uppercase tracking-widest">
                  GENEL MÜDÜRLÜK
                </p>
                <p className="flex items-start gap-2.5 text-sm font-medium">
                  <MapPin className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{cms.contact.hqAddress}</span>
                </p>
                <p className="flex items-center gap-2.5 text-sm font-bold">
                  <Phone className="w-4 h-4 shrink-0" />
                  <a href={`tel:${cms.contact.hqPhone.replace(/\s+/g, "")}`}>
                    {cms.contact.hqPhone}
                  </a>
                </p>
                <p className="flex items-center gap-2.5 text-sm font-bold">
                  <Mail className="w-4 h-4 shrink-0" />
                  <a href={`mailto:${cms.contact.email}`}>{cms.contact.email}</a>
                </p>
                <div className="pt-2 flex flex-wrap gap-2.5">
                  <a
                    href={`tel:${cms.contact.hqPhone.replace(/\s+/g, "")}`}
                    className="px-4 py-2 rounded-full bg-[#231710] text-[#FAF5EE] font-mono text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Phone className="w-3.5 h-3.5" /> Ara
                  </a>
                  <a
                    href="https://maps.google.com/?q=Mimar+Sinan+Mah+Balaban+Cad+No+2+Uskudar"
                    target="_blank"
                    rel="noreferrer"
                    className="px-4 py-2 rounded-full bg-[#FAF5EE] text-[#231710] border-2 border-[#231710] font-mono text-xs font-bold inline-flex items-center gap-1"
                  >
                    Yol Tarifi Al <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

              <div className="rounded-3xl bg-white border-2 border-[#231710] shadow-ink-sm p-6">
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#E87722] mb-2">
                  ÜRETİM TESİSLERİ
                </p>
                <p className="text-sm font-medium">{cms.contact.factoryAddress}</p>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 rounded-[2rem] bg-white border-[3px] border-[#231710] shadow-ink-lg p-7 sm:p-10">
              <h2 className="font-display font-extrabold text-3xl mb-6">Mesaj Gönderin</h2>

              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-[#E87722] mx-auto" />
                  <h3 className="font-display font-extrabold text-3xl">Mesajınız İletildi!</h3>
                  <p className="text-base opacity-80">
                    Mesajınız yönetim panelimize kaydedildi. En kısa sürede dönüş yapacağız.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-3 rounded-full bg-[#231710] text-[#FAF5EE] font-display font-bold text-sm cursor-pointer"
                  >
                    Yeni Mesaj Gönder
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
                        Telefon
                      </label>
                      <input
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
                        Konu
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm bg-white"
                      >
                        <option>Genel Bilgi</option>
                        <option>Şube Deneyimi & Geri Bildirim</option>
                        <option>Toplu Sipariş & Kurumsal Etkinlik</option>
                        <option>Tedarik & İş Birliği</option>
                        <option>KVKK Başvurusu</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block font-mono text-xs font-bold uppercase mb-1.5">
                      Mesajınız *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Size nasıl yardımcı olabiliriz?"
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#231710] text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-4 rounded-full bg-[#E87722] text-[#FAF5EE] border-2 border-[#231710] shadow-ink font-display font-extrabold text-base hover:bg-[#231710] transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {submitting ? "Gönderiliyor..." : "Mesajı Gönder →"}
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
