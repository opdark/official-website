"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

export function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations("nav");

  function switchLocale(target: "en" | "fr") {
    if (target === locale) return;
    router.replace(pathname, { locale: target });
  }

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
          locale === "en"
            ? "font-semibold text-opdark-blue"
            : "text-warm-grey hover:text-near-black"
        }`}
      >
        EN
      </button>
      <span aria-hidden="true" className="text-warm-grey">
        |
      </span>
      <button
        onClick={() => switchLocale("fr")}
        aria-current={locale === "fr" ? "true" : undefined}
        className={`px-1.5 py-1 min-h-[44px] min-w-[44px] ${
          locale === "fr"
            ? "font-semibold text-opdark-blue"
            : "text-warm-grey hover:text-near-black"
        }`}
      >
        FR
      </button>
    </div>
  );
}
