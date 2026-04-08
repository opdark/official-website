import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  const t = useTranslations("home.ctaBanner");

  return (
    <SectionContainer background="navy" id="cta-banner" aria-labelledby="cta-banner-heading">
      {/* Pixel cross mark pattern overlay — brand DNA thread */}
      <div className="relative">
        <div
          className="absolute -inset-x-4 md:-inset-x-6 lg:-inset-x-16 -inset-y-8 md:-inset-y-12 lg:-inset-y-24 opacity-5 pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M7 0h2v7h7v2H9v7H7V9H0V7h7V0z' fill='%23ffffff'/%3E%3C/svg%3E")`,
            backgroundSize: "16px 16px",
          }}
        />

        <div className="relative z-10 flex flex-col items-center text-center">
          {/* Subtle line accent */}
          <div className="w-16 h-[2px] bg-opdark-blue mb-6 lg:mb-8" aria-hidden="true" />

          <h2
            id="cta-banner-heading"
            className="text-white font-heading font-semibold mb-4 leading-tight max-w-lg"
            style={{ fontSize: "clamp(1.5rem, 3vw, 2rem)" }}
          >
            {t("heading")}
          </h2>

          <p className="text-white/60 text-body font-body mb-8 lg:mb-10 max-w-md">
            {t("subtitle")}
          </p>

          <div className="flex w-full flex-col gap-3 md:w-auto md:flex-row md:gap-4">
            <Button href="/contact" variant="primary" className="whitespace-nowrap">
              {t("ctaContact")}
            </Button>
            <Button
              href="/build-with-us"
              variant="secondary"
              className="whitespace-nowrap border-white text-white hover:bg-white/10"
            >
              {t("ctaBuild")}
            </Button>
            {/* WhatsApp uses raw <a> — next-intl's Link may prefix external URLs with locale path */}
            <a
              href="https://chat.whatsapp.com/" /* TODO: replace with real WhatsApp community link */
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-lg font-body font-semibold min-h-[44px] min-w-[44px] px-5 py-2.5 text-body bg-whatsapp-green text-white hover:bg-whatsapp-green/90 active:scale-[0.98] whitespace-nowrap"
            >
              {t("ctaWhatsApp")}
            </a>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
