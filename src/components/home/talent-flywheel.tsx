import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";

function FlywheelSvg() {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full max-w-[300px] h-auto"
    >
      {/* Outer ring */}
      <circle cx="160" cy="160" r="140" stroke="#D5E6FB" strokeWidth="24" fill="none" />

      {/* Flowing arcs — four quadrants with gaps */}
      <path
        d="M160 20 A140 140 0 0 1 295 125"
        stroke="#2483FF"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M295 195 A140 140 0 0 1 160 300"
        stroke="#062A65"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M160 300 A140 140 0 0 1 25 195"
        stroke="#2483FF"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M25 125 A140 140 0 0 1 160 20"
        stroke="#062A65"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Arrow tips at arc ends for rotation feel */}
      {/* Top-right arc end */}
      <path d="M290 122l8 6-2-10" fill="#2483FF" />
      {/* Bottom-right arc end */}
      <path d="M163 298l-6 8 10-2" fill="#062A65" />
      {/* Bottom-left arc end */}
      <path d="M28 198l-8-6 2 10" fill="#2483FF" />
      {/* Top-left arc end */}
      <path d="M157 22l6-8-10 2" fill="#062A65" />

      {/* Center circle */}
      <circle cx="160" cy="160" r="50" fill="#062A65" />
      <circle cx="160" cy="160" r="36" stroke="#2483FF" strokeWidth="2" fill="none" />

      {/* Center Opdark "O" letterform */}
      <circle cx="160" cy="160" r="14" stroke="#2483FF" strokeWidth="3" fill="none" />

      {/* Node circles at cardinal positions */}
      <circle cx="160" cy="24" r="18" fill="#2483FF" />
      <circle cx="296" cy="160" r="18" fill="#062A65" />
      <circle cx="160" cy="296" r="18" fill="#2483FF" />
      <circle cx="24" cy="160" r="18" fill="#062A65" />

      {/* Node inner accents */}
      <circle cx="160" cy="24" r="6" fill="white" opacity="0.3" />
      <circle cx="296" cy="160" r="6" fill="white" opacity="0.3" />
      <circle cx="160" cy="296" r="6" fill="white" opacity="0.3" />
      <circle cx="24" cy="160" r="6" fill="white" opacity="0.3" />
    </svg>
  );
}

export function TalentFlywheel() {
  const t = useTranslations("home.flywheel");

  return (
    <SectionContainer background="tinted" id="talent-flywheel" aria-labelledby="flywheel-heading">
      <h2
        id="flywheel-heading"
        className="text-h2 font-heading font-semibold text-near-black text-center mb-8 lg:mb-12"
      >
        {t("heading")}
      </h2>

      <div className="relative flex justify-center">
        {/* SVG flywheel */}
        <div className="relative">
          <FlywheelSvg />

          {/* Labels positioned over the node circles — absolute relative to SVG container */}
          {/* Top: "We Select" */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 text-center">
            <span className="block text-small font-heading font-semibold text-opdark-blue whitespace-nowrap">
              {t("select")}
            </span>
          </div>

          {/* Right: "We Train" */}
          <div className="absolute top-1/2 right-0 translate-x-2 -translate-y-1/2 text-center">
            <span className="block text-small font-heading font-semibold text-opdark-navy whitespace-nowrap">
              {t("train")}
            </span>
          </div>

          {/* Bottom: "They Build" */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-2 text-center">
            <span className="block text-small font-heading font-semibold text-opdark-blue whitespace-nowrap">
              {t("build")}
            </span>
          </div>

          {/* Left: "They Grow" */}
          <div className="absolute top-1/2 left-0 -translate-x-2 -translate-y-1/2 text-center">
            <span className="block text-small font-heading font-semibold text-opdark-navy whitespace-nowrap">
              {t("grow")}
            </span>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
