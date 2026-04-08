"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { useTranslations } from "next-intl";
import Image from "next/image";
import { Link, usePathname } from "@/i18n/navigation";
import { LanguageToggle } from "./language-toggle";
import { MobileMenu } from "./mobile-menu";
import { navLinks } from "./nav-links";

export function Navbar() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  }

  const handleCloseMenu = useCallback(() => {
    setMobileMenuOpen(false);
  }, []);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 0);
    }
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Skip to content */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-[60] focus:bg-opdark-blue focus:text-white focus:px-4 focus:py-2 focus:rounded-lg font-body"
      >
        {t("skipToContent")}
      </a>

      <header
        className={`sticky top-0 z-40 bg-frost-white/95 backdrop-blur-sm ${
          scrolled ? "shadow-sm" : ""
        }`}
      >
        <nav
          aria-label={t("mainNavigation")}
          className="mx-auto flex max-w-[1200px] items-center justify-between px-4 py-3 xl:px-6"
        >
          {/* Logo */}
          <Link
            href="/"
            className="shrink-0"
          >
            <Image
              src="/opdark-logo.svg"
              alt="Opdark"
              width={149}
              height={18}
              className="h-[18px] w-auto"
            />
          </Link>

          {/* Desktop nav links */}
          <div className="hidden xl:flex xl:items-center xl:gap-5">
            {navLinks.map(({ href, labelKey }) => {
              const active = isActive(href);
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`font-body text-small whitespace-nowrap py-1 ${
                    active
                      ? "font-semibold text-opdark-blue border-b-2 border-opdark-blue"
                      : "text-near-black hover:text-opdark-blue"
                  }`}
                >
                  {t(labelKey)}
                </Link>
              );
            })}

            {/* CTA button */}
            <Link
              href="/contact"
              className="bg-opdark-blue text-white rounded-lg px-5 py-2.5 font-body font-semibold text-small min-h-[44px] flex items-center whitespace-nowrap hover:bg-opdark-blue/90 active:scale-[0.98]"
            >
              {t("cta")}
            </Link>

            {/* Language toggle */}
            <LanguageToggle />
          </div>

          {/* Mobile: language toggle + hamburger */}
          <div className="flex items-center gap-2 xl:hidden">
            <LanguageToggle />
            <button
              ref={hamburgerRef}
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label={t("openMenu")}
              className="min-h-[44px] min-w-[44px] flex items-center justify-center text-near-black"
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile menu overlay */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={handleCloseMenu}
        triggerRef={hamburgerRef}
      />
    </>
  );
}
