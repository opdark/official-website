import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";
import { execSync } from "child_process";

const ROOT = path.resolve(__dirname, "../..");
const SRC = path.join(ROOT, "src");
const MESSAGES = path.join(SRC, "messages");

describe("Story 1.4: Shared Layout — Footer", () => {
  // --- File existence ---
  describe("footer component file exists", () => {
    it("src/components/layout/footer.tsx exists", () => {
      expect(
        fs.existsSync(path.join(SRC, "components/layout/footer.tsx"))
      ).toBe(true);
    });
  });

  // --- Named export, no default ---
  describe("footer component structure", () => {
    const footer = fs.readFileSync(
      path.join(SRC, "components/layout/footer.tsx"),
      "utf-8"
    );

    it("uses named export Footer", () => {
      expect(footer).toContain("export function Footer");
    });

    it("does not use export default", () => {
      expect(footer).not.toMatch(/export\s+default/);
    });

    it("is a client component", () => {
      expect(footer).toContain('"use client"');
    });

    it("uses useTranslations from next-intl", () => {
      expect(footer).toContain("useTranslations");
      expect(footer).toContain("next-intl");
    });

    it("uses Link from @/i18n/navigation", () => {
      expect(footer).toContain("@/i18n/navigation");
      expect(footer).toContain("Link");
    });

    it("does not use next/link directly", () => {
      expect(footer).not.toContain('from "next/link"');
      expect(footer).not.toContain("from 'next/link'");
    });

    it("does not use next/navigation directly", () => {
      expect(footer).not.toContain('from "next/navigation"');
      expect(footer).not.toContain("from 'next/navigation'");
    });

    it("imports navLinks from shared nav-links module", () => {
      expect(footer).toContain("navLinks");
      expect(footer).toContain("./nav-links");
    });

    it("does not define its own navLinks array", () => {
      expect(footer).not.toMatch(/const navLinks\s*=/);
    });

    it("uses useTranslations for nav link labels (no duplicate keys)", () => {
      expect(footer).toContain('useTranslations("nav")');
    });

    it("does not import CSS modules or styled-components", () => {
      expect(footer).not.toContain(".module.css");
      expect(footer).not.toContain("styled-components");
    });

    it("does not import icon libraries", () => {
      expect(footer).not.toContain("lucide-react");
      expect(footer).not.toContain("heroicons");
      expect(footer).not.toContain("react-icons");
      expect(footer).not.toContain("fontawesome");
    });

    it("does not use transition: all", () => {
      expect(footer).not.toContain("transition: all");
      expect(footer).not.toContain("transition-all");
    });
  });

  // --- Semantic HTML & Accessibility ---
  describe("semantic HTML and accessibility", () => {
    const footer = fs.readFileSync(
      path.join(SRC, "components/layout/footer.tsx"),
      "utf-8"
    );

    it("uses semantic <footer> element as root", () => {
      expect(footer).toContain("<footer");
    });

    it("has <nav> element with aria-label for footer navigation", () => {
      expect(footer).toContain("<nav");
      expect(footer).toContain("aria-label");
    });

    it("has aria-label on LinkedIn social link", () => {
      expect(footer).toContain('aria-label={t("linkedin")');
    });

    it("has aria-label on Twitter social link", () => {
      expect(footer).toContain('aria-label={t("twitter")');
    });

    it("has aria-label on GitHub social link", () => {
      expect(footer).toContain('aria-label={t("github")');
    });

    it("has aria-label on Instagram social link", () => {
      expect(footer).toContain('aria-label={t("instagram")');
    });

    it("has fallback for missing aria-label translations", () => {
      expect(footer).toContain('aria-label={t("linkedin") || "LinkedIn"}');
      expect(footer).toContain('aria-label={t("twitter") || "Twitter"}');
      expect(footer).toContain('aria-label={t("github") || "GitHub"}');
      expect(footer).toContain('aria-label={t("instagram") || "Instagram"}');
    });

    it("social SVGs have aria-hidden", () => {
      expect(footer).toContain('aria-hidden="true"');
    });

    it("has 44px minimum touch targets on links", () => {
      expect(footer).toContain("min-h-[44px]");
    });

    it("social links open in new tab with noopener noreferrer", () => {
      expect(footer).toContain('target="_blank"');
      expect(footer).toContain('rel="noopener noreferrer"');
    });
  });

  // --- Styling ---
  describe("footer styling", () => {
    const footer = fs.readFileSync(
      path.join(SRC, "components/layout/footer.tsx"),
      "utf-8"
    );

    it("uses bg-opdark-navy background", () => {
      expect(footer).toContain("bg-opdark-navy");
    });

    it("uses max-w-[1200px] for content width", () => {
      expect(footer).toContain("max-w-[1200px]");
    });

    it("uses responsive grid layout", () => {
      expect(footer).toContain("grid");
      expect(footer).toContain("grid-cols-1");
      expect(footer).toContain("lg:grid-cols-3");
    });

    it("has pixel cross mark pattern overlay", () => {
      expect(footer).toContain("opacity-[0.03]");
      expect(footer).toContain("pointer-events-none");
    });

    it("uses white text for logo on navy background", () => {
      expect(footer).toContain("text-white");
    });
  });

  // --- Locale keys ---
  describe("footer locale keys in en.json", () => {
    const en = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8")
    );

    const requiredKeys = [
      "tagline",
      "ecosystem",
      "copyright",
      "navigation",
      "contactTitle",
      "email",
      "location",
      "socialTitle",
      "linkedin",
      "twitter",
      "github",
      "instagram",
    ];

    it("has footer namespace", () => {
      expect(en.footer).toBeDefined();
    });

    it.each(requiredKeys)("has footer.%s key", (key) => {
      expect(en.footer[key]).toBeDefined();
      expect(en.footer[key]).not.toBe("");
    });

    it("tagline matches spec", () => {
      expect(en.footer.tagline).toBe("Experts of the Digital World");
    });

    it("copyright has year placeholder", () => {
      expect(en.footer.copyright).toContain("{year}");
    });
  });

  describe("footer locale keys in fr.json", () => {
    const fr = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8")
    );

    const requiredKeys = [
      "tagline",
      "ecosystem",
      "copyright",
      "navigation",
      "contactTitle",
      "email",
      "location",
      "socialTitle",
      "linkedin",
      "twitter",
      "github",
      "instagram",
    ];

    it("has footer namespace", () => {
      expect(fr.footer).toBeDefined();
    });

    it.each(requiredKeys)("has footer.%s key", (key) => {
      expect(fr.footer[key]).toBeDefined();
      expect(fr.footer[key]).not.toBe("");
    });

    it("tagline is French translation", () => {
      expect(fr.footer.tagline).toBe("Les Experts du Monde Numérique");
    });

    it("copyright has year placeholder", () => {
      expect(fr.footer.copyright).toContain("{year}");
    });
  });

  describe("en.json and fr.json footer keys match", () => {
    const en = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8")
    );
    const fr = JSON.parse(
      fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8")
    );

    it("both have the same footer keys", () => {
      const enKeys = Object.keys(en.footer).sort();
      const frKeys = Object.keys(fr.footer).sort();
      expect(enKeys).toEqual(frKeys);
    });
  });

  // --- Footer integration in locale layout ---
  describe("footer integration in locale layout", () => {
    const layout = fs.readFileSync(
      path.join(SRC, "app/[locale]/layout.tsx"),
      "utf-8"
    );

    it("imports Footer component", () => {
      expect(layout).toContain("Footer");
      expect(layout).toContain("@/components/layout/footer");
    });

    it("renders Footer component", () => {
      expect(layout).toContain("<Footer");
    });

    it("Footer is placed after main content", () => {
      const mainIdx = layout.indexOf("</main>");
      const footerIdx = layout.indexOf("<Footer");
      expect(mainIdx).toBeGreaterThan(-1);
      expect(footerIdx).toBeGreaterThan(-1);
      expect(footerIdx).toBeGreaterThan(mainIdx);
    });
  });

  // --- Language toggle dark variant ---
  describe("language toggle dark variant", () => {
    const toggle = fs.readFileSync(
      path.join(SRC, "components/layout/language-toggle.tsx"),
      "utf-8"
    );

    it("accepts variant prop", () => {
      expect(toggle).toContain("variant");
    });

    it("supports 'light' and 'dark' variant values", () => {
      expect(toggle).toContain('"light"');
      expect(toggle).toContain('"dark"');
    });

    it("defaults to light variant", () => {
      expect(toggle).toContain('= "light"');
    });

    it("uses white text colors for dark variant", () => {
      expect(toggle).toContain("text-white");
      expect(toggle).toContain("text-white/70");
    });

    it("footer renders LanguageToggle with dark variant", () => {
      const footer = fs.readFileSync(
        path.join(SRC, "components/layout/footer.tsx"),
        "utf-8"
      );
      expect(footer).toContain('variant="dark"');
    });
  });

  // --- No hardcoded strings ---
  describe("no hardcoded user-facing strings", () => {
    const footer = fs.readFileSync(
      path.join(SRC, "components/layout/footer.tsx"),
      "utf-8"
    );

    it("does not hardcode 'Experts of the Digital World'", () => {
      expect(footer).not.toContain("Experts of the Digital World");
    });

    it("does not hardcode 'All rights reserved'", () => {
      expect(footer).not.toContain("All rights reserved");
    });

    it("does not hardcode 'Follow Us'", () => {
      expect(footer).not.toContain("Follow Us");
    });

    it("does not hardcode 'Takoradi'", () => {
      expect(footer).not.toContain("Takoradi");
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
