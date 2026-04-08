import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const ROOT = path.resolve(__dirname, "../..");
const SRC = path.join(ROOT, "src");
const MESSAGES = path.join(SRC, "messages");
const HOME_COMPONENTS = path.join(SRC, "components/home");

// ─── Component files ────────────────────────────────────────────────────────

const COMPONENT_FILES = [
  "service-cards.tsx",
  "process-flow.tsx",
  "proof-points.tsx",
  "build-logs.tsx",
  "talent-flywheel.tsx",
  "culture-snapshot.tsx",
  "team-preview.tsx",
  "cta-banner.tsx",
];

const NAMED_EXPORTS: Record<string, string> = {
  "service-cards.tsx": "ServiceCards",
  "process-flow.tsx": "ProcessFlow",
  "proof-points.tsx": "ProofPoints",
  "build-logs.tsx": "BuildLogs",
  "talent-flywheel.tsx": "TalentFlywheel",
  "culture-snapshot.tsx": "CultureSnapshot",
  "team-preview.tsx": "TeamPreview",
  "cta-banner.tsx": "CtaBanner",
};

describe("Story 2.2: Homepage Content Sections", () => {
  // ─── File existence ─────────────────────────────────────────────────

  describe("all 8 component files exist in src/components/home/", () => {
    it.each(COMPONENT_FILES)("%s exists", (file) => {
      expect(fs.existsSync(path.join(HOME_COMPONENTS, file))).toBe(true);
    });
  });

  // ─── Named exports (no export default) ──────────────────────────────

  describe("each component uses named export", () => {
    it.each(COMPONENT_FILES)("%s has named export", (file) => {
      const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
      const exportName = NAMED_EXPORTS[file];
      expect(content).toContain(`export function ${exportName}`);
      expect(content).not.toMatch(/export\s+default/);
    });
  });

  // ─── Server Components (no 'use client') ────────────────────────────

  describe("each component is a Server Component", () => {
    it.each(COMPONENT_FILES)("%s has no 'use client'", (file) => {
      const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
      expect(content).not.toContain('"use client"');
      expect(content).not.toContain("'use client'");
    });
  });

  // ─── No banned imports ──────────────────────────────────────────────

  describe("no banned imports in components", () => {
    it.each(COMPONENT_FILES)("%s does not use next/link directly", (file) => {
      const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
      expect(content).not.toContain('from "next/link"');
      expect(content).not.toContain("from 'next/link'");
    });

    it.each(COMPONENT_FILES)("%s does not import icon libraries", (file) => {
      const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
      expect(content).not.toContain("lucide-react");
      expect(content).not.toContain("heroicons");
      expect(content).not.toContain("react-icons");
      expect(content).not.toContain("fontawesome");
    });

    it.each(COMPONENT_FILES)("%s does not import animation libraries", (file) => {
      const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
      expect(content).not.toContain("framer-motion");
      expect(content).not.toContain("aos");
      expect(content).not.toContain("gsap");
    });

    it.each(COMPONENT_FILES)("%s does not import CSS modules or styled-components", (file) => {
      const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
      expect(content).not.toContain(".module.css");
      expect(content).not.toContain("styled-components");
    });
  });

  // ─── SVG icons use aria-hidden ──────────────────────────────────────

  describe("SVG icons use aria-hidden", () => {
    it.each(COMPONENT_FILES)("%s SVGs have aria-hidden", (file) => {
      const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
      const svgTags = content.match(/<svg[\s\S]*?>/g) || [];
      for (const svg of svgTags) {
        expect(svg).toContain('aria-hidden="true"');
      }
    });
  });

  // ─── page.tsx integration ───────────────────────────────────────────

  describe("homepage integration", () => {
    const page = fs.readFileSync(path.join(SRC, "app/[locale]/page.tsx"), "utf-8");

    // page.tsx imports 7 components directly; ProcessFlow is rendered inside ServiceCards
    const PAGE_IMPORTS = [
      "ServiceCards",
      "ProofPoints",
      "BuildLogs",
      "TalentFlywheel",
      "CultureSnapshot",
      "TeamPreview",
      "CtaBanner",
    ];

    it.each(PAGE_IMPORTS)("imports %s", (component) => {
      expect(page).toContain(component);
    });

    it("renders all 7 top-level section components", () => {
      for (const component of PAGE_IMPORTS) {
        expect(page).toContain(`<${component}`);
      }
    });

    it("ProcessFlow is imported and rendered inside ServiceCards", () => {
      const serviceCards = fs.readFileSync(
        path.join(HOME_COMPONENTS, "service-cards.tsx"),
        "utf-8"
      );
      expect(serviceCards).toContain("ProcessFlow");
      expect(serviceCards).toContain("<ProcessFlow");
      expect(serviceCards).toContain("@/components/home/process-flow");
    });

    it("does not have its own <main> wrapper", () => {
      expect(page).not.toContain("<main");
    });

    it("is a Server Component (no 'use client')", () => {
      expect(page).not.toContain('"use client"');
      expect(page).not.toContain("'use client'");
    });
  });

  // ─── Heading hierarchy ─────────────────────────────────────────────

  describe("heading hierarchy", () => {
    it("only hero has <h1>", () => {
      let totalH1 = 0;
      for (const file of [...COMPONENT_FILES, "hero-section.tsx"]) {
        const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
        const h1Count = (content.match(/<h1/g) || []).length;
        totalH1 += h1Count;
      }
      expect(totalH1).toBe(1); // only hero-section.tsx
    });

    it("each new section component uses <h2> for main heading", () => {
      const sectionsWithH2 = [
        "service-cards.tsx",
        "proof-points.tsx",
        "build-logs.tsx",
        "talent-flywheel.tsx",
        "culture-snapshot.tsx",
        "team-preview.tsx",
        "cta-banner.tsx",
      ];
      for (const file of sectionsWithH2) {
        const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
        expect(content).toContain("<h2");
      }
    });
  });

  // ─── Section landmarks ─────────────────────────────────────────────

  describe("section landmarks with aria-labelledby", () => {
    const sectionsWithIds = [
      { file: "service-cards.tsx", id: "services-heading" },
      { file: "proof-points.tsx", id: "why-opdark-heading" },
      { file: "build-logs.tsx", id: "workshop-heading" },
      { file: "talent-flywheel.tsx", id: "flywheel-heading" },
      { file: "culture-snapshot.tsx", id: "culture-heading" },
      { file: "team-preview.tsx", id: "team-heading" },
      { file: "cta-banner.tsx", id: "cta-banner-heading" },
    ];

    it.each(sectionsWithIds)(
      "$file has aria-labelledby pointing to heading with id=$id",
      ({ file, id }) => {
        const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
        expect(content).toContain(`aria-labelledby="${id}"`);
        expect(content).toContain(`id="${id}"`);
      }
    );
  });

  // ─── Status badge not colour-only ───────────────────────────────────

  describe("status badge has text label", () => {
    it("build-logs.tsx status badge contains text, not just colour", () => {
      const content = fs.readFileSync(
        path.join(HOME_COMPONENTS, "build-logs.tsx"),
        "utf-8"
      );
      // The badge renders the status text from locale, not just a coloured dot
      expect(content).toContain("status");
      expect(content).toContain("text-warning");
    });
  });

  // ─── CTA touch targets ─────────────────────────────────────────────

  describe("CTA touch targets", () => {
    it("cta-banner.tsx uses Button component with min-h-[44px]", () => {
      const content = fs.readFileSync(
        path.join(HOME_COMPONENTS, "cta-banner.tsx"),
        "utf-8"
      );
      expect(content).toContain("<Button");
      // WhatsApp link uses raw <a> with matching min-h
      expect(content).toContain("min-h-[44px]");
    });
  });

  // ─── Locale keys ───────────────────────────────────────────────────

  describe("locale key parity", () => {
    const en = JSON.parse(fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8"));
    const fr = JSON.parse(fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8"));

    function getKeys(obj: Record<string, unknown>, prefix = ""): string[] {
      let keys: string[] = [];
      for (const k of Object.keys(obj)) {
        const keyPath = prefix ? `${prefix}.${k}` : k;
        if (typeof obj[k] === "object" && obj[k] !== null) {
          keys = keys.concat(getKeys(obj[k] as Record<string, unknown>, keyPath));
        } else {
          keys.push(keyPath);
        }
      }
      return keys;
    }

    it("en.json and fr.json have identical key trees", () => {
      const enKeys = getKeys(en).sort();
      const frKeys = getKeys(fr).sort();
      expect(enKeys).toEqual(frKeys);
    });

    const REQUIRED_NAMESPACES = [
      "home.services",
      "home.whyOpdark",
      "home.workshop",
      "home.flywheel",
      "home.culture",
      "home.team",
      "home.ctaBanner",
    ];

    it.each(REQUIRED_NAMESPACES)("en.json has %s namespace", (ns) => {
      const parts = ns.split(".");
      let obj: Record<string, unknown> = en;
      for (const p of parts) {
        expect(obj[p]).toBeDefined();
        obj = obj[p] as Record<string, unknown>;
      }
    });

    it.each(REQUIRED_NAMESPACES)("fr.json has %s namespace", (ns) => {
      const parts = ns.split(".");
      let obj: Record<string, unknown> = fr;
      for (const p of parts) {
        expect(obj[p]).toBeDefined();
        obj = obj[p] as Record<string, unknown>;
      }
    });
  });

  // ─── French casing convention ───────────────────────────────────────

  describe("French locale conventions", () => {
    const fr = JSON.parse(fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8"));

    it("French headings use sentence case (not English title case)", () => {
      expect(fr.home.services.heading).toBe(
        "La technologie au service de votre entreprise"
      );
      expect(fr.home.whyOpdark.heading).toBe(
        "Pensé autrement. Conçu pour l'Afrique."
      );
      expect(fr.home.ctaBanner.heading).toBe("Prêts à construire ensemble ?");
    });

    it("French CTA text uses correct casing", () => {
      expect(fr.home.ctaBanner.ctaContact).toBe(
        "Dites-nous ce que vous construisez"
      );
      expect(fr.home.ctaBanner.ctaBuild).toBe("Construire avec nous");
    });
  });

  // ─── Background alternation ─────────────────────────────────────────

  describe("section background alternation", () => {
    const backgrounds: Record<string, string> = {
      "service-cards.tsx": '"default"',
      "proof-points.tsx": '"tinted"',
      "build-logs.tsx": '"default"',
      "talent-flywheel.tsx": '"tinted"',
      "culture-snapshot.tsx": '"default"',
      "team-preview.tsx": '"tinted"',
      "cta-banner.tsx": '"navy"',
    };

    it.each(Object.entries(backgrounds))(
      "%s uses background=%s",
      (file, expected) => {
        const content = fs.readFileSync(path.join(HOME_COMPONENTS, file), "utf-8");
        expect(content).toContain(`background=${expected}`);
      }
    );
  });

  // ─── Build & Lint ──────────────────────────────────────────────────

  describe("build and lint", () => {
    it("npm run build passes", () => {
      expect(() => {
        execSync("npm run build", { cwd: ROOT, stdio: "pipe" });
      }).not.toThrow();
    }, 120000);

    it("npm run lint passes", () => {
      expect(() => {
        execSync("npm run lint", { cwd: ROOT, stdio: "pipe" });
      }).not.toThrow();
    }, 60000);
  });
});
