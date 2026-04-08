import { useTranslations } from "next-intl";

const STEP_KEYS = ["discovery", "design", "build", "test", "launch", "support"] as const;

function DiscoveryIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="12" cy="12" r="8" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <path d="M18 18l6 6" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function DesignIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="4" y="4" width="20" height="20" rx="2" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <circle cx="14" cy="14" r="4" stroke="#2483FF" strokeWidth="2" fill="none" />
      <path d="M4 10h20M10 4v20" stroke="#062A65" strokeWidth="1" opacity="0.3" />
    </svg>
  );
}

function BuildIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M6 22l4-4 4 4" stroke="#062A65" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="8" y="6" width="12" height="12" rx="1" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <path d="M12 10h4M12 14h4" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function TestIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M10 4v6l-4 10a2 2 0 002 2h12a2 2 0 002-2l-4-10V4" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <path d="M10 4h8" stroke="#062A65" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="17" r="1.5" fill="#2483FF" />
      <circle cx="16" cy="15" r="1" fill="#2483FF" />
    </svg>
  );
}

function LaunchIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M14 4l-3 8h6l-3 8" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 24c0-6 3.6-10 8-14" stroke="#062A65" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M22 24c0-6-3.6-10-8-14" stroke="#062A65" strokeWidth="2" strokeLinecap="round" fill="none" />
      <circle cx="14" cy="4" r="2" fill="#D5E6FB" stroke="#062A65" strokeWidth="1.5" />
    </svg>
  );
}

function SupportIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="14" cy="14" r="10" stroke="#062A65" strokeWidth="2" fill="#D5E6FB" />
      <circle cx="14" cy="14" r="4" stroke="#2483FF" strokeWidth="2" fill="none" />
      <path d="M14 4v4M14 20v4M4 14h4M20 14h4" stroke="#062A65" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

const ICONS: Record<string, () => React.JSX.Element> = {
  discovery: DiscoveryIcon,
  design: DesignIcon,
  build: BuildIcon,
  test: TestIcon,
  launch: LaunchIcon,
  support: SupportIcon,
};

function ArrowRight() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="shrink-0">
      <path d="M5 12h14M13 6l6 6-6 6" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowDown() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" className="shrink-0">
      <path d="M12 5v14M6 13l6 6 6-6" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ProcessFlow() {
  const t = useTranslations("home.services");

  return (
    <div className="mt-12 lg:mt-16">
      <div className="text-center mb-8 lg:mb-12">
        <h3 className="text-near-black text-h3 font-heading font-semibold">
          {t("processHeading")}
        </h3>
      </div>

      {/* Desktop: horizontal flow */}
      <div className="hidden md:flex items-center justify-center gap-4 lg:gap-6">
        {STEP_KEYS.map((key, i) => {
          const Icon = ICONS[key];
          return (
            <div key={key} className="contents">
              <div className="flex flex-col items-center gap-2">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-opdark-blue-tint">
                  <Icon />
                </div>
                <span className="text-small font-semibold text-near-black text-center">
                  {t(`steps.${key}`)}
                </span>
              </div>
              {i < STEP_KEYS.length - 1 && <ArrowRight />}
            </div>
          );
        })}
      </div>

      {/* Mobile: vertical flow */}
      <div className="flex md:hidden flex-col items-center gap-2">
        {STEP_KEYS.map((key, i) => {
          const Icon = ICONS[key];
          return (
            <div key={key} className="contents">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-opdark-blue-tint">
                  <Icon />
                </div>
                <span className="text-small font-semibold text-near-black">
                  {t(`steps.${key}`)}
                </span>
              </div>
              {i < STEP_KEYS.length - 1 && <ArrowDown />}
            </div>
          );
        })}
      </div>
    </div>
  );
}
