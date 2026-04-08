import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";
import { ProcessFlow } from "@/components/home/process-flow";

const SERVICE_KEYS = [
  "softwareDelivery",
  "digitalTransformation",
  "consultations",
  "corporateTraining",
] as const;

function SoftwareDeliveryIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Monitor with code brackets */}
      <rect x="6" y="8" width="36" height="24" rx="3" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <path d="M18 16l-4 4 4 4" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M30 16l4 4-4 4" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 14l-4 12" stroke="#062A65" strokeWidth="2" strokeLinecap="round" />
      <path d="M16 36h16" stroke="#062A65" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 32v4" stroke="#062A65" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function DigitalTransformationIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Gear with upward arrow */}
      <circle cx="24" cy="24" r="14" stroke="#D5E6FB" strokeWidth="8" fill="none" />
      <circle cx="24" cy="24" r="8" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <path d="M24 6v4M24 38v4M6 24h4M38 24h4M11.5 11.5l2.8 2.8M33.7 33.7l2.8 2.8M11.5 36.5l2.8-2.8M33.7 14.3l2.8-2.8" stroke="#062A65" strokeWidth="2" strokeLinecap="round" />
      <path d="M24 28v-8M21 23l3-3 3 3" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ConsultationsIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Chat bubble with lightbulb */}
      <path d="M8 10h24a3 3 0 013 3v14a3 3 0 01-3 3H18l-6 5v-5H8a3 3 0 01-3-3V13a3 3 0 013-3z" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <circle cx="20" cy="19" r="4" stroke="#2483FF" strokeWidth="2" fill="none" />
      <path d="M20 23v2" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" />
      <path d="M18 15a2 2 0 012-2" stroke="#2483FF" strokeWidth="1.5" strokeLinecap="round" />
      {/* Small dots for emphasis */}
      <circle cx="38" cy="32" r="5" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <circle cx="38" cy="32" r="1.5" fill="#2483FF" />
    </svg>
  );
}

function CorporateTrainingIcon() {
  return (
    <svg
      width="48"
      height="48"
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      {/* Graduation cap with people */}
      <path d="M24 10l-16 8 16 8 16-8-16-8z" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <path d="M12 20v10c0 4 5.4 7 12 7s12-3 12-7V20" stroke="#062A65" strokeWidth="2" fill="none" />
      <path d="M40 18v12" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" />
      <circle cx="40" cy="32" r="2" fill="#2483FF" />
    </svg>
  );
}

const ICONS: Record<string, () => React.JSX.Element> = {
  softwareDelivery: SoftwareDeliveryIcon,
  digitalTransformation: DigitalTransformationIcon,
  consultations: ConsultationsIcon,
  corporateTraining: CorporateTrainingIcon,
};

export function ServiceCards() {
  const t = useTranslations("home.services");

  return (
    <SectionContainer background="default" id="services" aria-labelledby="services-heading">
      <p className="text-small font-semibold uppercase tracking-widest text-opdark-blue mb-3 text-center">
        {t("label")}
      </p>
      <div className="text-center mb-8 lg:mb-12">
        <h2 id="services-heading" className="text-near-black text-h2 font-heading font-semibold">
          {t("heading")}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
        {SERVICE_KEYS.map((key) => {
          const Icon = ICONS[key];
          return (
            <div
              key={key}
              className="rounded-xl bg-white p-6 shadow-sm hover:shadow-md transition-shadow"
            >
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

      <ProcessFlow />
    </SectionContainer>
  );
}
