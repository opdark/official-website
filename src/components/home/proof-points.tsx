import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";

const PROOF_KEYS = ["ownProduct", "valueFirst", "responseTime", "africanFirst"] as const;

function OwnProductIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M28 6L10 16v14c0 10.5 7.7 19 18 22 10.3-3 18-11.5 18-22V16L28 6z" fill="#D5E6FB" stroke="#062A65" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M28 6L10 16v14c0 10.5 7.7 19 18 22 10.3-3 18-11.5 18-22V16L28 6z" fill="#2483FF" opacity="0.08" />
      <path d="M20 28l5.5 5.5L36 23" stroke="#2483FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ValueFirstIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M28 6L14 18l14 28 14-28L28 6z" fill="#D5E6FB" stroke="#062A65" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M14 18h28" stroke="#062A65" strokeWidth="2.5" />
      <path d="M22 18l6 28 6-28" stroke="#2483FF" strokeWidth="2" strokeLinejoin="round" opacity="0.6" />
      {/* Sparkle accents */}
      <circle cx="10" cy="12" r="2" fill="#2483FF" opacity="0.3" />
      <circle cx="46" cy="12" r="1.5" fill="#2483FF" opacity="0.2" />
      <circle cx="8" cy="20" r="1" fill="#2483FF" opacity="0.2" />
    </svg>
  );
}

function ResponseTimeIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="28" cy="28" r="20" fill="#D5E6FB" stroke="#062A65" strokeWidth="2.5" />
      <circle cx="28" cy="28" r="20" fill="#2483FF" opacity="0.05" />
      {/* Clock hands */}
      <path d="M28 16v12l7 4" stroke="#2483FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Hour markers */}
      <circle cx="28" cy="11" r="1.5" fill="#062A65" />
      <circle cx="45" cy="28" r="1.5" fill="#062A65" />
      <circle cx="28" cy="45" r="1.5" fill="#062A65" />
      <circle cx="11" cy="28" r="1.5" fill="#062A65" />
      {/* Speed lines */}
      <path d="M44 10l3-2M47 16l2-1M48 12l2-1" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" opacity="0.4" />
    </svg>
  );
}

function AfricanFirstIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="28" cy="28" r="20" fill="#D5E6FB" stroke="#062A65" strokeWidth="2.5" />
      {/* Globe lines */}
      <ellipse cx="28" cy="28" rx="8" ry="20" stroke="#062A65" strokeWidth="1.5" opacity="0.3" />
      <path d="M8 28h40M10 18h36M10 38h36" stroke="#062A65" strokeWidth="1" opacity="0.2" />
      {/* Africa shape — abstract but recognisable */}
      <path d="M25 12l3 5 4-1 2 6-3 4 2 7-4 3-4-4 1-7-3-4 2-9z" fill="#2483FF" opacity="0.35" stroke="#2483FF" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Pin marker */}
      <circle cx="28" cy="26" r="3" fill="#2483FF" stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

const ICONS: Record<string, () => React.JSX.Element> = {
  ownProduct: OwnProductIcon,
  valueFirst: ValueFirstIcon,
  responseTime: ResponseTimeIcon,
  africanFirst: AfricanFirstIcon,
};

export function ProofPoints() {
  const t = useTranslations("home.whyOpdark");

  return (
    <SectionContainer background="tinted" id="why-opdark" aria-labelledby="why-opdark-heading">
      <p className="text-small font-semibold uppercase tracking-widest text-opdark-blue mb-3 text-center">
        {t("label")}
      </p>
      <div className="text-center mb-10 lg:mb-14">
        <h2 id="why-opdark-heading" className="text-near-black text-h2 font-heading font-semibold">
          {t("heading")}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto">
        {PROOF_KEYS.map((key) => {
          const Icon = ICONS[key];
          return (
            <div
              key={key}
              className="flex gap-5 items-start rounded-xl bg-white/70 p-6 lg:p-7 border-l-[3px] border-l-opdark-blue"
            >
              <div className="shrink-0 flex h-16 w-16 items-center justify-center rounded-xl bg-opdark-blue-tint/40">
                <Icon />
              </div>
              <div>
                <h3 className="text-h3 font-heading font-semibold text-near-black mb-1">
                  {t(`${key}.title`)}
                </h3>
                <p className="text-body font-body text-warm-grey leading-relaxed">
                  {t(`${key}.description`)}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
