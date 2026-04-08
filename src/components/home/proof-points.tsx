import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";

const PROOF_KEYS = ["ownProduct", "valueFirst", "responseTime", "africanFirst"] as const;

function OwnProductIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Shield with checkmark */}
      <path d="M20 4L6 10v10c0 8.4 6 15.2 14 18 8-2.8 14-9.6 14-18V10L20 4z" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <path d="M14 20l4 4 8-8" stroke="#2483FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ValueFirstIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Diamond / value gem */}
      <path d="M20 6l-12 8 12 20 12-20-12-8z" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <path d="M8 14h24" stroke="#062A65" strokeWidth="2" />
      <path d="M16 14l4 20 4-20" stroke="#2483FF" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function ResponseTimeIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Clock with fast indicator */}
      <circle cx="20" cy="20" r="14" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <path d="M20 12v8l5 3" stroke="#2483FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 8l3-2M32 12l2-1" stroke="#062A65" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function AfricanFirstIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Globe with Africa outline abstracted */}
      <circle cx="20" cy="20" r="14" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <ellipse cx="20" cy="20" rx="6" ry="14" stroke="#062A65" strokeWidth="1.5" fill="none" />
      <path d="M6 20h28M8 12h24M8 28h24" stroke="#062A65" strokeWidth="1" opacity="0.3" />
      <path d="M18 10l2 4 3-1 1 4-2 3 1 5-3 2-3-3 1-5-2-3 2-6z" fill="#2483FF" opacity="0.5" />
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
      <div className="text-center mb-8 lg:mb-12">
        <h2 id="why-opdark-heading" className="text-near-black text-h2 font-heading font-semibold">
          {t("heading")}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {PROOF_KEYS.map((key) => {
          const Icon = ICONS[key];
          return (
            <div key={key} className="flex flex-col items-center text-center p-4">
              <div className="mb-4">
                <Icon />
              </div>
              <h3 className="text-h3 font-heading font-semibold text-near-black mb-2">
                {t(`${key}.title`)}
              </h3>
              <p className="text-body font-body text-warm-grey">
                {t(`${key}.description`)}
              </p>
            </div>
          );
        })}
      </div>
    </SectionContainer>
  );
}
