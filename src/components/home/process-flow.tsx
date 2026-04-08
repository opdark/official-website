import { useTranslations } from "next-intl";

const STEP_KEYS = ["discovery", "design", "build", "test", "launch", "support"] as const;

function StepIcon({ step }: { step: string }) {
  const icons: Record<string, React.JSX.Element> = {
    discovery: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="10" cy="10" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="M15 15l5 5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
    design: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
    build: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M8 4l-4 4 4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M16 4l4 4-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M14 2l-4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    test: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M9 2v5l-4 9a2 2 0 002 2h10a2 2 0 002-2l-4-9V2" stroke="currentColor" strokeWidth="2" />
        <path d="M9 2h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    launch: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 2l-2 6h4l-2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M5 22c0-6 3-10 7-14M19 22c0-6-3-10-7-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
    support: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="2" />
        <path d="M12 3v3M12 18v3M3 12h3M18 12h3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  };
  return icons[step] || null;
}

export function ProcessFlow() {
  const t = useTranslations("home.services");

  return (
    <div className="mt-16 lg:mt-20">
      <div className="text-center mb-10 lg:mb-12">
        <h3 className="text-near-black text-h3 font-heading font-semibold">
          {t("processHeading")}
        </h3>
      </div>

      {/* Desktop: horizontal flow with connecting line */}
      <div className="hidden md:block">
        <div className="relative">
          {/* Connecting line behind the nodes */}
          <div className="absolute top-8 left-[8%] right-[8%] h-[3px] bg-opdark-blue-tint" aria-hidden="true">
            <div className="absolute inset-0 bg-linear-to-r from-opdark-blue/20 via-opdark-blue/40 to-opdark-blue/20" />
          </div>

          <div className="relative flex items-start justify-between">
            {STEP_KEYS.map((key, i) => (
              <div key={key} className="flex flex-col items-center gap-3 relative z-10" style={{ width: `${100 / STEP_KEYS.length}%` }}>
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white border-[3px] border-opdark-blue text-opdark-blue shadow-sm">
                  <StepIcon step={key} />
                </div>
                <span className="text-small font-heading font-semibold text-near-black text-center leading-tight">
                  {t(`steps.${key}`)}
                </span>
                <span className="text-small text-opdark-blue font-semibold opacity-50">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile: vertical flow with connecting line */}
      <div className="md:hidden">
        <div className="relative ml-8">
          {/* Vertical connecting line */}
          <div className="absolute top-4 bottom-4 left-6 w-[3px] bg-opdark-blue-tint" aria-hidden="true" />

          <div className="flex flex-col gap-6">
            {STEP_KEYS.map((key, i) => (
              <div key={key} className="flex items-center gap-4 relative z-10">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white border-[3px] border-opdark-blue text-opdark-blue shadow-sm">
                  <StepIcon step={key} />
                </div>
                <div>
                  <span className="text-body font-heading font-semibold text-near-black">
                    {t(`steps.${key}`)}
                  </span>
                  <span className="ml-2 text-small text-opdark-blue font-semibold opacity-50">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
