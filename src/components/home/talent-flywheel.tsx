import { useTranslations } from "next-intl";
import { SectionContainer } from "@/components/ui/section-container";

function FlywheelSvg() {
  return (
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="w-full max-w-[380px] h-auto"
    >
      {/* Outer glow ring */}
      <circle cx="200" cy="200" r="165" stroke="#D5E6FB" strokeWidth="2" opacity="0.5" />

      {/* Main track ring */}
      <circle cx="200" cy="200" r="140" stroke="#D5E6FB" strokeWidth="20" fill="none" />

      {/* Flowing arc segments with directional gradient feel */}
      {/* Top-right arc: We Select → We Train */}
      <path d="M200 60 A140 140 0 0 1 328 148" stroke="#2483FF" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Right-bottom arc: We Train → They Build */}
      <path d="M340 200 A140 140 0 0 1 252 328" stroke="#062A65" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Bottom-left arc: They Build → They Grow */}
      <path d="M200 340 A140 140 0 0 1 72 252" stroke="#2483FF" strokeWidth="5" strokeLinecap="round" fill="none" />
      {/* Left-top arc: They Grow → We Select */}
      <path d="M60 200 A140 140 0 0 1 148 72" stroke="#062A65" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* Directional arrow indicators on arcs */}
      <polygon points="326,150 320,138 332,140" fill="#2483FF" />
      <polygon points="254,326 246,334 242,322" fill="#062A65" />
      <polygon points="74,250 80,262 68,260" fill="#2483FF" />
      <polygon points="146,74 154,66 158,78" fill="#062A65" />

      {/* Center hub — brand mark */}
      <circle cx="200" cy="200" r="56" fill="#062A65" />
      <circle cx="200" cy="200" r="42" stroke="#2483FF" strokeWidth="1.5" fill="none" opacity="0.6" />
      <circle cx="200" cy="200" r="28" stroke="#2483FF" strokeWidth="1.5" fill="none" opacity="0.3" />
      {/* Center "O" — Opdark identity */}
      <circle cx="200" cy="200" r="16" stroke="#2483FF" strokeWidth="3" fill="none" />
      {/* Center dot */}
      <circle cx="200" cy="200" r="4" fill="#2483FF" />

      {/* Node stations — top (Select) */}
      <circle cx="200" cy="60" r="26" fill="white" stroke="#2483FF" strokeWidth="3" />
      <circle cx="200" cy="60" r="12" fill="#2483FF" opacity="0.12" />
      {/* Magnifying glass icon for Select */}
      <circle cx="197" cy="57" r="5" stroke="#2483FF" strokeWidth="2" fill="none" />
      <path d="M201 61l3 3" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" />

      {/* Node stations — right (Train) */}
      <circle cx="340" cy="200" r="26" fill="white" stroke="#062A65" strokeWidth="3" />
      <circle cx="340" cy="200" r="12" fill="#062A65" opacity="0.12" />
      {/* Book icon for Train */}
      <rect x="333" y="194" width="14" height="12" rx="1" stroke="#062A65" strokeWidth="2" fill="none" />
      <path d="M340 194v12" stroke="#062A65" strokeWidth="1.5" />

      {/* Node stations — bottom (Build) */}
      <circle cx="200" cy="340" r="26" fill="white" stroke="#2483FF" strokeWidth="3" />
      <circle cx="200" cy="340" r="12" fill="#2483FF" opacity="0.12" />
      {/* Wrench/code icon for Build */}
      <path d="M195 335l-3 3 3 3" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M205 335l3 3-3 3" stroke="#2483FF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

      {/* Node stations — left (Grow) */}
      <circle cx="60" cy="200" r="26" fill="white" stroke="#062A65" strokeWidth="3" />
      <circle cx="60" cy="200" r="12" fill="#062A65" opacity="0.12" />
      {/* Growth arrow icon */}
      <path d="M53 205l7-10 7 5" stroke="#062A65" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <circle cx="67" cy="195" r="2" fill="#062A65" />
    </svg>
  );
}

export function TalentFlywheel() {
  const t = useTranslations("home.flywheel");

  return (
    <SectionContainer background="tinted" id="talent-flywheel" aria-labelledby="flywheel-heading">
      <div className="text-center mb-10 lg:mb-14">
        <h2
          id="flywheel-heading"
          className="text-near-black text-h2 font-heading font-semibold"
        >
          {t("heading")}
        </h2>
      </div>

      <div className="flex justify-center">
        <div className="relative w-full max-w-[420px]">
          {/* The SVG flywheel */}
          <FlywheelSvg />

          {/* Labels positioned outside the nodes for clarity */}

          {/* Top: "We Select" */}
          <div className="absolute left-1/2 -translate-x-1/2" style={{ top: "-20px" }}>
            <span className="px-4 py-1.5 rounded-full bg-opdark-blue/10 text-small font-heading font-bold text-opdark-blue whitespace-nowrap shadow-sm">
              {t("select")}
            </span>
          </div>

          {/* Right: "We Train" */}
          <div className="absolute top-1/2 -translate-y-1/2" style={{ right: "-24px" }}>
            <span className="px-4 py-1.5 rounded-full bg-opdark-navy/10 text-small font-heading font-bold text-opdark-navy whitespace-nowrap shadow-sm">
              {t("train")}
            </span>
          </div>

          {/* Bottom: "They Build" */}
          <div className="absolute left-1/2 -translate-x-1/2" style={{ bottom: "-20px" }}>
            <span className="px-4 py-1.5 rounded-full bg-opdark-blue/10 text-small font-heading font-bold text-opdark-blue whitespace-nowrap shadow-sm">
              {t("build")}
            </span>
          </div>

          {/* Left: "They Grow" */}
          <div className="absolute top-1/2 -translate-y-1/2" style={{ left: "-24px" }}>
            <span className="px-4 py-1.5 rounded-full bg-opdark-navy/10 text-small font-heading font-bold text-opdark-navy whitespace-nowrap shadow-sm">
              {t("grow")}
            </span>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
