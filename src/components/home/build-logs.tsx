import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";

const BUILD_LOG_KEYS = ["rentRight", "artisansPwa"] as const;

export function BuildLogs() {
  const t = useTranslations("home.workshop");

  return (
    <SectionContainer background="default" id="workshop" aria-labelledby="workshop-heading">
      <p className="text-small font-semibold uppercase tracking-widest text-opdark-blue mb-3 text-center">
        {t("label")}
      </p>
      <div className="text-center mb-8 lg:mb-12">
        <h2 id="workshop-heading" className="text-near-black text-h2 font-heading font-semibold">
          {t("heading")}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {BUILD_LOG_KEYS.map((key) => (
          <div
            key={key}
            className="rounded-xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-4">
              <h3 className="text-h3 font-heading font-semibold text-near-black">
                {t(`${key}.name`)}
              </h3>
              <span className="bg-warning/10 text-warning rounded-full px-3 py-1 text-small font-semibold">
                {t(`${key}.status`)}
              </span>
            </div>
            <p className="text-body font-body text-warm-grey mb-6">
              {t(`${key}.description`)}
            </p>
            <div className="bg-opdark-blue-tint aspect-video rounded-lg flex items-center justify-center">
              <span className="text-small text-warm-grey font-body">
                {t("screenshotPlaceholder")}
              </span>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
