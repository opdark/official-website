import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";

export function TeamPreview() {
  const t = useTranslations("home.team");

  return (
    <SectionContainer background="tinted" id="team" aria-labelledby="team-heading">
      <p className="text-small font-semibold uppercase tracking-widest text-opdark-blue mb-3 text-center">
        {t("label")}
      </p>
      <div className="text-center mb-8 lg:mb-12">
        <h2 id="team-heading" className="text-near-black text-h2 font-heading font-semibold">
          {t("heading")}
        </h2>
      </div>

      <div className="flex flex-col items-center text-center">
        {/* Founder photo placeholder */}
        <div className="bg-opdark-navy/10 rounded-full w-32 h-32 mx-auto mb-6" aria-hidden="true" />

        <h3 className="text-h3 font-heading font-semibold text-near-black">
          {t("founder.name")}
        </h3>
        <p className="text-body font-body text-opdark-blue font-semibold mt-1">
          {t("founder.role")}
        </p>
        <p className="text-body font-body text-warm-grey mt-3 max-w-md">
          {t("founder.bio")}
        </p>
      </div>
    </SectionContainer>
  );
}
