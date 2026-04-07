import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../..");
const SRC = path.join(ROOT, "src");
const MESSAGES = path.join(SRC, "messages");

describe("Task 8: Shared Layout — Navbar (Story 1.3)", () => {
  // 8.1 — Component files exist
  describe("component files exist", () => {
    const components = [
      "src/components/layout/navbar.tsx",
      "src/components/layout/mobile-menu.tsx",
      "src/components/layout/language-toggle.tsx",
    ];

    it.each(components)("%s exists", (filePath) => {
      expect(fs.existsSync(path.join(ROOT, filePath))).toBe(true);
    });
  });

  // 8.2 — Locale keys exist in both en.json and fr.json
  describe("nav locale keys exist", () => {
    const requiredKeys = [
      "home",
      "about",
      "services",
      "hireOurEngineers",
      "buildWithUs",
      "contact",
      "cta",
      "openMenu",
      "closeMenu",
      "skipToContent",
      "languageToggle",
      "mainNavigation",
    ];

    it("en.json has all nav keys", () => {
      const en = JSON.parse(
        fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8")
      );
      expect(en.nav).toBeDefined();
      for (const key of requiredKeys) {
        expect(en.nav[key]).toBeDefined();
        expect(en.nav[key]).not.toBe("");
      }
    });

    it("fr.json has all nav keys", () => {
      const fr = JSON.parse(
        fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8")
      );
      expect(fr.nav).toBeDefined();
      for (const key of requiredKeys) {
        expect(fr.nav[key]).toBeDefined();
        expect(fr.nav[key]).not.toBe("");
      }
    });

    it("en.json nav.cta matches spec", () => {
      const en = JSON.parse(
        fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8")
      );
      expect(en.nav.cta).toBe("Tell Us What You're Building");
    });

    it("fr.json nav.cta matches spec", () => {
      const fr = JSON.parse(
        fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8")
      );
      expect(fr.nav.cta).toBe("Dites-nous ce que vous construisez");
    });

    it("en.json nav.skipToContent matches spec", () => {
      const en = JSON.parse(
        fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8")
      );
      expect(en.nav.skipToContent).toBe("Skip to main content");
    });

    it("fr.json nav.skipToContent matches spec", () => {
      const fr = JSON.parse(
        fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8")
      );
      expect(fr.nav.skipToContent).toBe("Aller au contenu principal");
    });
  });

  // 8.3 — Navbar is imported in locale layout
  describe("navbar integration in locale layout", () => {
    const layout = fs.readFileSync(
      path.join(SRC, "app/[locale]/layout.tsx"),
      "utf-8"
    );

    it("imports Navbar component", () => {
      expect(layout).toContain("Navbar");
      expect(layout).toContain("@/components/layout/navbar");
    });

    it("renders Navbar component", () => {
      expect(layout).toContain("<Navbar");
    });

    it("has main element with id main-content", () => {
      expect(layout).toContain('id="main-content"');
      expect(layout).toContain("<main");
    });
  });

  // 8.4 — Skip-to-content link
  describe("skip-to-content link", () => {
    it("navbar has skip-to-content link targeting #main-content", () => {
      const navbar = fs.readFileSync(
        path.join(SRC, "components/layout/navbar.tsx"),
        "utf-8"
      );
      expect(navbar).toContain('#main-content"');
      expect(navbar).toContain("skipToContent");
    });
  });

  // 8.5 — Navbar component structure
  describe("navbar component structure", () => {
    const navbar = fs.readFileSync(
      path.join(SRC, "components/layout/navbar.tsx"),
      "utf-8"
    );

    it("is a client component", () => {
      expect(navbar).toContain('"use client"');
    });

    it("uses useTranslations from next-intl", () => {
      expect(navbar).toContain("useTranslations");
      expect(navbar).toContain("next-intl");
    });

    it("uses Link from @/i18n/navigation", () => {
      expect(navbar).toContain("@/i18n/navigation");
      expect(navbar).toContain("Link");
    });

    it("uses usePathname from @/i18n/navigation", () => {
      expect(navbar).toContain("usePathname");
    });

    it("has semantic nav element with aria-label", () => {
      expect(navbar).toContain("<nav");
      expect(navbar).toContain("aria-label");
    });

    it("uses sticky positioning", () => {
      expect(navbar).toContain("sticky");
      expect(navbar).toContain("top-0");
    });

    it("has aria-current page on active link", () => {
      expect(navbar).toContain('aria-current');
      expect(navbar).toContain('"page"');
    });

    it("has aria-expanded on hamburger button", () => {
      expect(navbar).toContain("aria-expanded");
    });

    it("does not use next/link directly", () => {
      expect(navbar).not.toContain('from "next/link"');
      expect(navbar).not.toContain("from 'next/link'");
    });

    it("does not use next/navigation directly", () => {
      expect(navbar).not.toContain('from "next/navigation"');
      expect(navbar).not.toContain("from 'next/navigation'");
    });

    it("imports navLinks from shared nav-links module", () => {
      expect(navbar).toContain("navLinks");
      expect(navbar).toContain("./nav-links");
    });

    it("shared nav-links.ts defines all 6 nav links", () => {
      const navLinksFile = fs.readFileSync(
        path.join(SRC, "components/layout/nav-links.ts"),
        "utf-8"
      );
      const links = [
        "home",
        "about",
        "services",
        "hireOurEngineers",
        "buildWithUs",
        "contact",
      ];
      for (const link of links) {
        expect(navLinksFile).toContain(`"${link}"`);
      }
    });

    it("renders CTA button linking to contact", () => {
      expect(navbar).toContain("cta");
      expect(navbar).toContain("/contact");
    });

    it("uses named export, not default", () => {
      expect(navbar).toContain("export function Navbar");
      expect(navbar).not.toMatch(/export\s+default/);
    });
  });

  // 8.6 — Language toggle component structure
  describe("language-toggle component structure", () => {
    const toggle = fs.readFileSync(
      path.join(SRC, "components/layout/language-toggle.tsx"),
      "utf-8"
    );

    it("is a client component", () => {
      expect(toggle).toContain('"use client"');
    });

    it("uses useRouter from @/i18n/navigation", () => {
      expect(toggle).toContain("useRouter");
      expect(toggle).toContain("@/i18n/navigation");
    });

    it("uses button elements not anchor tags for locale switch", () => {
      expect(toggle).toContain("<button");
      expect(toggle).toContain("EN");
      expect(toggle).toContain("FR");
    });

    it("has aria-current on active locale", () => {
      expect(toggle).toContain("aria-current");
    });

    it("has aria-label for language toggle", () => {
      expect(toggle).toContain("aria-label");
      expect(toggle).toContain("languageToggle");
    });

    it("uses named export, not default", () => {
      expect(toggle).toContain("export function LanguageToggle");
      expect(toggle).not.toMatch(/export\s+default/);
    });
  });

  // 8.7 — Mobile menu component structure
  describe("mobile-menu component structure", () => {
    const menu = fs.readFileSync(
      path.join(SRC, "components/layout/mobile-menu.tsx"),
      "utf-8"
    );

    it("is a client component", () => {
      expect(menu).toContain('"use client"');
    });

    it("uses fixed positioning for full-screen overlay", () => {
      expect(menu).toContain("fixed");
      expect(menu).toContain("inset-0");
      expect(menu).toContain("z-50");
    });

    it("uses opdark-navy background", () => {
      expect(menu).toContain("bg-opdark-navy");
    });

    it("has close button with aria-label", () => {
      expect(menu).toContain("closeMenu");
      expect(menu).toContain("aria-label");
    });

    it("handles Escape key", () => {
      expect(menu).toContain("Escape");
    });

    it("implements focus trap", () => {
      expect(menu).toContain("Tab");
      expect(menu).toContain("focus");
    });

    it("prevents body scroll when open", () => {
      expect(menu).toContain("overflow");
      expect(menu).toContain("hidden");
    });

    it("has CSS transition for animation", () => {
      expect(menu).toContain("transition");
      expect(menu).toContain("duration-150");
    });

    it("has touch targets >= 44px", () => {
      expect(menu).toContain("min-h-[44px]");
    });

    it("accepts isOpen and onClose props", () => {
      expect(menu).toContain("isOpen");
      expect(menu).toContain("onClose");
    });

    it("has aria-current page on active link", () => {
      expect(menu).toContain('aria-current');
      expect(menu).toContain('"page"');
    });

    it("uses named export, not default", () => {
      expect(menu).toContain("export function MobileMenu");
      expect(menu).not.toMatch(/export\s+default/);
    });

    it("uses Link from @/i18n/navigation", () => {
      expect(menu).toContain("@/i18n/navigation");
      expect(menu).toContain("Link");
    });

    it("does not use next/link or next/navigation directly", () => {
      expect(menu).not.toContain('from "next/link"');
      expect(menu).not.toContain("from 'next/link'");
      expect(menu).not.toContain('from "next/navigation"');
      expect(menu).not.toContain("from 'next/navigation'");
    });
  });

  // 8.8 — Review fix verifications
  describe("review fix: navLinks shared constant", () => {
    it("nav-links.ts exists as shared module", () => {
      expect(
        fs.existsSync(path.join(SRC, "components/layout/nav-links.ts"))
      ).toBe(true);
    });

    it("mobile-menu.tsx imports from nav-links", () => {
      const menu = fs.readFileSync(
        path.join(SRC, "components/layout/mobile-menu.tsx"),
        "utf-8"
      );
      expect(menu).toContain("./nav-links");
      expect(menu).not.toMatch(/const navLinks\s*=/);
    });
  });

  describe("review fix: mobile menu aria-hidden when closed", () => {
    it("mobile menu has aria-hidden attribute", () => {
      const menu = fs.readFileSync(
        path.join(SRC, "components/layout/mobile-menu.tsx"),
        "utf-8"
      );
      expect(menu).toContain("aria-hidden");
    });

    it("mobile menu uses tabIndex for focusable elements", () => {
      const menu = fs.readFileSync(
        path.join(SRC, "components/layout/mobile-menu.tsx"),
        "utf-8"
      );
      expect(menu).toContain("tabIndex");
    });
  });

  describe("review fix: focus restoration", () => {
    it("mobile menu accepts triggerRef prop", () => {
      const menu = fs.readFileSync(
        path.join(SRC, "components/layout/mobile-menu.tsx"),
        "utf-8"
      );
      expect(menu).toContain("triggerRef");
    });

    it("navbar passes hamburger ref to mobile menu", () => {
      const navbar = fs.readFileSync(
        path.join(SRC, "components/layout/navbar.tsx"),
        "utf-8"
      );
      expect(navbar).toContain("hamburgerRef");
      expect(navbar).toContain("triggerRef");
    });
  });

  describe("review fix: isActive segment boundary", () => {
    it("navbar uses segment-boundary check for active links", () => {
      const navbar = fs.readFileSync(
        path.join(SRC, "components/layout/navbar.tsx"),
        "utf-8"
      );
      expect(navbar).toContain('href + "/"');
    });

    it("mobile menu uses segment-boundary check for active links", () => {
      const menu = fs.readFileSync(
        path.join(SRC, "components/layout/mobile-menu.tsx"),
        "utf-8"
      );
      expect(menu).toContain('href + "/"');
    });
  });

  describe("review fix: mobile menu transition includes transform", () => {
    it("mobile menu transitions both opacity and transform", () => {
      const menu = fs.readFileSync(
        path.join(SRC, "components/layout/mobile-menu.tsx"),
        "utf-8"
      );
      expect(menu).toContain("transition-[opacity,transform]");
      expect(menu).toContain("translate-y");
    });
  });

  // 8.9 — No forbidden patterns
  describe("no forbidden patterns in any component", () => {
    const components = [
      "src/components/layout/navbar.tsx",
      "src/components/layout/mobile-menu.tsx",
      "src/components/layout/language-toggle.tsx",
    ];

    it.each(components)("%s does not import any CSS modules", (filePath) => {
      const content = fs.readFileSync(path.join(ROOT, filePath), "utf-8");
      expect(content).not.toContain(".module.css");
      expect(content).not.toContain("styled-components");
    });

    it.each(components)(
      "%s does not import icon libraries",
      (filePath) => {
        const content = fs.readFileSync(path.join(ROOT, filePath), "utf-8");
        expect(content).not.toContain("lucide-react");
        expect(content).not.toContain("heroicons");
        expect(content).not.toContain("react-icons");
      }
    );

    it.each(components)(
      "%s does not import animation libraries",
      (filePath) => {
        const content = fs.readFileSync(path.join(ROOT, filePath), "utf-8");
        expect(content).not.toContain("framer-motion");
        expect(content).not.toContain("react-spring");
      }
    );

    it.each(components)(
      "%s does not use export default",
      (filePath) => {
        const content = fs.readFileSync(path.join(ROOT, filePath), "utf-8");
        expect(content).not.toMatch(/export\s+default/);
      }
    );
  });
});
