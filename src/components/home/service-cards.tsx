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
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Monitor */}
      <rect x="8" y="10" width="48" height="32" rx="4" fill="#D5E6FB" stroke="#062A65" strokeWidth="2.5" />
      {/* Screen glow */}
      <rect x="12" y="14" width="40" height="24" rx="2" fill="#F7F9FC" />
      {/* Code lines */}
      <path d="M20 22l-5 5 5 5" stroke="#2483FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M44 22l5 5-5 5" stroke="#2483FF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M36 19l-8 16" stroke="#062A65" strokeWidth="2" strokeLinecap="round" />
      {/* Stand */}
      <path d="M28 42h8" stroke="#062A65" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M32 42v6" stroke="#062A65" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M24 48h16" stroke="#062A65" strokeWidth="2.5" strokeLinecap="round" />
      {/* Cursor blink accent */}
      <rect x="30" y="22" width="2" height="10" rx="1" fill="#2483FF" opacity="0.6" />
    </svg>
  );
}

function DigitalTransformationIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Outer gear ring */}
      <circle cx="32" cy="32" r="22" fill="#D5E6FB" />
      {/* Gear teeth */}
      <path d="M32 8v4M32 52v4M8 32h4M52 32h4M15.5 15.5l2.8 2.8M45.7 45.7l2.8 2.8M15.5 48.5l2.8-2.8M45.7 18.3l2.8-2.8" stroke="#062A65" strokeWidth="3" strokeLinecap="round" />
      {/* Inner gear */}
      <circle cx="32" cy="32" r="14" fill="#F7F9FC" stroke="#062A65" strokeWidth="2.5" />
      {/* Upward transformation arrow */}
      <path d="M32 40v-16" stroke="#2483FF" strokeWidth="3" strokeLinecap="round" />
      <path d="M25 30l7-7 7 7" stroke="#2483FF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {/* Spark accents */}
      <circle cx="44" cy="14" r="2" fill="#2483FF" opacity="0.5" />
      <circle cx="50" cy="20" r="1.5" fill="#2483FF" opacity="0.3" />
    </svg>
  );
}

function ConsultationsIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Main chat bubble */}
      <path d="M10 12h32a4 4 0 014 4v18a4 4 0 01-4 4H24l-8 7v-7h-6a4 4 0 01-4-4V16a4 4 0 014-4z" fill="#D5E6FB" stroke="#062A65" strokeWidth="2.5" />
      {/* Lightbulb inside */}
      <circle cx="26" cy="24" r="6" fill="#F7F9FC" stroke="#2483FF" strokeWidth="2.5" />
      <path d="M23.5 30a5 5 0 005 0" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" />
      <path d="M24.5 33h3" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" />
      {/* Rays from bulb */}
      <path d="M26 16v-2M18 24h-2M34 24h2M20.5 18.5l-1.5-1.5M31.5 18.5l1.5-1.5" stroke="#2483FF" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      {/* Small response bubble */}
      <rect x="40" y="36" width="16" height="12" rx="4" fill="#2483FF" opacity="0.15" stroke="#062A65" strokeWidth="2" />
      <circle cx="45" cy="42" r="1.5" fill="#062A65" />
      <circle cx="49" cy="42" r="1.5" fill="#062A65" />
      <circle cx="53" cy="42" r="1.5" fill="#062A65" />
    </svg>
  );
}

function CorporateTrainingIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      {/* Graduation cap */}
      <path d="M32 12L8 24l24 12 24-12L32 12z" fill="#D5E6FB" stroke="#062A65" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Cap body/drape */}
      <path d="M16 26v14c0 5 7.2 9 16 9s16-4 16-9V26" fill="none" stroke="#062A65" strokeWidth="2.5" />
      <path d="M16 26v14c0 5 7.2 9 16 9s16-4 16-9V26" fill="#D5E6FB" opacity="0.3" />
      {/* Tassel pole */}
      <path d="M52 24v16" stroke="#2483FF" strokeWidth="2.5" strokeLinecap="round" />
      {/* Tassel end */}
      <path d="M50 40l2 4 2-4" fill="#2483FF" />
      <circle cx="52" cy="40" r="2.5" fill="#2483FF" />
      {/* People silhouettes inside */}
      <circle cx="26" cy="33" r="2.5" fill="#062A65" opacity="0.3" />
      <circle cx="32" cy="31" r="2.5" fill="#2483FF" opacity="0.5" />
      <circle cx="38" cy="33" r="2.5" fill="#062A65" opacity="0.3" />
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
      <div className="text-center mb-10 lg:mb-14">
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
              className="group rounded-xl bg-white p-6 lg:p-8 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-200 border-t-[3px] border-t-transparent hover:border-t-opdark-blue"
            >
              <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-2xl bg-opdark-blue-tint/50 group-hover:bg-opdark-blue-tint transition-colors duration-200">
                <Icon />
              </div>
              <h3 className="text-h3 font-heading font-semibold text-near-black mb-2">
                {t(`${key}.title`)}
              </h3>
              <p className="text-body font-body text-warm-grey leading-relaxed">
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
