import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const ROOT = path.resolve(__dirname, "../..");
const SRC = path.join(ROOT, "src");
const MESSAGES = path.join(SRC, "messages");

describe("Story 2.1: Hero Section with Triple CTAs", () => {
  // --- File existence ---
  describe("hero-section component file exists", () => {
    it("src/components/home/hero-section.tsx exists", () => {
      expect(
        fs.existsSync(path.join(SRC, "components/home/hero-section.tsx"))
      ).toBe(true);
    });
  });

  // --- Component structure ---
  describe("hero-section component structure", () => {
    const hero = fs.readFileSync(
      path.join(SRC, "components/home/hero-section.tsx"),
      "utf-8"
    );

    it("uses named export HeroSection", () => {
      expect(hero).toContain("export function HeroSection");
    });

    it("does not use export default", () => {
      expect(hero).not.toMatch(/export\s+default/);
    });

    it("is a Server Component (no 'use client')", () => {
      expect(hero).not.toContain('"use client"');
      expect(hero).not.toContain("'use client'");
    });

    it("uses useTranslations from next-intl", () => {
      expect(hero).toContain("useTranslations");
      expect(hero).toContain("next-intl");
    });

    it("uses home.hero translation namespace", () => {
      expect(hero).toContain('useTranslations("home.hero")');
    });

    it("uses Button component from @/components/ui/button", () => {
      expect(hero).toContain("@/components/ui/button");
      expect(hero).toContain("<Button");
    });

    it("does not use next/link directly", () => {
      expect(hero).not.toContain('from "next/link"');
      expect(hero).not.toContain("from 'next/link'");
    });

    it("does not use next/navigation directly", () => {
      expect(hero).not.toContain('from "next/navigation"');
      expect(hero).not.toContain("from 'next/navigation'");
    });

    it("does not import CSS modules or styled-components", () => {
      expect(hero).not.toContain(".module.css");
      expect(hero).not.toContain("styled-components");
    });

    it("does not import icon libraries", () => {
      expect(hero).not.toContain("lucide-react");
      expect(hero).not.toContain("heroicons");
      expect(hero).not.toContain("react-icons");
      expect(hero).not.toContain("fontawesome");
    });

    it("does not import animation libraries", () => {
      expect(hero).not.toContain("framer-motion");
      expect(hero).not.toContain("aos");
      expect(hero).not.toContain("gsap");
    });
  });

  // --- Semantic HTML, heading, and CTA rendering ---
  describe("renders heading, subheading, and 3 CTAs", () => {
    const hero = fs.readFileSync(
      path.join(SRC, "components/home/hero-section.tsx"),
      "utf-8"
    );

    it("uses <section> as root element", () => {
      expect(hero).toContain("<section");
    });

    it("does not use <main> wrapper", () => {
      expect(hero).not.toContain("<main");
    });

    it("has a single <h1> element", () => {
      const h1Count = (hero.match(/<h1/g) || []).length;
      expect(h1Count).toBe(1);
    });

    it("renders tagline in h1", () => {
      expect(hero).toContain('t("tagline")');
    });

    it("renders subheading", () => {
      expect(hero).toContain('t("subheading")');
    });

    it("renders ctaServices button", () => {
      expect(hero).toContain('t("ctaServices")');
    });

    it("renders ctaHire button", () => {
      expect(hero).toContain('t("ctaHire")');
    });

    it("renders ctaBuild button", () => {
      expect(hero).toContain('t("ctaBuild")');
    });

    it("has exactly 3 Button components", () => {
      const buttonCount = (hero.match(/<Button[\s\n]/g) || []).length;
      expect(buttonCount).toBe(3);
    });
  });

  // --- CTA hrefs ---
  describe("CTA hrefs point to correct pages", () => {
    const hero = fs.readFileSync(
      path.join(SRC, "components/home/hero-section.tsx"),
      "utf-8"
    );

    it("ctaServices links to /services", () => {
      expect(hero).toContain('href="/services"');
    });

    it("ctaHire links to /hire-our-engineers", () => {
      expect(hero).toContain('href="/hire-our-engineers"');
    });

    it("ctaBuild links to /build-with-us", () => {
      expect(hero).toContain('href="/build-with-us"');
    });
  });

  // --- Styling ---
  describe("hero styling", () => {
    const hero = fs.readFileSync(
      path.join(SRC, "components/home/hero-section.tsx"),
      "utf-8"
    );

    it("uses bg-opdark-navy background", () => {
      expect(hero).toContain("bg-opdark-navy");
    });

    it("uses white text for heading", () => {
      expect(hero).toContain("text-white");
    });

    it("uses font-heading font-bold on h1", () => {
      expect(hero).toContain("font-heading");
      expect(hero).toContain("font-bold");
    });

    it("uses fluid typography with clamp", () => {
      expect(hero).toContain("clamp(2.25rem, 5vw, 3rem)");
    });

    it("uses text-white/80 for subheading hierarchy", () => {
      expect(hero).toContain("text-white/80");
    });

    it("uses max-w-[1200px] for content width", () => {
      expect(hero).toContain("max-w-[1200px]");
    });

    it("has pixel cross mark pattern overlay at 5% opacity", () => {
      expect(hero).toContain("opacity-5");
      expect(hero).toContain("pointer-events-none");
    });

    it("uses secondary variant with white overrides for services and hire CTAs", () => {
      expect(hero).toContain('variant="secondary"');
      expect(hero).toContain("border-white text-white hover:bg-white/10");
    });

    it("uses primary variant for build CTA", () => {
      expect(hero).toContain('variant="primary"');
    });
  });

  // --- Responsive layout ---
  describe("responsive layout", () => {
    const hero = fs.readFileSync(
      path.join(SRC, "components/home/hero-section.tsx"),
      "utf-8"
    );

    it("has mobile padding py-16", () => {
      expect(hero).toContain("py-16");
    });

    it("has tablet padding md:py-20", () => {
      expect(hero).toContain("md:py-20");
    });

    it("has desktop padding lg:py-24", () => {
      expect(hero).toContain("lg:py-24");
    });

    it("CTAs stack vertically on mobile (flex-col)", () => {
      expect(hero).toContain("flex-col");
    });

    it("CTAs row on tablet (md:flex-row)", () => {
      expect(hero).toContain("md:flex-row");
    });

    it("heading has max-w for readability", () => {
      expect(hero).toContain("max-w-[800px]");
    });
  });

  // --- Accessibility ---
  describe("accessibility", () => {
    const hero = fs.readFileSync(
      path.join(SRC, "components/home/hero-section.tsx"),
      "utf-8"
    );

    it("cross mark pattern has aria-hidden", () => {
      expect(hero).toContain('aria-hidden="true"');
    });

    it("does not contain nested <main>", () => {
      expect(hero).not.toContain("<main");
    });
  });

  // --- Homepage integration ---
  describe("homepage integration", () => {
    const page = fs.readFileSync(
      path.join(SRC, "app/[locale]/page.tsx"),
      "utf-8"
    );

    it("imports HeroSection", () => {
      expect(page).toContain("HeroSection");
      expect(page).toContain("@/components/home/hero-section");
    });

    it("renders HeroSection", () => {
      expect(page).toContain("<HeroSection");
    });

    it("does not have its own <main> wrapper", () => {
      expect(page).not.toContain("<main");
    });

    it("is a Server Component (no 'use client')", () => {
      expect(page).not.toContain('"use client"');
      expect(page).not.toContain("'use client'");
    });
  });

  // --- Locale keys in en.json ---
  describe("hero locale keys in en.json", () => {
    const en = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8")
    );

    const requiredKeys = [
      "tagline",
      "subheading",
      "ctaServices",
      "ctaHire",
      "ctaBuild",
    ];

    it("has home.hero namespace", () => {
      expect(en.home).toBeDefined();
      expect(en.home.hero).toBeDefined();
    });

    it.each(requiredKeys)("has home.hero.%s key", (key) => {
      expect(en.home.hero[key]).toBeDefined();
      expect(en.home.hero[key]).not.toBe("");
    });

    it("tagline matches spec", () => {
      expect(en.home.hero.tagline).toBe("Experts of the Digital World");
    });

    it("subheading uses co-building language", () => {
      expect(en.home.hero.subheading).toContain("co-build");
    });
  });

  // --- Locale keys in fr.json ---
  describe("hero locale keys in fr.json", () => {
    const fr = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8")
    );

    const requiredKeys = [
      "tagline",
      "subheading",
      "ctaServices",
      "ctaHire",
      "ctaBuild",
    ];

    it("has home.hero namespace", () => {
      expect(fr.home).toBeDefined();
      expect(fr.home.hero).toBeDefined();
    });

    it.each(requiredKeys)("has home.hero.%s key", (key) => {
      expect(fr.home.hero[key]).toBeDefined();
      expect(fr.home.hero[key]).not.toBe("");
    });

    it("tagline is French translation", () => {
      expect(fr.home.hero.tagline).toBe("Experts du Monde Numérique");
    });

    it("French CTAs use correct casing (not English title case)", () => {
      expect(fr.home.hero.ctaServices).toBe("Voir nos services");
      expect(fr.home.hero.ctaHire).toBe("Recruter nos ingénieurs");
      expect(fr.home.hero.ctaBuild).toBe("Construire avec nous");
    });
  });

  // --- EN/FR key parity ---
  describe("en.json and fr.json hero keys match", () => {
    const en = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8")
    );
    const fr = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8")
    );

    it("both have the same home.hero keys", () => {
      const enKeys = Object.keys(en.home.hero).sort();
      const frKeys = Object.keys(fr.home.hero).sort();
      expect(enKeys).toEqual(frKeys);
    });
  });

  // --- No hardcoded strings ---
  describe("no hardcoded user-facing strings", () => {
    const hero = fs.readFileSync(
      path.join(SRC, "components/home/hero-section.tsx"),
      "utf-8"
    );

    it("does not hardcode 'Experts of the Digital World'", () => {
      expect(hero).not.toContain("Experts of the Digital World");
    });

    it("does not hardcode 'See Our Services'", () => {
      expect(hero).not.toContain("See Our Services");
    });

    it("does not hardcode 'Hire Our Engineers'", () => {
      expect(hero).not.toContain("Hire Our Engineers");
    });

    it("does not hardcode 'Build With Us'", () => {
      expect(hero).not.toContain("Build With Us");
    });
  });

  // --- Build & Lint ---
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
