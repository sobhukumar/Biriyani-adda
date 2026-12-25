"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Search,
  X,
} from "lucide-react";
import type {
  MenuCategory,
  MenuCollectionId,
  MenuCollectionInfo,
  MenuItem,
} from "@/data/menu";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { VegIndicator } from "@/components/ui/VegIndicator";
import { ScrollReveal } from "@/components/animation/ScrollReveal";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(Flip);

type DietFilter = "all" | "veg" | "non-veg";

function normalizeSearchText(input: string): string {
  return input
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\bbiriyani\b/g, "biryani")
    .replace(/\bchilly\b/g, "chilli")
    .replace(/\bbabycorn\b/g, "baby corn")
    .replace(/\blollypop\b/g, "lollipop")
    .replace(/\bhongkong\b/g, "hong kong")
    .replace(/\bmanchuria\b/g, "manchurian")
    .replace(/\bprawns\b/g, "prawn")
    .replace(/\s+/g, " ")
    .trim();
}

function scoreSearchMatch(
  rawQuery: string,
  normQuery: string,
  tokens: string[],
  name: string,
  categoryTitle: string
): number {
  const normName = normalizeSearchText(name);
  const normCat = normalizeSearchText(categoryTitle);
  const combined = `${normName} ${normCat}`;

  // Every word in the query must appear somewhere in the name or category
  if (!tokens.every((token) => combined.includes(token))) {
    return 0;
  }

  let score = 10;
  if (normName === normQuery) score += 100;
  else if (normName.startsWith(normQuery)) score += 60;
  else if (normName.includes(normQuery)) score += 40;
  else if (name.toLowerCase().includes(rawQuery.toLowerCase())) score += 35;

  if (tokens.every((token) => normName.includes(token))) score += 20;
  if (normCat.includes(normQuery)) score += 8;

  // Prefer slightly shorter/more direct matches when scores tie
  score += Math.max(0, 10 - Math.floor(normName.length / 10));
  return score;
}

interface MenuSectionProps {
  collections: MenuCollectionInfo[];
  categories: MenuCategory[];
}

export function MenuSection({ collections, categories }: MenuSectionProps) {
  const reducedMotion = useReducedMotion();
  const [activeCategoryId, setActiveCategoryId] = useState<string | null>(null);
  const [activeCollectionFilter, setActiveCollectionFilter] = useState<
    MenuCollectionId | "all"
  >("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [dietFilter, setDietFilter] = useState<DietFilter>("all");
  const containerRef = useRef<HTMLDivElement>(null);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const detailItemsRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const allItems = useMemo(
    () =>
      categories.flatMap((category) =>
        category.items.map((item) => ({
          ...item,
          categoryId: category.id,
          categoryTitle: category.title,
          collection: category.collection,
        }))
      ),
    [categories]
  );

  const activeIndex = useMemo(
    () => categories.findIndex((c) => c.id === activeCategoryId),
    [categories, activeCategoryId]
  );

  const activeCategory: MenuCategory | null =
    activeIndex >= 0 ? categories[activeIndex] : null;

  const prevCategory =
    activeIndex >= 0
      ? categories[(activeIndex - 1 + categories.length) % categories.length]
      : null;

  const nextCategory =
    activeIndex >= 0
      ? categories[(activeIndex + 1) % categories.length]
      : null;

  const openCategory = (categoryId: string) => {
    if (!reducedMotion && containerRef.current) {
      const targets = containerRef.current.querySelectorAll("[data-flip-id]");
      if (targets.length > 0) {
        flipStateRef.current = Flip.getState(targets);
      }
    }
    setDietFilter("all");
    setActiveCategoryId(categoryId);

    const menuEl = document.getElementById("menu");
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth" });
    }
  };

  const closeCategory = () => {
    if (!reducedMotion && containerRef.current) {
      const targets = containerRef.current.querySelectorAll("[data-flip-id]");
      if (targets.length > 0) {
        flipStateRef.current = Flip.getState(targets);
      }
    }
    setActiveCategoryId(null);
  };

  useEffect(() => {
    if (reducedMotion) {
      flipStateRef.current = null;
      return;
    }

    const ctx = gsap.context(() => {
      if (flipStateRef.current) {
        Flip.from(flipStateRef.current, {
          duration: 0.55,
          ease: "power3.inOut",
          absolute: false,
          prune: true,
        });
        flipStateRef.current = null;
      }

      if (activeCategory && detailItemsRef.current) {
        const rows = detailItemsRef.current.querySelectorAll("[data-menu-row]");
        if (rows.length > 0) {
          gsap.fromTo(
            rows,
            { opacity: 0, y: 14 },
            {
              opacity: 1,
              y: 0,
              duration: 0.4,
              stagger: 0.03,
              ease: "power2.out",
            }
          );
        }
      }
      // Refresh ScrollTrigger positions after DOM height changes
      requestAnimationFrame(() => {
        setTimeout(() => {
          import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
            ScrollTrigger.refresh();
          });
        }, 120);
      });
    }, containerRef);

    return () => ctx.revert();
  }, [activeCategoryId, activeCategory, activeCollectionFilter, searchQuery, reducedMotion]);

  // Close suggestion dropdown when clicking outside the search box
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(event.target as Node)
      ) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const allSearchMatches = useMemo(() => {
    const raw = searchQuery.trim();
    const normQuery = normalizeSearchText(raw);
    if (!normQuery) return [];
    const tokens = normQuery.split(" ").filter(Boolean);

    return allItems
      .map((item) => ({
        item,
        score: scoreSearchMatch(
          raw,
          normQuery,
          tokens,
          item.name,
          item.categoryTitle
        ),
      }))
      .filter((entry) => entry.score > 0)
      .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
      .map((entry) => entry.item);
  }, [searchQuery, allItems]);

  const searchResults = useMemo(() => {
    return allSearchMatches.filter((item) => {
      if (dietFilter === "veg") return item.foodType === "veg";
      if (dietFilter === "non-veg")
        return item.foodType === "non-veg" || item.foodType === "egg";
      return true;
    });
  }, [allSearchMatches, dietFilter]);

  const suggestions = useMemo(
    () => allSearchMatches.slice(0, 6),
    [allSearchMatches]
  );

  const filteredCategoryItems = useMemo(() => {
    if (!activeCategory) return [];
    return activeCategory.items.filter((item) => {
      if (dietFilter === "veg") return item.foodType === "veg";
      if (dietFilter === "non-veg")
        return item.foodType === "non-veg" || item.foodType === "egg";
      return true;
    });
  }, [activeCategory, dietFilter]);

  const visibleCollections = useMemo(
    () =>
      activeCollectionFilter === "all"
        ? collections
        : collections.filter((c) => c.id === activeCollectionFilter),
    [collections, activeCollectionFilter]
  );

  return (
    <section
      id="menu"
      className="relative border-t border-charcoal/10 bg-rice py-20 text-charcoal sm:py-28"
    >
      <div
        ref={containerRef}
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10"
      >
        {/* Top Section Header + Search */}
        <ScrollReveal variant="fade-up">
          <div className="flex flex-col justify-between gap-6 border-b border-charcoal/15 pb-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="03 · 19 Categories · 2 Collections"
              titleLine1="WHAT'S COOKING?"
              theme="light"
            />

            <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center lg:w-auto">
              <div ref={searchBoxRef} className="relative w-full sm:w-80">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-charcoal/50"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={(e) => {
                    const value = e.target.value;
                    setSearchQuery(value);
                    setIsSearchFocused(true);
                    if (value.trim().length > 0 && activeCategoryId) {
                      setActiveCategoryId(null);
                    }
                    if (value.trim().length === 0) {
                      setDietFilter("all");
                    }
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setIsSearchFocused(false);
                    } else if (e.key === "Enter") {
                      setIsSearchFocused(false);
                    }
                  }}
                  placeholder="Search dish or category..."
                  aria-label="Search across all 19 menu categories"
                  aria-autocomplete="list"
                  aria-expanded={isSearchFocused && searchQuery.trim().length > 0}
                  className="w-full border border-charcoal/25 bg-rice py-2.5 pr-9 pl-9 text-sm text-charcoal placeholder:text-charcoal/45 focus:border-brick focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery("");
                      setDietFilter("all");
                      setIsSearchFocused(false);
                    }}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 text-charcoal/50 hover:text-charcoal"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}

                {/* Instant Suggestions Dropdown (works from 1 character) */}
                {isSearchFocused && searchQuery.trim().length > 0 && (
                  <div
                    role="listbox"
                    aria-label="Menu search suggestions"
                    className="absolute top-full right-0 left-0 z-40 mt-1 max-h-80 overflow-y-auto border border-charcoal/20 bg-rice shadow-xl"
                  >
                    {suggestions.length === 0 ? (
                      <p className="px-4 py-3 text-xs text-charcoal/65">
                        No matching dishes found for &ldquo;{searchQuery.trim()}&rdquo;.
                      </p>
                    ) : (
                      <>
                        {suggestions.map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            role="option"
                            aria-selected={false}
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => {
                              setSearchQuery(item.name);
                              setDietFilter("all");
                              setIsSearchFocused(false);
                              setActiveCategoryId(null);
                            }}
                            className="flex w-full items-center justify-between gap-3 border-b border-charcoal/10 px-3.5 py-2.5 text-left transition-colors last:border-b-0 hover:bg-charcoal/5"
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <VegIndicator type={item.foodType} />
                              <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-charcoal">
                                  {item.name}
                                </p>
                                <p className="truncate text-[10px] uppercase tracking-[0.15em] text-brick">
                                  {item.categoryTitle}
                                </p>
                              </div>
                            </div>
                            <span className="shrink-0 font-serif text-sm text-charcoal">
                              {item.price !== null ? `₹${item.price}` : "TBC"}
                            </span>
                          </button>
                        ))}
                        {allSearchMatches.length > suggestions.length && (
                          <button
                            type="button"
                            onMouseDown={(e) => e.preventDefault()}
                            onClick={() => setIsSearchFocused(false)}
                            className="w-full bg-charcoal/5 px-3.5 py-2 text-center text-[11px] font-semibold uppercase tracking-[0.16em] text-brick hover:bg-charcoal/10"
                          >
                            View all {allSearchMatches.length} matching dishes
                          </button>
                        )}
                      </>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Collection Switcher Pills (when browsing showcase) */}
        {!activeCategory && searchQuery.trim().length === 0 && (
          <div className="mt-6 flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveCollectionFilter("all")}
              className={cn(
                "border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors",
                activeCollectionFilter === "all"
                  ? "border-charcoal bg-charcoal text-rice"
                  : "border-charcoal/25 text-charcoal/75 hover:border-charcoal"
              )}
            >
              All ({categories.length})
            </button>
            {collections.map((col) => {
              const active = activeCollectionFilter === col.id;
              return (
                <button
                  key={col.id}
                  type="button"
                  onClick={() => setActiveCollectionFilter(col.id)}
                  className={cn(
                    "border px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] transition-colors",
                    active
                      ? "border-brick bg-brick text-rice"
                      : "border-charcoal/25 text-charcoal/75 hover:border-charcoal"
                  )}
                >
                  {col.title}
                </button>
              );
            })}
          </div>
        )}

        {/* SEARCH RESULTS MODE */}
        {!activeCategory && searchQuery.trim().length > 0 && (
          <div className="mt-10">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brick">
                {searchResults.length}{" "}
                {searchResults.length === 1 ? "result" : "results"} for &ldquo;
                {searchQuery.trim()}&rdquo;
              </p>

              <DietFilterBar value={dietFilter} onChange={setDietFilter} />
            </div>

            {searchResults.length === 0 ? (
              <div className="border border-charcoal/15 py-14 text-center">
                <p className="font-serif text-2xl text-charcoal">
                  {allSearchMatches.length > 0 && dietFilter !== "all"
                    ? `Found ${allSearchMatches.length} matching dishes in other dietary options.`
                    : "No dishes matched your search."}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    if (allSearchMatches.length > 0 && dietFilter !== "all") {
                      setDietFilter("all");
                    } else {
                      setSearchQuery("");
                      setDietFilter("all");
                    }
                  }}
                  className="mt-4 border border-charcoal px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-rice"
                >
                  {allSearchMatches.length > 0 && dietFilter !== "all"
                    ? `Show All ${allSearchMatches.length} Matches`
                    : `Back to All ${categories.length} Categories`}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-x-10 gap-y-1 md:grid-cols-2">
                {searchResults.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-baseline justify-between gap-4 border-b border-charcoal/12 py-3.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <VegIndicator
                        type={item.foodType}
                        showEggTag
                        className="mt-1"
                      />
                      <div>
                        <p className="text-base font-medium text-charcoal">
                          {item.name}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery("");
                            openCategory(item.categoryId);
                          }}
                          className="mt-0.5 text-[11px] uppercase tracking-[0.16em] text-brick hover:underline"
                        >
                          {item.categoryTitle}
                        </button>
                      </div>
                    </div>

                    <PriceDisplay price={item.price} />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* CATEGORY DETAIL VIEW (GSAP Flip Target) */}
        {activeCategory && (
          <div className="mt-8 sm:mt-10">
            <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/15 pb-5">
              <button
                type="button"
                onClick={closeCategory}
                className="group inline-flex items-center gap-2 border border-charcoal px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal transition-colors hover:bg-charcoal hover:text-rice"
              >
                <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" />
                <span>All {categories.length} Categories</span>
              </button>

              <div className="flex items-center gap-2">
                {prevCategory && (
                  <button
                    type="button"
                    onClick={() => openCategory(prevCategory.id)}
                    aria-label={`Previous category: ${prevCategory.title}`}
                    className="inline-flex items-center gap-1.5 border border-charcoal/25 px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-charcoal"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">
                      {String(prevCategory.categoryNumber).padStart(2, "0")} ·{" "}
                      {prevCategory.title}
                    </span>
                    <span className="sm:hidden">Prev</span>
                  </button>
                )}

                {nextCategory && (
                  <button
                    type="button"
                    onClick={() => openCategory(nextCategory.id)}
                    aria-label={`Next category: ${nextCategory.title}`}
                    className="inline-flex items-center gap-1.5 border border-charcoal/25 px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-charcoal transition-colors hover:border-charcoal"
                  >
                    <span className="hidden sm:inline">
                      {String(nextCategory.categoryNumber).padStart(2, "0")} ·{" "}
                      {nextCategory.title}
                    </span>
                    <span className="sm:hidden">Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left: Expanded Category Image & Info */}
              <div className="lg:col-span-5">
                <div
                  data-flip-id={`cat-img-${activeCategory.id}`}
                  className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl bg-charcoal shadow-[8px_8px_0px_#E9A23B] lg:aspect-[4/4]"
                >
                  <Image
                    src={activeCategory.image}
                    alt={activeCategory.imageAlt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                    priority
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-charcoal/80 via-transparent to-charcoal/20"
                    aria-hidden="true"
                  />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-saffron">
                    <span>
                      Category{" "}
                      {String(activeCategory.categoryNumber).padStart(2, "0")}
                    </span>
                    <span>{activeCategory.items.length} Items</span>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-brick">
                    {activeCategory.collection === "biryani-rice"
                      ? "The Biryani & Rice Collection"
                      : "The Starters Collection"}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl text-charcoal sm:text-4xl">
                    {activeCategory.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/75">
                    {activeCategory.description}
                  </p>

                  {activeCategory.note && (
                    <p className="mt-4 border-l-2 border-brick pl-3 text-xs leading-relaxed text-charcoal/70">
                      {activeCategory.note}
                    </p>
                  )}
                </div>
              </div>

              {/* Right: Menu Items */}
              <div className="lg:col-span-7">
                <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-charcoal/15 pb-4">
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-charcoal/70">
                    Showing {filteredCategoryItems.length} of{" "}
                    {activeCategory.items.length} dishes
                  </span>
                  <DietFilterBar value={dietFilter} onChange={setDietFilter} />
                </div>

                {filteredCategoryItems.length === 0 ? (
                  <div className="py-12 text-center">
                    <p className="font-serif text-xl text-charcoal">
                      No dishes match this dietary filter in{" "}
                      {activeCategory.title}.
                    </p>
                    <button
                      type="button"
                      onClick={() => setDietFilter("all")}
                      className="mt-4 border border-charcoal px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal hover:bg-charcoal hover:text-rice"
                    >
                      Show All in Category
                    </button>
                  </div>
                ) : (
                  <div
                    ref={detailItemsRef}
                    className="divide-y divide-charcoal/12"
                  >
                    {filteredCategoryItems.map((item) => (
                      <div
                        key={item.id}
                        data-menu-row
                        className="flex items-baseline justify-between gap-4 py-4"
                      >
                        <div className="flex items-start gap-3">
                          <VegIndicator
                            type={item.foodType}
                            showEggTag
                            className="mt-1"
                          />
                          <div>
                            <p className="text-base font-medium text-charcoal sm:text-lg">
                              {item.name}
                            </p>
                            {!item.available && (
                              <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-brick">
                                Currently unavailable
                              </span>
                            )}
                            {item.description && (
                              <p className="mt-0.5 text-xs text-charcoal/65">
                                {item.description}
                              </p>
                            )}
                          </div>
                        </div>

                        <PriceDisplay price={item.price} />
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TWO-COLLECTION EDITORIAL SHOWCASE (Balanced Agency Grid) */}
        {!activeCategory && searchQuery.trim().length === 0 && (
          <div className="mt-12 space-y-16 sm:space-y-20">
            {visibleCollections.map((collection) => {
              const colCategories = categories.filter(
                (c) => c.collection === collection.id
              );

              return (
                <div key={collection.id}>
                  <ScrollReveal variant="fade-up">
                    <div className="mb-8 flex flex-col justify-between gap-4 border-b-2 border-charcoal pb-4 md:flex-row md:items-end">
                      <div>
                        <p className="eyebrow-label text-brick">
                          {collection.eyebrow}
                        </p>
                        <h3 className="mt-2 font-serif text-2xl text-charcoal sm:text-3xl">
                          {collection.title}
                        </h3>
                      </div>
                      <p className="max-w-md text-sm leading-relaxed text-charcoal/75">
                        {collection.description}
                      </p>
                    </div>
                  </ScrollReveal>

                  <ScrollReveal variant="stagger-children">
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                      {colCategories.map((cat, idx) => (
                        <button
                          key={cat.id}
                          type="button"
                          data-stagger
                          onClick={() => openCategory(cat.id)}
                          className={cn(
                            "group relative flex flex-col overflow-hidden rounded-3xl bg-charcoal text-left text-rice transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[8px_8px_0px_#E9A23B] focus-visible:outline-2 focus-visible:outline-saffron",
                            idx === 0 && "sm:col-span-2 lg:col-span-2"
                          )}
                        >
                          <div
                            data-flip-id={`cat-img-${cat.id}`}
                            className={cn(
                              "relative w-full overflow-hidden bg-charcoal",
                              idx === 0
                                ? "aspect-[16/9] lg:aspect-[21/9]"
                                : "aspect-[16/10]"
                            )}
                          >
                            <Image
                              src={cat.image}
                              alt={cat.imageAlt}
                              fill
                              loading="lazy"
                              sizes={
                                idx === 0
                                  ? "(min-width: 1024px) 66vw, 100vw"
                                  : "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                              }
                              className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                            />
                            <div
                              className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/35 to-transparent"
                              aria-hidden="true"
                            />
                            {/* Floating category pill */}
                            <div className="absolute top-4 left-4 rounded-full bg-saffron px-3 py-1 text-[10px] font-bold uppercase tracking-[0.2em] text-charcoal">
                              {String(cat.categoryNumber).padStart(2, "0")} ·{" "}
                              {cat.items.length}{" "}
                              {cat.items.length === 1 ? "Item" : "Items"}
                            </div>
                            {/* Big outlined corner number */}
                            <span
                              aria-hidden="true"
                              className="text-stroke-rice absolute right-4 bottom-2 font-serif text-5xl leading-none opacity-65 transition-opacity group-hover:opacity-100"
                            >
                              {String(cat.categoryNumber).padStart(2, "0")}
                            </span>
                          </div>

                          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                            <div>
                              <h4 className="font-serif text-xl text-rice transition-colors group-hover:text-saffron sm:text-2xl">
                                {cat.title}
                              </h4>
                              <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-rice/75 sm:text-sm">
                                {cat.description}
                              </p>
                            </div>

                            <div className="mt-5 flex items-center justify-between border-t border-rice/15 pt-3.5 text-[11px] font-bold uppercase tracking-[0.2em] text-saffron">
                              <span>Tap to Explore</span>
                              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-saffron text-charcoal transition-transform duration-300 group-hover:translate-x-1">
                                <ArrowRight className="h-3.5 w-3.5" />
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </ScrollReveal>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

function PriceDisplay({ price }: { price: MenuItem["price"] }) {
  if (price === null) {
    return (
      <span className="shrink-0 text-xs font-medium uppercase tracking-[0.14em] text-brick">
        Price to be confirmed
      </span>
    );
  }
  return (
    <span className="shrink-0 font-serif text-lg text-charcoal sm:text-xl">
      ₹{price}
    </span>
  );
}

function DietFilterBar({
  value,
  onChange,
}: {
  value: DietFilter;
  onChange: (v: DietFilter) => void;
}) {
  return (
    <div
      role="group"
      aria-label="Dietary filter"
      className="flex items-center gap-2"
    >
      {(
        [
          { id: "all", label: "All" },
          { id: "veg", label: "Veg", type: "veg" as const },
          { id: "non-veg", label: "Non-Veg / Egg", type: "non-veg" as const },
        ] as const
      ).map((tab) => {
        const active = value === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={cn(
              "inline-flex items-center gap-2 border px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors",
              active
                ? "border-charcoal bg-charcoal text-rice"
                : "border-charcoal/25 bg-transparent text-charcoal/75 hover:border-charcoal"
            )}
          >
            {"type" in tab && <VegIndicator type={tab.type} />}
            <span>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
