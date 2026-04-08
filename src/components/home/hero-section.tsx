import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";

export function HeroSection() {
  const t = useTranslations("home.hero");

  return (
    <section className="relative bg-opdark-navy overflow-hidden" aria-labelledby="hero-heading">
      {/* Pixel cross mark pattern overlay (5% opacity per spec) */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M7 0h2v7h7v2H9v7H7V9H0V7h7V0z' fill='%23ffffff'/%3E%3C/svg%3E")`,
          backgroundSize: "16px 16px",
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-4 py-16 md:px-6 md:py-20 lg:px-16 lg:py-24">
        <div className="flex flex-col items-center text-center">
          <h1
            id="hero-heading"
            className="font-heading font-bold text-white leading-tight max-w-[800px]"
            style={{ fontSize: "clamp(2.25rem, 5vw, 3rem)" }}
          >
            {t("tagline")}
          </h1>

          <p className="mt-4 font-body text-white/80 text-lg leading-relaxed max-w-[700px] md:mt-6 md:text-xl">
            {t("subheading")}
          </p>

          <div className="mt-8 flex w-full flex-col gap-3 md:mt-10 md:w-auto md:flex-row md:flex-wrap md:justify-center md:gap-4">
            <Button
              href="/services"
              variant="secondary"
              className="whitespace-nowrap border-white text-white hover:bg-white/10"
            >
              {t("ctaServices")}
            </Button>
            <Button
              href="/hire-our-engineers"
              variant="secondary"
              className="whitespace-nowrap border-white text-white hover:bg-white/10"
            >
              {t("ctaHire")}
            </Button>
            <Button href="/build-with-us" variant="primary" className="whitespace-nowrap">
              {t("ctaBuild")}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
