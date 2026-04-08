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
      <div className="text-center mb-8 lg:mb-12">
        <h2 id="culture-heading" className="text-near-black text-h2 font-heading font-semibold">
          {t("heading")}
        </h2>
      </div>

      {/* Standout line */}
      <div className="mb-10 lg:mb-12 text-center">
        <blockquote className="text-h3 font-heading font-semibold text-opdark-blue italic">
          &ldquo;{t("standoutLine")}&rdquo;
        </blockquote>
      </div>

      {/* Culture pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {PILLAR_KEYS.map((key) => (
          <div key={key} className="p-4">
            <h3 className="text-h3 font-heading font-semibold text-near-black mb-1">
              {t(`${key}.title`)}
            </h3>
            <p className="text-body font-body text-warm-grey">
              {t(`${key}.description`)}
            </p>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
