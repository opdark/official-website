import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";

const PILLAR_KEYS = [
  "peopleFirst",
  "absoluteIntegrity",
  "excellence",
  "buildForImpact",
  "ownershipBeyond",
] as const;

export function CultureSnapshot() {
  const t = useTranslations("home.culture");

  return (
    <SectionContainer background="default" id="culture" aria-labelledby="culture-heading">
      <p className="text-small font-semibold uppercase tracking-widest text-opdark-blue mb-3 text-center">
        {t("label")}
      </p>
      <div className="text-center mb-8 lg:mb-10">
        <h2 id="culture-heading" className="text-near-black text-h2 font-heading font-semibold">
          {t("heading")}
        </h2>
      </div>

      {/* Standout quote — the signature line */}
      <div className="mb-12 lg:mb-16 text-center max-w-2xl mx-auto">
        <div className="relative py-8 px-6">
          {/* Large decorative quote marks */}
          <span
            className="absolute top-0 left-2 text-opdark-blue/10 font-heading leading-none select-none pointer-events-none"
            aria-hidden="true"
            style={{ fontSize: "6rem" }}
          >
            &ldquo;
          </span>
          <blockquote className="relative z-10 text-h2 font-heading font-semibold text-opdark-blue leading-snug">
            {t("standoutLine")}
          </blockquote>
          <span
            className="absolute bottom-0 right-2 text-opdark-blue/10 font-heading leading-none select-none pointer-events-none"
            aria-hidden="true"
            style={{ fontSize: "6rem" }}
          >
            &rdquo;
          </span>
        </div>
      </div>

      {/* Culture pillars — asymmetric layout: 3 top, 2 bottom centered */}
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6 mb-5 lg:mb-6">
          {PILLAR_KEYS.slice(0, 3).map((key) => (
            <div
              key={key}
              className="rounded-lg bg-white/70 p-5 border-l-[3px] border-l-opdark-blue shadow-sm"
            >
              <h3 className="text-h4 font-heading font-semibold text-near-black mb-1">
                {t(`${key}.title`)}
              </h3>
              <p className="text-small font-body text-warm-grey leading-relaxed">
                {t(`${key}.description`)}
              </p>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6 md:max-w-[66.666%] md:mx-auto">
          {PILLAR_KEYS.slice(3).map((key) => (
            <div
              key={key}
              className="rounded-lg bg-white/70 p-5 border-l-[3px] border-l-opdark-blue shadow-sm"
            >
              <h3 className="text-h4 font-heading font-semibold text-near-black mb-1">
                {t(`${key}.title`)}
              </h3>
              <p className="text-small font-body text-warm-grey leading-relaxed">
                {t(`${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
