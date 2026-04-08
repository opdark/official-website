import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";

export function TeamPreview() {
  const t = useTranslations("home.team");

  return (
    <SectionContainer background="tinted" id="team" aria-labelledby="team-heading">
      <p className="text-small font-semibold uppercase tracking-widest text-opdark-blue mb-3 text-center">
        {t("label")}
      </p>
      <div className="text-center mb-10 lg:mb-14">
        <h2 id="team-heading" className="text-near-black text-h2 font-heading font-semibold">
          {t("heading")}
        </h2>
      </div>

      <div className="max-w-sm mx-auto">
        <div className="flex flex-col items-center text-center rounded-2xl bg-white/80 p-8 lg:p-10 shadow-sm">
          {/* Founder photo placeholder with initials and brand ring */}
          <div className="relative mb-6">
            <div className="h-36 w-36 rounded-full bg-opdark-navy flex items-center justify-center ring-4 ring-opdark-blue/20 ring-offset-4 ring-offset-white/80">
              <span className="text-h1 font-heading font-bold text-white/80 select-none" aria-hidden="true">
                TD
              </span>
            </div>
            {/* Status dot — available */}
            <div className="absolute bottom-1 right-1 h-5 w-5 rounded-full bg-success border-[3px] border-white" aria-hidden="true" />
          </div>

          <h3 className="text-h3 font-heading font-semibold text-near-black">
            {t("founder.name")}
          </h3>
          <p className="text-body font-body text-opdark-blue font-semibold mt-1">
            {t("founder.role")}
          </p>
          <div className="w-12 h-[2px] bg-opdark-blue/30 mx-auto my-4" aria-hidden="true" />
          <p className="text-body font-body text-warm-grey leading-relaxed max-w-xs">
            {t("founder.bio")}
          </p>
        </div>
      </div>
    </SectionContainer>
  );
}
