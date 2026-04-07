"use client";

import { useEffect, useRef, useCallback } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { navLinks } from "./nav-links";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
}

export function MobileMenu({ isOpen, onClose, triggerRef }: MobileMenuProps) {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isActive = useCallback(
    (href: string) => {
      if (href === "/") return pathname === "/";
      return pathname === href || pathname.startsWith(href + "/");
    },
    [pathname]
  );

  // Focus trap and keyboard handling
  useEffect(() => {
    if (!isOpen) return;

    const triggerElement = triggerRef.current;

    // Focus the close button when menu opens
    closeButtonRef.current?.focus();

    // Prevent body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      // Focus trap
      if (e.key === "Tab" && menuRef.current) {
        const focusable = menuRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      triggerElement?.focus();
    };
  }, [isOpen, onClose, triggerRef]);

  return (
    <div
      ref={menuRef}
      role="dialog"
      aria-modal="true"
      aria-hidden={!isOpen}
      aria-label={t("mainNavigation")}
      className={`fixed inset-0 z-50 bg-opdark-navy flex flex-col transition-[opacity,transform] duration-150 ease-in-out ${
        isOpen
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
    >
      {/* Close button */}
      <div className="flex justify-end p-4">
        <button
          ref={closeButtonRef}
          onClick={onClose}
          tabIndex={isOpen ? 0 : -1}
          aria-label={t("closeMenu")}
          className="min-h-[44px] min-w-[44px] flex items-center justify-center text-white"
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
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* CTA button */}
      <div className="px-6 pb-4">
        <Link
          href="/contact"
          onClick={onClose}
          tabIndex={isOpen ? 0 : -1}
          className="block w-full text-center bg-opdark-blue text-white rounded-lg px-5 py-2.5 font-body font-semibold min-h-[44px] hover:bg-opdark-blue/90 active:scale-[0.98]"
        >
          {t("cta")}
        </Link>
      </div>

      {/* Nav links */}
      <nav className="flex flex-col px-6">
        {navLinks.map(({ href, labelKey }) => {
          const active = isActive(href);
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              tabIndex={isOpen ? 0 : -1}
              aria-current={active ? "page" : undefined}
              className={`py-4 text-lg font-body min-h-[44px] flex items-center ${
                active
                  ? "text-opdark-blue font-semibold"
                  : "text-white hover:text-opdark-blue-tint"
              }`}
            >
              {t(labelKey)}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
