import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  const t = useTranslations("home.ctaBanner");

  return (
    <SectionContainer background="navy" id="cta-banner" aria-labelledby="cta-banner-heading">
      <div className="flex flex-col items-center text-center">
        <h2
          id="cta-banner-heading"
          className="text-h2 font-heading font-semibold text-white mb-8 lg:mb-10"
        >
          {t("heading")}
        </h2>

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
    </SectionContainer>
  );
}
