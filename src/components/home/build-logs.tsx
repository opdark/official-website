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
      <div className="text-center mb-10 lg:mb-14">
        <h2 id="workshop-heading" className="text-near-black text-h2 font-heading font-semibold">
          {t("heading")}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
        {BUILD_LOG_KEYS.map((key) => (
          <div
            key={key}
            className="group rounded-xl bg-white overflow-hidden shadow-sm hover:shadow-lg transition-all duration-200"
          >
            {/* Screenshot placeholder with pixel cross mark pattern */}
            <div className="relative bg-opdark-navy aspect-video flex items-center justify-center overflow-hidden">
              {/* Pixel cross mark pattern */}
              <div
                className="absolute inset-0 opacity-5 pointer-events-none"
                aria-hidden="true"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='16' height='16' viewBox='0 0 16 16' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M7 0h2v7h7v2H9v7H7V9H0V7h7V0z' fill='%23ffffff'/%3E%3C/svg%3E")`,
                  backgroundSize: "16px 16px",
                }}
              />
              {/* Product initial */}
              <div className="relative z-10 flex flex-col items-center gap-3">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-white/20 bg-white/10 backdrop-blur-sm">
                  <span className="text-h2 font-heading font-bold text-white/60">
                    {t(`${key}.name`).charAt(0)}
                  </span>
                </div>
                <span className="text-small text-white/40 font-body">
                  {t("screenshotPlaceholder")}
                </span>
              </div>
            </div>

            <div className="p-6 lg:p-7">
              <div className="flex items-center gap-3 mb-3">
                <h3 className="text-h3 font-heading font-semibold text-near-black">
                  {t(`${key}.name`)}
                </h3>
                <span className="inline-flex items-center gap-1.5 bg-warning/10 text-warning rounded-full px-3 py-1 text-small font-semibold">
                  <span className="h-1.5 w-1.5 rounded-full bg-warning animate-pulse" aria-hidden="true" />
                  {t(`${key}.status`)}
                </span>
              </div>
              <p className="text-body font-body text-warm-grey leading-relaxed">
                {t(`${key}.description`)}
              </p>
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  );
}
