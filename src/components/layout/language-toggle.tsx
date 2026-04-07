"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

type LanguageToggleProps = {
  variant?: "light" | "dark";
};

export function LanguageToggle({ variant = "light" }: LanguageToggleProps) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("nav");

  function switchLocale(target: "en" | "fr") {
    if (target === locale) return;
    router.replace(pathname, { locale: target });
  }

  const activeClass =
    variant === "dark" ? "font-semibold text-white" : "font-semibold text-opdark-blue";
  const inactiveClass =
    variant === "dark"
      ? "text-white/70 hover:text-white"
      : "text-warm-grey hover:text-near-black";
  const separatorClass =
    variant === "dark" ? "text-white/40" : "text-warm-grey";

  return (
    <div
      role="group"
      aria-label={t("languageToggle")}
      className="flex items-center gap-1 font-body text-small"
    >
      <button
        onClick={() => switchLocale("en")}
        aria-current={locale === "en" ? "true" : undefined}
        className={`px-1.5 py-1 min-h-[44px] min-w-[44px] ${
          locale === "en" ? activeClass : inactiveClass
        }`}
      >
        EN
      </button>
      <span aria-hidden="true" className={separatorClass}>
        |
      </span>
      <button
        onClick={() => switchLocale("fr")}
        aria-current={locale === "fr" ? "true" : undefined}
        className={`px-1.5 py-1 min-h-[44px] min-w-[44px] ${
          locale === "fr" ? activeClass : inactiveClass
        }`}
      >
        FR
      </button>
    </div>
  );
}
