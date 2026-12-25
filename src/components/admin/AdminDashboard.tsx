"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Check,
  ExternalLink,
  LogOut,
  Plus,
  Save,
  Trash2,
} from "lucide-react";
import type { FoodType, MenuCategory, MenuItem } from "@/data/menu";
import type { OfferItem, SiteContent, SiteData } from "@/lib/store";
import { cn } from "@/lib/utils";

type AdminTab = "menu" | "images" | "offers" | "content";

export function AdminDashboard({
  initialAuthenticated,
}: {
  initialAuthenticated: boolean;
}) {
  const [authed, setAuthed] = useState(initialAuthenticated);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [loading, setLoading] = useState(false);

  const [siteData, setSiteData] = useState<SiteData | null>(null);
  const [storageMode, setStorageMode] = useState<"supabase" | "local" | null>(
    null
  );
  const [activeTab, setActiveTab] = useState<AdminTab>("menu");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState<{
    text: string;
    ok: boolean;
  } | null>(null);

  // Load data once authenticated
  useEffect(() => {
    if (!authed) return;
    fetch("/api/admin/data", { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("Unauthorized");
        return res.json() as Promise<
          SiteData & { _storage?: "supabase" | "local" }
        >;
      })
      .then((data) => {
        setStorageMode(data._storage ?? null);
        setSiteData(data);
        if (data.categories.length > 0) {
          setSelectedCategoryId(data.categories[0].id);
        }
      })
      .catch(() => setAuthed(false));
  }, [authed]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setAuthError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        setAuthError("Incorrect password. Please try again.");
        setLoading(false);
        return;
      }
      setAuthed(true);
      setPassword("");
    } catch {
      setAuthError("Network error while signing in.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/admin/login", { method: "DELETE" });
    setAuthed(false);
    setSiteData(null);
  };

  const handleSaveAll = async () => {
    if (!siteData) return;
    setSaving(true);
    setSaveMessage(null);
    try {
      const res = await fetch("/api/admin/data", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          categories: siteData.categories,
          offers: siteData.offers,
          content: siteData.content,
        }),
      });
      const json = (await res.json()) as {
        ok?: boolean;
        error?: string;
        storage?: "supabase" | "local";
      };
      if (!res.ok) {
        throw new Error(json.error || `Save failed (${res.status})`);
      }
      if (json.storage) setStorageMode(json.storage);
      setSaveMessage({
        text:
          json.storage === "supabase"
            ? "Saved permanently to Supabase & live on website."
            : "Saved locally (Supabase env vars not detected).",
        ok: true,
      });
      setTimeout(() => setSaveMessage(null), 4000);
    } catch (err) {
      setSaveMessage({
        text:
          err instanceof Error
            ? err.message
            : "Error saving changes. Please retry.",
        ok: false,
      });
    } finally {
      setSaving(false);
    }
  };

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-charcoal px-4 text-rice">
        <div className="w-full max-w-md border border-rice/15 bg-charcoal p-8">
          <p className="eyebrow-label text-saffron">Biryani Adda · Owner Portal</p>
          <h1 className="mt-2 font-serif text-3xl text-rice">Admin Sign In</h1>
          <p className="mt-2 text-sm text-rice/70">
            Manage menu items, category images, restaurant offers, and site
            content.
          </p>

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs uppercase tracking-[0.18em] text-rice/75"
              >
                Admin Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                className="mt-2 w-full border border-rice/25 bg-charcoal px-3.5 py-2.5 text-sm text-rice placeholder:text-rice/40 focus:border-saffron focus:outline-none"
              />
            </div>

            {authError && (
              <p className="text-xs text-brick font-medium">{authError}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-saffron py-3 text-xs font-semibold uppercase tracking-[0.2em] text-charcoal transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 flex items-center justify-between border-t border-rice/10 pt-4 text-xs text-rice/55">
            <Link href="/" className="hover:text-saffron">
              ← Back to Website
            </Link>
            <span>Default: biryaniadda2026</span>
          </div>
        </div>
      </div>
    );
  }

  if (!siteData) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-charcoal text-rice">
        <p className="eyebrow-label text-saffron">Loading Admin Console...</p>
      </div>
    );
  }

  const activeCategory =
    siteData.categories.find((c) => c.id === selectedCategoryId) ??
    siteData.categories[0];

  const updateCategory = (
    catId: string,
    updater: (cat: MenuCategory) => MenuCategory
  ) => {
    setSiteData((prev) =>
      prev
        ? {
            ...prev,
            categories: prev.categories.map((c) =>
              c.id === catId ? updater(c) : c
            ),
          }
        : prev
    );
  };

  const updateContent = (patch: Partial<SiteContent>) => {
    setSiteData((prev) =>
      prev ? { ...prev, content: { ...prev.content, ...patch } } : prev
    );
  };

  const addOffer = () => {
    const newOffer: OfferItem = {
      id: `offer-${Date.now()}`,
      badge: "SPECIAL OFFER",
      title: "New Restaurant Offer",
      description: "Describe the offer details here.",
      validUntil: "",
      active: true,
    };
    setSiteData((prev) =>
      prev ? { ...prev, offers: [newOffer, ...prev.offers] } : prev
    );
  };

  const updateOffer = (id: string, patch: Partial<OfferItem>) => {
    setSiteData((prev) =>
      prev
        ? {
            ...prev,
            offers: prev.offers.map((o) =>
              o.id === id ? { ...o, ...patch } : o
            ),
          }
        : prev
    );
  };

  const deleteOffer = (id: string) => {
    setSiteData((prev) =>
      prev
        ? { ...prev, offers: prev.offers.filter((o) => o.id !== id) }
        : prev
    );
  };

  return (
    <div className="min-h-screen bg-charcoal text-rice">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-rice/15 bg-charcoal/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-10">
          <div>
            <div className="flex items-center gap-2.5">
              <p className="text-[10px] uppercase tracking-[0.22em] text-saffron">
                Biryani Adda · Owner Console
              </p>
              {storageMode && (
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[9px] font-bold uppercase tracking-[0.16em]",
                    storageMode === "supabase"
                      ? "bg-curry text-rice"
                      : "bg-brick text-rice"
                  )}
                >
                  {storageMode === "supabase"
                    ? "Supabase Connected"
                    : "Local Storage Only"}
                </span>
              )}
            </div>
            <h1 className="font-serif text-xl text-rice sm:text-2xl">
              Website &amp; Menu Manager
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/"
              target="_blank"
              className="inline-flex items-center gap-1.5 border border-rice/25 px-3.5 py-2 text-xs uppercase tracking-[0.16em] text-rice hover:border-saffron hover:text-saffron"
            >
              <span>View Site</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={handleSaveAll}
              disabled={saving}
              className="inline-flex items-center gap-2 bg-saffron px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              <Save className="h-3.5 w-3.5" />
              <span>{saving ? "Saving..." : "Save Changes"}</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              aria-label="Sign out"
              className="inline-flex items-center gap-1.5 border border-rice/20 px-3 py-2 text-xs uppercase tracking-[0.16em] text-rice/75 hover:border-brick hover:text-brick"
            >
              <LogOut className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>

        {/* Save Status Toast */}
        {saveMessage && (
          <div
            className={cn(
              "border-t px-4 py-2 text-center text-xs font-medium text-rice",
              saveMessage.ok
                ? "border-curry/40 bg-curry/30"
                : "border-brick bg-brick/40"
            )}
          >
            <span className="inline-flex items-center gap-2">
              {saveMessage.ok && <Check className="h-3.5 w-3.5 text-saffron" />}
              {saveMessage.text}
            </span>
          </div>
        )}

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6 lg:px-10">
          {(
            [
              { id: "menu", label: "Menu Items (19 Categories)" },
              { id: "images", label: "Category Images" },
              { id: "offers", label: `Offers (${siteData.offers.length})` },
              { id: "content", label: "Site Content & Info" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "shrink-0 border px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] transition-colors",
                activeTab === tab.id
                  ? "border-saffron bg-saffron text-charcoal"
                  : "border-rice/20 text-rice/75 hover:border-rice/50"
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-10">
        {/* TAB 1: MENU ITEMS */}
        {activeTab === "menu" && activeCategory && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Category Sidebar */}
            <div className="lg:col-span-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-saffron">
                Select Category
              </p>
              <div className="max-h-[65vh] space-y-1 overflow-y-auto border border-rice/15 p-2">
                {siteData.categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategoryId(cat.id)}
                    className={cn(
                      "flex w-full items-center justify-between px-3 py-2.5 text-left text-sm transition-colors",
                      cat.id === activeCategory.id
                        ? "bg-saffron font-semibold text-charcoal"
                        : "text-rice/80 hover:bg-rice/5"
                    )}
                  >
                    <span>
                      {String(cat.categoryNumber).padStart(2, "0")}. {cat.title}
                    </span>
                    <span className="text-xs opacity-70">
                      {cat.items.length}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Items Editor */}
            <div className="lg:col-span-8">
              <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-rice/15 pb-4">
                <div>
                  <h2 className="font-serif text-2xl text-rice">
                    {activeCategory.title}
                  </h2>
                  <p className="text-xs text-rice/60">
                    Edit dish names, prices (leave blank for &ldquo;Price to be
                    confirmed&rdquo;), dietary type, or availability.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const newItem: MenuItem = {
                      id: `item-${Date.now()}`,
                      name: "New Dish",
                      price: 150,
                      foodType: "veg",
                      available: true,
                    };
                    updateCategory(activeCategory.id, (cat) => ({
                      ...cat,
                      items: [...cat.items, newItem],
                    }));
                  }}
                  className="inline-flex items-center gap-1.5 border border-saffron px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.16em] text-saffron hover:bg-saffron hover:text-charcoal"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Add Dish
                </button>
              </div>

              <div className="space-y-3">
                {activeCategory.items.map((item) => (
                  <div
                    key={item.id}
                    className="grid grid-cols-1 items-center gap-3 border border-rice/15 bg-charcoal p-3.5 sm:grid-cols-12"
                  >
                    <input
                      type="text"
                      value={item.name}
                      aria-label="Dish name"
                      onChange={(e) =>
                        updateCategory(activeCategory.id, (cat) => ({
                          ...cat,
                          items: cat.items.map((i) =>
                            i.id === item.id ? { ...i, name: e.target.value } : i
                          ),
                        }))
                      }
                      className="border border-rice/20 bg-charcoal px-3 py-2 text-sm text-rice focus:border-saffron focus:outline-none sm:col-span-5"
                    />

                    <input
                      type="number"
                      value={item.price ?? ""}
                      placeholder="Price ₹"
                      aria-label="Price in INR"
                      onChange={(e) => {
                        const val = e.target.value;
                        updateCategory(activeCategory.id, (cat) => ({
                          ...cat,
                          items: cat.items.map((i) =>
                            i.id === item.id
                              ? { ...i, price: val === "" ? null : Number(val) }
                              : i
                          ),
                        }));
                      }}
                      className="border border-rice/20 bg-charcoal px-3 py-2 text-sm text-rice focus:border-saffron focus:outline-none sm:col-span-2"
                    />

                    <select
                      value={item.foodType}
                      aria-label="Dietary type"
                      onChange={(e) =>
                        updateCategory(activeCategory.id, (cat) => ({
                          ...cat,
                          items: cat.items.map((i) =>
                            i.id === item.id
                              ? { ...i, foodType: e.target.value as FoodType }
                              : i
                          ),
                        }))
                      }
                      className="border border-rice/20 bg-charcoal px-2.5 py-2 text-xs text-rice focus:border-saffron focus:outline-none sm:col-span-2"
                    >
                      <option value="veg">Veg</option>
                      <option value="non-veg">Non-Veg</option>
                      <option value="egg">Egg</option>
                      <option value="neutral">Neutral</option>
                    </select>

                    <label className="flex items-center gap-2 text-xs text-rice/80 sm:col-span-2">
                      <input
                        type="checkbox"
                        checked={item.available}
                        onChange={(e) =>
                          updateCategory(activeCategory.id, (cat) => ({
                            ...cat,
                            items: cat.items.map((i) =>
                              i.id === item.id
                                ? { ...i, available: e.target.checked }
                                : i
                            ),
                          }))
                        }
                        className="accent-saffron"
                      />
                      <span>Available</span>
                    </label>

                    <button
                      type="button"
                      aria-label={`Delete ${item.name}`}
                      onClick={() =>
                        updateCategory(activeCategory.id, (cat) => ({
                          ...cat,
                          items: cat.items.filter((i) => i.id !== item.id),
                        }))
                      }
                      className="inline-flex justify-end text-rice/50 hover:text-brick sm:col-span-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: CATEGORY IMAGES */}
        {activeTab === "images" && (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {siteData.categories.map((cat) => (
              <div
                key={cat.id}
                className="flex flex-col border border-rice/15 bg-charcoal p-4"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border border-rice/15 bg-charcoal">
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 30vw, 100vw"
                    className="object-cover"
                    unoptimized
                  />
                </div>

                <p className="mt-3 text-[10px] uppercase tracking-[0.2em] text-saffron">
                  Category {String(cat.categoryNumber).padStart(2, "0")}
                </p>

                <input
                  type="text"
                  value={cat.title}
                  aria-label={`${cat.title} title`}
                  onChange={(e) =>
                    updateCategory(cat.id, (c) => ({
                      ...c,
                      title: e.target.value,
                    }))
                  }
                  className="mt-2 border border-rice/20 bg-charcoal px-3 py-1.5 font-serif text-lg text-rice focus:border-saffron focus:outline-none"
                />

                <input
                  type="text"
                  value={cat.description}
                  aria-label={`${cat.title} description`}
                  onChange={(e) =>
                    updateCategory(cat.id, (c) => ({
                      ...c,
                      description: e.target.value,
                    }))
                  }
                  className="mt-2 border border-rice/20 bg-charcoal px-3 py-1.5 text-xs text-rice/85 focus:border-saffron focus:outline-none"
                />

                <label className="mt-3 block text-[10px] uppercase tracking-[0.18em] text-rice/60">
                  Image URL
                </label>
                <input
                  type="url"
                  value={cat.image}
                  aria-label={`${cat.title} image URL`}
                  onChange={(e) =>
                    updateCategory(cat.id, (c) => ({
                      ...c,
                      image: e.target.value,
                    }))
                  }
                  className="mt-1 border border-rice/20 bg-charcoal px-3 py-1.5 text-xs text-saffron focus:border-saffron focus:outline-none"
                />
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: OFFERS */}
        {activeTab === "offers" && (
          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-rice/15 pb-4">
              <div>
                <h2 className="font-serif text-2xl text-rice">
                  Restaurant Offers &amp; Specials
                </h2>
                <p className="text-xs text-rice/65">
                  Active offers appear automatically in a dedicated banner on
                  the homepage.
                </p>
              </div>
              <button
                type="button"
                onClick={addOffer}
                className="inline-flex items-center gap-1.5 border border-saffron px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-saffron hover:bg-saffron hover:text-charcoal"
              >
                <Plus className="h-3.5 w-3.5" />
                Add Offer
              </button>
            </div>

            {siteData.offers.length === 0 ? (
              <div className="border border-rice/15 py-16 text-center">
                <p className="font-serif text-xl text-rice">
                  No offers created yet.
                </p>
                <p className="mt-1 text-xs text-rice/60">
                  Click &ldquo;Add Offer&rdquo; to publish a special deal on the
                  homepage.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {siteData.offers.map((offer) => (
                  <div
                    key={offer.id}
                    className="space-y-3 border border-rice/15 bg-charcoal p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <label className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-saffron">
                        <input
                          type="checkbox"
                          checked={offer.active}
                          onChange={(e) =>
                            updateOffer(offer.id, { active: e.target.checked })
                          }
                          className="accent-saffron"
                        />
                        <span>{offer.active ? "Active on Site" : "Hidden"}</span>
                      </label>

                      <button
                        type="button"
                        onClick={() => deleteOffer(offer.id)}
                        aria-label="Delete offer"
                        className="text-rice/50 hover:text-brick"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <input
                        type="text"
                        value={offer.badge}
                        placeholder="Badge (e.g. WEEKEND)"
                        onChange={(e) =>
                          updateOffer(offer.id, { badge: e.target.value })
                        }
                        className="border border-rice/20 bg-charcoal px-3 py-2 text-xs uppercase text-saffron focus:border-saffron focus:outline-none"
                      />
                      <input
                        type="text"
                        value={offer.validUntil ?? ""}
                        placeholder="Valid until (optional)"
                        onChange={(e) =>
                          updateOffer(offer.id, { validUntil: e.target.value })
                        }
                        className="border border-rice/20 bg-charcoal px-3 py-2 text-xs text-rice focus:border-saffron focus:outline-none"
                      />
                    </div>

                    <input
                      type="text"
                      value={offer.title}
                      placeholder="Offer title"
                      onChange={(e) =>
                        updateOffer(offer.id, { title: e.target.value })
                      }
                      className="w-full border border-rice/20 bg-charcoal px-3 py-2 font-serif text-lg text-rice focus:border-saffron focus:outline-none"
                    />

                    <textarea
                      rows={2}
                      value={offer.description}
                      placeholder="Offer description"
                      onChange={(e) =>
                        updateOffer(offer.id, { description: e.target.value })
                      }
                      className="w-full border border-rice/20 bg-charcoal px-3 py-2 text-sm text-rice/85 focus:border-saffron focus:outline-none"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SITE CONTENT */}
        {activeTab === "content" && (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <div className="space-y-4 border border-rice/15 p-6">
              <h2 className="font-serif text-2xl text-saffron">
                Hero &amp; About Copy
              </h2>

              <Field
                label="Hero Eyebrow"
                value={siteData.content.heroEyebrow}
                onChange={(v) => updateContent({ heroEyebrow: v })}
              />
              <Field
                label="Hero Headline Line 1"
                value={siteData.content.heroLine1}
                onChange={(v) => updateContent({ heroLine1: v })}
              />
              <Field
                label="Hero Headline Line 2"
                value={siteData.content.heroLine2}
                onChange={(v) => updateContent({ heroLine2: v })}
              />
              <Field
                label="Hero Subtitle"
                value={siteData.content.heroSubtitle}
                onChange={(v) => updateContent({ heroSubtitle: v })}
              />
              <Field
                label="About Page Headline"
                value={siteData.content.aboutHeadline}
                onChange={(v) => updateContent({ aboutHeadline: v })}
              />
              <Field
                label="About Page Subtitle"
                value={siteData.content.aboutSubtitle}
                onChange={(v) => updateContent({ aboutSubtitle: v })}
              />
              <div>
                <label className="block text-[11px] uppercase tracking-[0.18em] text-rice/70">
                  About Page Story
                </label>
                <textarea
                  rows={4}
                  value={siteData.content.aboutStory}
                  onChange={(e) =>
                    updateContent({ aboutStory: e.target.value })
                  }
                  className="mt-1.5 w-full border border-rice/20 bg-charcoal px-3 py-2 text-sm text-rice focus:border-saffron focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-4 border border-rice/15 p-6">
              <h2 className="font-serif text-2xl text-saffron">
                Business &amp; Contact Details
              </h2>

              <Field
                label="Opening Time (leave blank if unconfirmed)"
                value={siteData.content.openingTime ?? ""}
                placeholder="e.g. 11:00 AM"
                onChange={(v) =>
                  updateContent({ openingTime: v.trim() === "" ? null : v })
                }
              />
              <Field
                label="FSSAI License Number"
                value={siteData.content.fssai ?? ""}
                placeholder="Enter 14-digit FSSAI number"
                onChange={(v) =>
                  updateContent({ fssai: v.trim() === "" ? null : v })
                }
              />
              <Field
                label="Phone (10 digits)"
                value={siteData.content.phone}
                onChange={(v) => updateContent({ phone: v })}
              />
              <Field
                label="Phone Display"
                value={siteData.content.phoneDisplay}
                onChange={(v) => updateContent({ phoneDisplay: v })}
              />
              <Field
                label="WhatsApp (with country code, e.g. 917008681185)"
                value={siteData.content.whatsapp}
                onChange={(v) => updateContent({ whatsapp: v })}
              />
              <Field
                label="Instagram URL"
                value={siteData.content.instagram}
                onChange={(v) => updateContent({ instagram: v })}
              />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

function Field({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  return (
    <div>
      <label className="block text-[11px] uppercase tracking-[0.18em] text-rice/70">
        {label}
      </label>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1.5 w-full border border-rice/20 bg-charcoal px-3 py-2 text-sm text-rice focus:border-saffron focus:outline-none"
      />
    </div>
  );
}
