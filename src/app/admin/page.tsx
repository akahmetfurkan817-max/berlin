"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Database,
  ExternalLink,
  FileText,
  Inbox,
  LayoutDashboard,
  Lock,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Save,
  Search,
  Star,
  Store,
  Trash2,
  UtensilsCrossed,
  X,
} from "lucide-react";
import {
  DEFAULT_CMS_CONTENT,
  slugify,
  type CmsContent,
  type FormSubmission,
  type ProductItem,
} from "@/lib/cmsTypes";
import type { Branch } from "@/data/bakeryData";

const ADMIN_PIN = process.env.NEXT_PUBLIC_ADMIN_PIN || "berlin2026";

const CUTOUT_OPTIONS = [
  { label: "Pretzel", value: "/media/cutouts/brezel.png" },
  { label: "Kruvasan", value: "/media/cutouts/croissant.png" },
  { label: "Berliner", value: "/media/cutouts/berliner.png" },
  { label: "Ekşi Maya", value: "/media/cutouts/sourdough.png" },
  { label: "Kahve", value: "/media/cutouts/coffee.png" },
  { label: "Simit", value: "/media/cutouts/simit.png" },
];

const PHOTO_OPTIONS = [
  { label: "Çekim #1", value: "/media/photos/photo-01.jpg" },
  { label: "Çekim #2", value: "/media/photos/photo-02.jpg" },
  { label: "Çekim #3", value: "/media/photos/photo-03.jpg" },
  { label: "Çekim #4", value: "/media/photos/photo-04.jpg" },
  { label: "Çekim #5", value: "/media/photos/photo-05.jpg" },
  { label: "Çekim #6", value: "/media/photos/photo-06.jpg" },
  { label: "Çekim #7", value: "/media/photos/photo-07.jpg" },
  { label: "Çekim #8", value: "/media/photos/photo-08.jpg" },
];

const CATEGORY_OPTIONS = [
  "Kahvaltılar",
  "Kruvasan Sandviçler",
  "Kruvasanlar",
  "Bretzel Sandviçler",
  "Berlinerler",
  "Simitler & Pretzel",
  "Pastalar & Tatlılar",
  "Sıcak & Soğuk Kahveler",
];

type AdminTab = "overview" | "products" | "content" | "branches" | "submissions" | "firebase";

function emptyProduct(): ProductItem {
  return {
    id: `prod_${Date.now()}`,
    slug: "",
    name: "",
    enName: "",
    category: CATEGORY_OPTIONS[0],
    price: 0,
    showPrice: false,
    tag: "GÜNLÜK TAZE",
    description: "",
    enDescription: "",
    ingredients: "",
    allergens: ["Gluten", "Süt"],
    pairing: "Berlin Özel Kavrum Kahve",
    image: CUTOUT_OPTIONS[0].value,
    photo: PHOTO_OPTIONS[0].value,
    featuredOnShelf: false,
    available: true,
  };
}

export default function AdminPage() {
  const [authed, setAuthed] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);

  const [tab, setTab] = useState<AdminTab>("overview");
  const [cms, setCms] = useState<CmsContent>(DEFAULT_CMS_CONTENT);
  const [backend, setBackend] = useState<"firebase" | "local">("local");
  const [submissions, setSubmissions] = useState<FormSubmission[]>([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Filters
  const [prodQuery, setProdQuery] = useState("");
  const [prodCategory, setProdCategory] = useState("Tümü");
  const [subFilter, setSubFilter] = useState<"all" | "franchise" | "kariyer" | "iletisim">("all");

  // Modals
  const [editingProduct, setEditingProduct] = useState<ProductItem | null>(null);
  const [isNewProduct, setIsNewProduct] = useState(false);
  const [allergenText, setAllergenText] = useState("Gluten, Süt");

  const [newBranchOpen, setNewBranchOpen] = useState(false);
  const [newBranch, setNewBranch] = useState<Branch>({
    id: "",
    name: "",
    district: "",
    address: "",
    phone: "",
    status: "active",
    mapsUrl: "https://maps.google.com/",
    hours: "08:00 – 22:30",
  });

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2800);
  };

  useEffect(() => {
    if (typeof window !== "undefined" && sessionStorage.getItem("berlin_admin_ok") === "1") {
      setAuthed(true);
    }
  }, []);

  const loadData = () => {
    fetch("/api/cms")
      .then((r) => r.json())
      .then((d) => {
        if (d?.content) setCms(d.content);
        if (d?.backend) setBackend(d.backend);
      })
      .catch(() => {});

    fetch("/api/submissions")
      .then((r) => r.json())
      .then((d) => {
        if (Array.isArray(d?.submissions)) setSubmissions(d.submissions);
      })
      .catch(() => {});
  };

  useEffect(() => {
    if (authed) loadData();
  }, [authed]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === ADMIN_PIN) {
      sessionStorage.setItem("berlin_admin_ok", "1");
      setAuthed(true);
      setPinError(false);
    } else {
      setPinError(true);
    }
  };

  const persistCms = async (nextCms: CmsContent, successMsg: string) => {
    setSaving(true);
    setCms(nextCms);
    try {
      const res = await fetch("/api/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(nextCms),
      });
      if (res.ok) {
        const data = await res.json();
        if (data?.backend) setBackend(data.backend);
        if (data?.content) setCms(data.content);
        showToast(successMsg);
      } else {
        showToast("Kaydederken bir hata oluştu.");
      }
    } finally {
      setSaving(false);
    }
  };

  const openProductEditor = (product?: ProductItem) => {
    if (product) {
      setEditingProduct({ ...product });
      setAllergenText(product.allergens.join(", "));
      setIsNewProduct(false);
    } else {
      const fresh = emptyProduct();
      setEditingProduct(fresh);
      setAllergenText("Gluten, Süt");
      setIsNewProduct(true);
    }
  };

  const handleSaveProductModal = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct || !editingProduct.name.trim()) return;

    const cleanSlug = editingProduct.slug.trim()
      ? slugify(editingProduct.slug)
      : slugify(editingProduct.name);

    const prepared: ProductItem = {
      ...editingProduct,
      name: editingProduct.name.trim(),
      enName: editingProduct.enName.trim() || editingProduct.name.trim(),
      slug: cleanSlug || `urun-${Date.now()}`,
      allergens: allergenText
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean),
    };

    const nextProducts = isNewProduct
      ? [prepared, ...cms.products]
      : cms.products.map((p) => (p.id === prepared.id ? prepared : p));

    await persistCms(
      { ...cms, products: nextProducts },
      isNewProduct ? `"${prepared.name}" eklendi!` : `"${prepared.name}" güncellendi!`
    );
    setEditingProduct(null);
  };

  const handleDeleteProduct = async (id: string, name: string) => {
    const nextCms = {
      ...cms,
      products: cms.products.filter((p) => p.id !== id),
    };
    await persistCms(nextCms, `"${name}" kaldırıldı.`);
  };

  const handleToggleShelf = async (id: string) => {
    const nextCms = {
      ...cms,
      products: cms.products.map((p) =>
        p.id === id ? { ...p, featuredOnShelf: !p.featuredOnShelf } : p
      ),
    };
    await persistCms(nextCms, "Vitrin durumu güncellendi.");
  };

  const handleToggleBranchStatus = async (id: string) => {
    const nextCms: CmsContent = {
      ...cms,
      branches: cms.branches.map((b) =>
        b.id === id ? { ...b, status: b.status === "active" ? "soon" : "active" } : b
      ),
    };
    await persistCms(nextCms, "Şube durumu güncellendi.");
  };

  const handleAddBranch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBranch.name.trim()) return;
    const created: Branch = {
      ...newBranch,
      id: slugify(newBranch.name) || `branch_${Date.now()}`,
    };
    await persistCms(
      { ...cms, branches: [...cms.branches, created] },
      `"${created.name}" şubesi eklendi!`
    );
    setNewBranchOpen(false);
    setNewBranch({
      id: "",
      name: "",
      district: "",
      address: "",
      phone: "",
      status: "active",
      mapsUrl: "https://maps.google.com/",
      hours: "08:00 – 22:30",
    });
  };

  const handleDeleteBranch = async (id: string) => {
    await persistCms(
      { ...cms, branches: cms.branches.filter((b) => b.id !== id) },
      "Şube silindi."
    );
  };

  const handleMarkReviewed = async (id: string) => {
    await fetch("/api/submissions", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setSubmissions((prev) =>
      prev.map((s) => (s.id === id ? { ...s, status: "incelendi" } : s))
    );
    showToast("Başvuru incelendi olarak işaretlendi.");
  };

  const handleDeleteSubmission = async (id: string) => {
    await fetch("/api/submissions", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });
    setSubmissions((prev) => prev.filter((s) => s.id !== id));
    showToast("Başvuru silindi.");
  };

  const filteredProducts = useMemo(() => {
    const q = prodQuery.trim().toLowerCase();
    return cms.products.filter((p) => {
      const okCat = prodCategory === "Tümü" || p.category === prodCategory;
      const okQ =
        !q || p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q);
      return okCat && okQ;
    });
  }, [cms.products, prodQuery, prodCategory]);

  const filteredSubmissions = useMemo(() => {
    if (subFilter === "all") return submissions;
    return submissions.filter((s) => s.type === subFilter);
  }, [submissions, subFilter]);

  const newSubCount = submissions.filter((s) => s.status === "yeni").length;
  const activeBranchCount = cms.branches.filter((b) => b.status === "active").length;

  // LOGIN SCREEN
  if (!authed) {
    return (
      <div className="min-h-screen bg-[#F6F7F9] text-slate-900 flex items-center justify-center p-5">
        <div className="w-full max-w-md rounded-3xl bg-white border border-slate-200 shadow-xl p-8">
          <div className="flex items-center gap-4 mb-6">
            <img
              src="/media/berlin-logo.webp"
              alt="Berlin Bakery"
              className="w-14 h-14 rounded-full border border-slate-200"
            />
            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#E87722]">
                YÖNETİM PANELİ
              </span>
              <h1 className="font-display font-bold text-2xl text-slate-900 leading-tight">
                Berlin Art Bakery
              </h1>
            </div>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1.5">
                Yönetici Şifresi
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="Şifrenizi girin"
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#E87722] focus:bg-white"
                />
              </div>
              <p className="text-xs text-slate-400 mt-2">
                Varsayılan şifre: <code className="text-slate-600 font-semibold">berlin2026</code>
              </p>
              {pinError && (
                <p className="text-xs font-semibold text-red-600 mt-1">
                  Hatalı şifre. Lütfen tekrar deneyin.
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-[#E87722] hover:bg-[#D46312] text-white font-semibold text-sm transition-colors cursor-pointer"
            >
              Giriş Yap
            </button>
          </form>

          <Link
            href="/"
            className="mt-6 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Web sitesine dön
          </Link>
        </div>
      </div>
    );
  }

  const sidebarItems: { id: AdminTab; label: string; icon: React.ElementType; badge?: number }[] = [
    { id: "overview", label: "Genel Bakış", icon: LayoutDashboard },
    { id: "products", label: "Ürünler & Menü", icon: UtensilsCrossed, badge: cms.products.length },
    { id: "content", label: "Hakkımızda & İçerik", icon: FileText },
    { id: "branches", label: "Şubeler", icon: Store, badge: cms.branches.length },
    { id: "submissions", label: "Gelen Başvurular", icon: Inbox, badge: newSubCount || undefined },
    { id: "firebase", label: "Firebase & Ayarlar", icon: Database },
  ];

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-slate-900 flex flex-col lg:flex-row">
      {/* Persistent Clean Sidebar */}
      <aside className="lg:w-64 lg:min-h-screen bg-white border-b lg:border-b-0 lg:border-r border-slate-200 flex flex-col justify-between shrink-0">
        <div>
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <img
                src="/media/berlin-logo.webp"
                alt="Berlin Bakery"
                className="w-10 h-10 rounded-full border border-slate-200"
              />
              <div>
                <p className="font-display font-bold text-sm leading-none text-slate-900">
                  Berlin Admin
                </p>
                <p className="text-[11px] text-slate-500 mt-1">
                  {backend === "firebase" ? "● Firebase Bağlı" : "● Yerel CMS"}
                </p>
              </div>
            </Link>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium whitespace-nowrap cursor-pointer transition-colors ${
                    active
                      ? "bg-[#E87722]/10 text-[#E87722] font-semibold"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="w-4 h-4 shrink-0" />
                    {item.label}
                  </span>
                  {item.badge !== undefined && (
                    <span
                      className={`text-[11px] px-2 py-0.5 rounded-full font-semibold ${
                        active
                          ? "bg-[#E87722] text-white"
                          : "bg-slate-100 text-slate-600"
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="hidden lg:block p-4 border-t border-slate-100 space-y-2">
          <Link
            href="/"
            className="w-full py-2.5 px-3 rounded-xl bg-slate-900 text-white text-xs font-semibold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors"
          >
            Siteyi Görüntüle <ExternalLink className="w-3.5 h-3.5" />
          </Link>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem("berlin_admin_ok");
              setAuthed(false);
            }}
            className="w-full py-2 px-3 rounded-xl text-xs font-medium text-slate-500 hover:text-red-600 hover:bg-red-50 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-5 sm:p-8 lg:p-10 max-w-6xl">
        {/* Top Bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-display font-bold text-2xl sm:text-3xl text-slate-900">
              {sidebarItems.find((i) => i.id === tab)?.label}
            </h1>
            <p className="text-sm text-slate-500 mt-0.5">
              Son güncelleme: {new Date(cms.updatedAt).toLocaleString("tr-TR")}
            </p>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={loadData}
              className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1.5 hover:bg-slate-50 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" /> Yenile
            </button>
            <Link
              href="/"
              className="lg:hidden px-3.5 py-2 rounded-xl bg-slate-900 text-white text-xs font-semibold inline-flex items-center gap-1.5"
            >
              Site <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Toast Notification */}
        {toast && (
          <div className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-slate-900 text-white shadow-xl text-sm font-medium flex items-center gap-2.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            {toast}
          </div>
        )}

        {/* TAB 1: OVERVIEW */}
        {tab === "overview" && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Toplam Ürün</p>
                <p className="font-display font-bold text-3xl text-slate-900 mt-1">
                  {cms.products.length}
                </p>
                <p className="text-xs text-emerald-600 mt-2">
                  {cms.products.filter((p) => p.featuredOnShelf).length} ürün ana sayfa vitrininde
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Şube Sayısı</p>
                <p className="font-display font-bold text-3xl text-slate-900 mt-1">
                  {activeBranchCount} Açık
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  +{cms.branches.length - activeBranchCount} yakında açılacak şube
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Yeni Başvuru</p>
                <p className="font-display font-bold text-3xl text-[#E87722] mt-1">
                  {newSubCount}
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  Toplam {submissions.length} form kaydı
                </p>
              </div>

              <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
                <p className="text-xs font-medium text-slate-500">Veritabanı</p>
                <p className="font-display font-bold text-2xl text-slate-900 mt-1">
                  {backend === "firebase" ? "Firebase Aktif" : "Yerel CMS"}
                </p>
                <p className="text-xs text-slate-500 mt-2">Proje: berlin-e53ff</p>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <h2 className="font-display font-bold text-lg mb-4">Hızlı İşlemler</h2>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setTab("products");
                    openProductEditor();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-[#E87722] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#D46312] cursor-pointer"
                >
                  <Plus className="w-4 h-4" /> Yeni Ürün Ekle
                </button>
                <button
                  type="button"
                  onClick={() => setTab("content")}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold hover:bg-slate-200 cursor-pointer"
                >
                  Hakkımızda & Hero Düzenle
                </button>
                <button
                  type="button"
                  onClick={() => setTab("submissions")}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-800 text-sm font-semibold hover:bg-slate-200 cursor-pointer"
                >
                  Franchise & Kariyer Başvuruları ({submissions.length})
                </button>
              </div>
            </div>

            {/* Recent Submissions */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-display font-bold text-lg">Son Gelen Başvurular</h2>
                <button
                  type="button"
                  onClick={() => setTab("submissions")}
                  className="text-xs font-semibold text-[#E87722] hover:underline cursor-pointer"
                >
                  Tümünü Gör →
                </button>
              </div>
              {submissions.length === 0 ? (
                <p className="text-sm text-slate-500 py-4">
                  Henüz form başvurusu bulunmuyor. Franchise, Kariyer veya İletişim sayfasından gelen
                  tüm talepler burada listelenir.
                </p>
              ) : (
                <div className="divide-y divide-slate-100">
                  {submissions.slice(0, 5).map((s) => (
                    <div key={s.id} className="py-3 flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">
                          {s.name}{" "}
                          <span className="ml-2 text-[11px] px-2 py-0.5 rounded-full bg-orange-50 text-[#E87722] uppercase font-bold">
                            {s.type}
                          </span>
                        </p>
                        <p className="text-xs text-slate-500 mt-0.5">
                          {s.phone} · {s.email} {s.extra ? `· ${s.extra}` : ""}
                        </p>
                      </div>
                      <span
                        className={`text-xs px-2.5 py-1 rounded-full font-semibold ${
                          s.status === "yeni"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-emerald-100 text-emerald-700"
                        }`}
                      >
                        {s.status === "yeni" ? "Yeni" : "İncelendi"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCTS */}
        {tab === "products" && (
          <div className="space-y-5">
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-3 flex-1">
                <div className="relative min-w-[220px] flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={prodQuery}
                    onChange={(e) => setProdQuery(e.target.value)}
                    placeholder="Ürün ara..."
                    className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm focus:outline-none focus:bg-white"
                  />
                </div>
                <select
                  value={prodCategory}
                  onChange={(e) => setProdCategory(e.target.value)}
                  className="px-3.5 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm"
                >
                  <option value="Tümü">Tüm Kategoriler</option>
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>

              <button
                type="button"
                onClick={() => openProductEditor()}
                className="px-4 py-2.5 rounded-xl bg-[#E87722] hover:bg-[#D46312] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Yeni Ürün Ekle
              </button>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 shadow-sm overflow-hidden">
              <div className="divide-y divide-slate-100">
                {filteredProducts.map((p) => (
                  <div
                    key={p.id}
                    className="p-4 flex flex-wrap items-center justify-between gap-4 hover:bg-slate-50/60 transition-colors"
                  >
                    <div className="flex items-center gap-4 min-w-[240px]">
                      <img
                        src={p.photo}
                        alt={p.name}
                        className="w-16 h-12 rounded-xl object-cover border border-slate-200 shrink-0"
                      />
                      <img
                        src={p.image}
                        alt=""
                        className="w-10 h-10 object-contain hidden sm:block shrink-0"
                      />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-semibold text-slate-900">{p.name}</h3>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 font-medium">
                            {p.category}
                          </span>
                        </div>
                        <Link
                          href={`/urunler/${p.slug}`}
                          target="_blank"
                          className="text-xs text-[#E87722] hover:underline inline-flex items-center gap-1 mt-0.5"
                        >
                          /urunler/{p.slug} <ExternalLink className="w-3 h-3" />
                        </Link>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {p.showPrice && p.price > 0 && (
                        <span className="text-sm font-bold text-slate-700 mr-2">
                          {p.price} ₺
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => handleToggleShelf(p.id)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold inline-flex items-center gap-1 cursor-pointer border ${
                          p.featuredOnShelf
                            ? "bg-amber-50 border-amber-300 text-amber-700"
                            : "bg-white border-slate-200 text-slate-500 hover:bg-slate-50"
                        }`}
                      >
                        <Star className="w-3.5 h-3.5" />
                        {p.featuredOnShelf ? "Vitrinde" : "Vitrine Al"}
                      </button>

                      <button
                        type="button"
                        onClick={() => openProductEditor(p)}
                        className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" /> Düzenle
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteProduct(p.id, p.name)}
                        aria-label="Sil"
                        className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CONTENT (HERO + HAKKIMIZDA + İLETİŞİM) */}
        {tab === "content" && (
          <div className="space-y-6">
            {/* Hero Section Copy */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-lg">Ana Sayfa Giriş (Hero)</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Başlık 1. Satır
                  </label>
                  <input
                    type="text"
                    value={cms.hero.line1}
                    onChange={(e) =>
                      setCms({ ...cms, hero: { ...cms.hero, line1: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Başlık 2. Satır
                  </label>
                  <input
                    type="text"
                    value={cms.hero.line2}
                    onChange={(e) =>
                      setCms({ ...cms, hero: { ...cms.hero, line2: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Alt Açıklama Metni
                </label>
                <textarea
                  rows={2}
                  value={cms.hero.subcopy}
                  onChange={(e) =>
                    setCms({ ...cms, hero: { ...cms.hero, subcopy: e.target.value } })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>

            {/* Hakkımızda Page Content */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg">Hakkımızda Sayfası</h2>
                <Link
                  href="/hakkimizda"
                  target="_blank"
                  className="text-xs font-semibold text-[#E87722] hover:underline inline-flex items-center gap-1"
                >
                  Sayfayı Aç <ExternalLink className="w-3 h-3" />
                </Link>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Ana Başlık
                  </label>
                  <input
                    type="text"
                    value={cms.about.headline}
                    onChange={(e) =>
                      setCms({ ...cms, about: { ...cms.about, headline: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Giriş Paragrafı
                  </label>
                  <textarea
                    rows={2}
                    value={cms.about.intro}
                    onChange={(e) =>
                      setCms({ ...cms, about: { ...cms.about, intro: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                {cms.about.blocks.map((b, idx) => (
                  <div
                    key={b.id}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-4 space-y-3"
                  >
                    <p className="text-xs font-bold text-[#E87722]">{b.eyebrow}</p>
                    <input
                      type="text"
                      value={b.title}
                      onChange={(e) => {
                        const blocks = [...cms.about.blocks];
                        blocks[idx] = { ...b, title: e.target.value };
                        setCms({ ...cms, about: { ...cms.about, blocks } });
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-sm font-semibold"
                    />
                    <textarea
                      rows={3}
                      value={b.body}
                      onChange={(e) => {
                        const blocks = [...cms.about.blocks];
                        blocks[idx] = { ...b, body: e.target.value };
                        setCms({ ...cms, about: { ...cms.about, blocks } });
                      }}
                      className="w-full px-3 py-2 rounded-lg bg-white border border-slate-200 text-xs"
                    />
                    <div>
                      <p className="text-[11px] font-semibold text-slate-500 mb-1.5">
                        Bölüm Fotoğrafı Seç:
                      </p>
                      <div className="grid grid-cols-4 gap-1.5">
                        {PHOTO_OPTIONS.slice(0, 4).map((opt) => (
                          <button
                            key={opt.value}
                            type="button"
                            onClick={() => {
                              const blocks = [...cms.about.blocks];
                              blocks[idx] = { ...b, photo: opt.value };
                              setCms({ ...cms, about: { ...cms.about, blocks } });
                            }}
                            className={`rounded-lg overflow-hidden border-2 cursor-pointer ${
                              b.photo === opt.value
                                ? "border-[#E87722]"
                                : "border-transparent opacity-70 hover:opacity-100"
                            }`}
                          >
                            <img src={opt.value} alt="" className="w-full h-10 object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
              <h2 className="font-display font-bold text-lg">İletişim & Genel Müdürlük</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Genel Müdürlük Telefon
                  </label>
                  <input
                    type="text"
                    value={cms.contact.hqPhone}
                    onChange={(e) =>
                      setCms({ ...cms, contact: { ...cms.contact, hqPhone: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    E-posta
                  </label>
                  <input
                    type="text"
                    value={cms.contact.email}
                    onChange={(e) =>
                      setCms({ ...cms, contact: { ...cms.contact, email: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Genel Müdürlük Adresi
                  </label>
                  <input
                    type="text"
                    value={cms.contact.hqAddress}
                    onChange={(e) =>
                      setCms({ ...cms, contact: { ...cms.contact, hqAddress: e.target.value } })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Üretim Tesisi Adresi
                  </label>
                  <input
                    type="text"
                    value={cms.contact.factoryAddress}
                    onChange={(e) =>
                      setCms({
                        ...cms,
                        contact: { ...cms.contact, factoryAddress: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                disabled={saving}
                onClick={() => persistCms(cms, "Tüm site içerikleri kaydedildi!")}
                className="px-6 py-3 rounded-xl bg-[#E87722] hover:bg-[#D46312] text-white font-semibold text-sm inline-flex items-center gap-2 shadow-sm cursor-pointer disabled:opacity-50"
              >
                <Save className="w-4 h-4" />
                {saving ? "Kaydediliyor..." : "Tüm İçeriği Kaydet"}
              </button>
            </div>
          </div>
        )}

        {/* TAB 4: BRANCHES */}
        {tab === "branches" && (
          <div className="space-y-5">
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setNewBranchOpen(!newBranchOpen)}
                className="px-4 py-2.5 rounded-xl bg-[#E87722] hover:bg-[#D46312] text-white text-sm font-semibold inline-flex items-center gap-2 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> Yeni Şube Ekle
              </button>
            </div>

            {newBranchOpen && (
              <form
                onSubmit={handleAddBranch}
                className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <input
                  required
                  type="text"
                  value={newBranch.name}
                  onChange={(e) => setNewBranch({ ...newBranch, name: e.target.value })}
                  placeholder="Şube Adı (Örn: Caddebostan)"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  type="text"
                  value={newBranch.district}
                  onChange={(e) => setNewBranch({ ...newBranch, district: e.target.value })}
                  placeholder="İlçe (Örn: Kadıköy)"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <input
                  required
                  type="text"
                  value={newBranch.address}
                  onChange={(e) => setNewBranch({ ...newBranch, address: e.target.value })}
                  placeholder="Açık Adres"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm sm:col-span-2"
                />
                <input
                  type="text"
                  value={newBranch.phone || ""}
                  onChange={(e) => setNewBranch({ ...newBranch, phone: e.target.value })}
                  placeholder="Telefon"
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
                <select
                  value={newBranch.status}
                  onChange={(e) =>
                    setNewBranch({
                      ...newBranch,
                      status: e.target.value as "active" | "soon",
                    })
                  }
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  <option value="active">Açık Şube</option>
                  <option value="soon">Yakında Açılacak</option>
                </select>
                <div className="sm:col-span-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setNewBranchOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 text-sm font-semibold cursor-pointer"
                  >
                    Vazgeç
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-[#E87722] text-white text-sm font-semibold cursor-pointer"
                  >
                    Şubeyi Ekle
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {cms.branches.map((b) => (
                <div
                  key={b.id}
                  className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display font-bold text-lg text-slate-900">{b.name}</h3>
                      <span
                        className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                          b.status === "active"
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-amber-100 text-amber-800"
                        }`}
                      >
                        {b.status === "active" ? "Açık" : "Yakında"}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#E87722] mt-0.5">{b.district}</p>
                    <p className="text-xs text-slate-600 mt-2 flex items-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" />
                      {b.address}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={() => handleToggleBranchStatus(b.id)}
                      className="flex-1 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold cursor-pointer"
                    >
                      {b.status === "active" ? "Yakında Yap" : "Açık Yap"}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteBranch(b.id)}
                      className="p-2 rounded-xl text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: SUBMISSIONS */}
        {tab === "submissions" && (
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: `Tümü (${submissions.length})` },
                  {
                    id: "franchise",
                    label: `Franchise (${submissions.filter((s) => s.type === "franchise").length})`,
                  },
                  {
                    id: "kariyer",
                    label: `Kariyer (${submissions.filter((s) => s.type === "kariyer").length})`,
                  },
                  {
                    id: "iletisim",
                    label: `İletişim (${submissions.filter((s) => s.type === "iletisim").length})`,
                  },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setSubFilter(f.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer border ${
                    subFilter === f.id
                      ? "bg-[#E87722] text-white border-[#E87722]"
                      : "bg-white text-slate-700 border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {filteredSubmissions.length === 0 ? (
              <div className="rounded-2xl bg-white border border-slate-200 p-12 text-center shadow-sm">
                <Inbox className="w-10 h-10 text-slate-300 mx-auto mb-3" />
                <p className="font-display font-bold text-lg text-slate-900">
                  Bu kategoride başvuru yok
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Franchise, Kariyer veya İletişim formları doldurulduğunda otomatik olarak buraya
                  düşer.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredSubmissions.map((s) => (
                  <div
                    key={s.id}
                    className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold uppercase px-2.5 py-0.5 rounded-full bg-orange-50 text-[#E87722]">
                          {s.type}
                        </span>
                        <span
                          className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                            s.status === "yeni"
                              ? "bg-amber-100 text-amber-800"
                              : "bg-emerald-100 text-emerald-700"
                          }`}
                        >
                          {s.status === "yeni" ? "Yeni Başvuru" : "İncelendi"}
                        </span>
                        <span className="text-xs text-slate-400">
                          {new Date(s.createdAt).toLocaleString("tr-TR")}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {s.status === "yeni" && (
                          <button
                            type="button"
                            onClick={() => handleMarkReviewed(s.id)}
                            className="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold cursor-pointer"
                          >
                            İncelendi İşaretle ✓
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDeleteSubmission(s.id)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="font-display font-bold text-lg text-slate-900">{s.name}</h3>
                      <div className="flex flex-wrap gap-4 text-xs text-slate-600 mt-1">
                        {s.phone && (
                          <a
                            href={`tel:${s.phone.replace(/\s+/g, "")}`}
                            className="inline-flex items-center gap-1 hover:text-[#E87722]"
                          >
                            <Phone className="w-3.5 h-3.5" /> {s.phone}
                          </a>
                        )}
                        <a
                          href={`mailto:${s.email}`}
                          className="inline-flex items-center gap-1 hover:text-[#E87722]"
                        >
                          <Mail className="w-3.5 h-3.5" /> {s.email}
                        </a>
                      </div>
                    </div>

                    {s.extra && (
                      <p className="text-xs font-semibold text-slate-700 bg-slate-50 px-3 py-2 rounded-lg">
                        Detay: {s.extra}
                      </p>
                    )}

                    {s.message && (
                      <p className="text-sm text-slate-700 bg-slate-50 p-3.5 rounded-xl leading-relaxed">
                        {s.message}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: FIREBASE & SYSTEM */}
        {tab === "firebase" && (
          <div className="space-y-6 max-w-3xl">
            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-lg">Firebase Firestore Durumu</h2>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full ${
                    backend === "firebase"
                      ? "bg-emerald-100 text-emerald-700"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {backend === "firebase" ? "Firebase Bağlı" : "Yerel Yedek Modu"}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">
                Firebase projeniz (<code className="font-semibold">berlin-e53ff</code>) projeye
                eklendi. Eğer Firebase Console’da Firestore veritabanını &ldquo;Production Mode&rdquo;
                olarak açtıysanız okuma/yazma izni için Firestore → Rules kısmına şu kuralları
                yayınlamanız gerekir:
              </p>
              <pre className="rounded-xl bg-slate-900 text-slate-100 p-4 text-xs font-mono overflow-x-auto leading-relaxed">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /site_content/{doc} {
      allow read, write: if true;
    }
    match /submissions/{doc} {
      allow read, write: if true;
    }
  }
}`}
              </pre>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div>
                <h3 className="font-display font-bold text-base">Varsayılan İçeriğe Sıfırla</h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Tüm ürünleri, Hakkımızda metinlerini ve şubeleri orijinal Berlin Bakery verilerine
                  sıfırlar.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  persistCms(DEFAULT_CMS_CONTENT, "Varsayılan Berlin Bakery verileri yüklendi!")
                }
                className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-red-50 hover:text-red-600 text-xs font-semibold cursor-pointer"
              >
                Varsayılana Sıfırla
              </button>
            </div>
          </div>
        )}
      </main>

      {/* VISUAL PRODUCT EDITOR MODAL */}
      {editingProduct && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setEditingProduct(null)}
        >
          <form
            onSubmit={handleSaveProductModal}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-3xl bg-white border border-slate-200 shadow-2xl p-6 sm:p-8 space-y-5 my-auto"
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <h2 className="font-display font-bold text-xl">
                {isNewProduct ? "Yeni Ürün Ekle" : `Düzenle: ${editingProduct.name}`}
              </h2>
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="p-2 rounded-full hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Ürün Adı *
                </label>
                <input
                  required
                  type="text"
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct({
                      ...editingProduct,
                      name: e.target.value,
                      slug: isNewProduct ? slugify(e.target.value) : editingProduct.slug,
                    })
                  }
                  placeholder="Örn: Frambuazlı Berliner"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Kategori
                </label>
                <select
                  value={editingProduct.category}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, category: e.target.value })
                  }
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white"
                >
                  {CATEGORY_OPTIONS.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Sayfa URL (Slug)
                </label>
                <input
                  type="text"
                  value={editingProduct.slug}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, slug: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Rozet Etiketi
                </label>
                <input
                  type="text"
                  value={editingProduct.tag}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, tag: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Fiyat (₺ - Opsiyonel)
                </label>
                <input
                  type="number"
                  value={editingProduct.price}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, price: Number(e.target.value) })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">
                Açıklama
              </label>
              <textarea
                rows={3}
                value={editingProduct.description}
                onChange={(e) =>
                  setEditingProduct({ ...editingProduct, description: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Kahve / Eşlik Önerisi
                </label>
                <input
                  type="text"
                  value={editingProduct.pairing}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, pairing: e.target.value })
                  }
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Alerjenler (virgülle)
                </label>
                <input
                  type="text"
                  value={allergenText}
                  onChange={(e) => setAllergenText(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-slate-200 text-sm"
                />
              </div>
            </div>

            {/* Visual Cutout Picker */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">
                Vitrin Kesim Görseli Seç
              </label>
              <div className="grid grid-cols-6 gap-2">
                {CUTOUT_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setEditingProduct({ ...editingProduct, image: opt.value })}
                    className={`p-2 rounded-xl border-2 flex flex-col items-center gap-1 cursor-pointer ${
                      editingProduct.image === opt.value
                        ? "border-[#E87722] bg-orange-50"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <img src={opt.value} alt={opt.label} className="w-10 h-10 object-contain" />
                    <span className="text-[10px] font-medium text-slate-600">{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Visual Drive Photo Picker */}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">
                Ürün Çekim Fotoğrafı Seç (Drive Galeri)
              </label>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {PHOTO_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setEditingProduct({ ...editingProduct, photo: opt.value })}
                    className={`rounded-xl overflow-hidden border-2 cursor-pointer ${
                      editingProduct.photo === opt.value
                        ? "border-[#E87722] ring-2 ring-[#E87722]/30"
                        : "border-slate-200 opacity-75 hover:opacity-100"
                    }`}
                  >
                    <img src={opt.value} alt={opt.label} className="w-full h-12 object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-6 pt-1">
              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={editingProduct.featuredOnShelf}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, featuredOnShelf: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#E87722]"
                />
                Ana sayfa Vitrin Rafında göster
              </label>

              <label className="flex items-center gap-2 text-sm font-medium cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editingProduct.showPrice)}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, showPrice: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#E87722]"
                />
                Fiyatı sitede göster
              </label>
            </div>

            <div className="flex justify-end gap-3 pt-4 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold cursor-pointer"
              >
                Vazgeç
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-6 py-2.5 rounded-xl bg-[#E87722] hover:bg-[#D46312] text-white text-sm font-semibold cursor-pointer"
              >
                {saving ? "Kaydediliyor..." : isNewProduct ? "Ürünü Ekle" : "Değişiklikleri Kaydet"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
