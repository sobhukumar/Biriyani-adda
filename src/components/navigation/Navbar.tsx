"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { RESTAURANT } from "@/data/restaurant";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./MobileMenu";

export const NAV_LINKS = [
  { label: "Home", href: "/#home", id: "home" },
  { label: "About Us", href: "/about", id: "about" },
  { label: "Our Story", href: "/#our-story", id: "our-story" },
  { label: "Menu", href: "/#menu", id: "menu" },
  { label: "Gallery", href: "/#gallery", id: "gallery" },
  { label: "Visit Us", href: "/#visit-us", id: "visit-us" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (pathname === "/about") {
      setActiveSection("about");
      return;
    }

    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(
      Boolean
    ) as HTMLElement[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -45% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-40 transition-colors duration-300",
          scrolled || pathname !== "/"
            ? "bg-charcoal/95 border-b border-rice/10 py-3"
            : "bg-gradient-to-b from-charcoal/85 via-charcoal/40 to-transparent py-4 md:py-5"
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-10">
          {/* Left: Logo */}
          <Link
            href="/"
            className="flex items-center gap-3 group"
            aria-label={`${RESTAURANT.name} Home`}
          >
            <div className="relative h-10 w-10 overflow-hidden rounded-full border border-saffron/60 bg-charcoal sm:h-11 sm:w-11">
              <Image
                src={RESTAURANT.logo}
                alt={`${RESTAURANT.name} logo`}
                fill
                sizes="44px"
                className="object-cover"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-base tracking-wide text-rice transition-colors group-hover:text-saffron sm:text-lg">
                Biryani Adda
              </span>
              <span className="text-[10px] uppercase tracking-[0.22em] text-saffron/85">
                The Art of Dum
              </span>
            </div>
          </Link>

          {/* Center: Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-6 lg:flex"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "group relative py-1 text-xs uppercase tracking-[0.2em] transition-colors duration-200",
                    isActive
                      ? "text-saffron"
                      : "text-rice/80 hover:text-rice"
                  )}
                >
                  {item.label}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 h-px bg-saffron transition-all duration-300",
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right: Menu CTA + Mobile Toggle */}
          <div className="flex items-center gap-3">
            <Link
              href="/#menu"
              className="hidden border border-saffron/70 px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-saffron transition-colors duration-200 hover:bg-saffron hover:text-charcoal sm:inline-flex"
            >
              View Menu
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="inline-flex h-10 w-10 items-center justify-center border border-rice/20 text-rice transition-colors hover:border-saffron hover:text-saffron lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  );
}
