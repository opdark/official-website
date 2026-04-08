import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../..");
const SRC = path.join(ROOT, "src");
const MESSAGES = path.join(SRC, "messages");

describe("Task 7: i18n Routing Infrastructure", () => {
  // 7.1 — i18n config files exist
  describe("i18n config files exist", () => {
    const files = [
      "src/i18n/routing.ts",
      "src/i18n/request.ts",
      "src/i18n/navigation.ts",
      "src/proxy.ts",
    ];

    it.each(files)("%s exists", (filePath) => {
      expect(fs.existsSync(path.join(ROOT, filePath))).toBe(true);
    });
  });

  // 7.2 — proxy.ts exports config with correct matcher
  describe("proxy.ts configuration", () => {
    it("exports config with matcher pattern", () => {
      const proxy = fs.readFileSync(path.join(SRC, "proxy.ts"), "utf-8");
      expect(proxy).toContain("export const config");
      expect(proxy).toContain("matcher");
    });

    it("matcher excludes api, _next, _vercel, and static files", () => {
      const proxy = fs.readFileSync(path.join(SRC, "proxy.ts"), "utf-8");
      expect(proxy).toContain("api");
      expect(proxy).toContain("_next");
      expect(proxy).toContain("_vercel");
      expect(proxy).toMatch(/\.\.\*/);
    });

    it("uses createMiddleware from next-intl/middleware", () => {
      const proxy = fs.readFileSync(path.join(SRC, "proxy.ts"), "utf-8");
      expect(proxy).toContain("createMiddleware");
      expect(proxy).toContain("next-intl/middleware");
    });

    it("imports routing configuration", () => {
      const proxy = fs.readFileSync(path.join(SRC, "proxy.ts"), "utf-8");
      expect(proxy).toContain("routing");
    });
  });

  // 7.3 — routing.ts defines correct config
  describe("routing.ts configuration", () => {
    it("defines locales as en and fr", () => {
      const routing = fs.readFileSync(
        path.join(SRC, "i18n/routing.ts"),
        "utf-8"
      );
      expect(routing).toContain('"en"');
      expect(routing).toContain('"fr"');
    });

    it("sets defaultLocale to en", () => {
      const routing = fs.readFileSync(
        path.join(SRC, "i18n/routing.ts"),
        "utf-8"
      );
      expect(routing).toMatch(/defaultLocale:\s*["']en["']/);
    });

    it('uses localePrefix as-needed', () => {
      const routing = fs.readFileSync(
        path.join(SRC, "i18n/routing.ts"),
        "utf-8"
      );
      expect(routing).toMatch(/localePrefix:\s*["']as-needed["']/);
    });

    it("disables localeDetection", () => {
      const routing = fs.readFileSync(
        path.join(SRC, "i18n/routing.ts"),
        "utf-8"
      );
      expect(routing).toMatch(/localeDetection:\s*false/);
    });

    it("uses defineRouting from next-intl/routing", () => {
      const routing = fs.readFileSync(
        path.join(SRC, "i18n/routing.ts"),
        "utf-8"
      );
      expect(routing).toContain("defineRouting");
      expect(routing).toContain("next-intl/routing");
    });
  });

  // 7.4 — locale layout sets <html lang> dynamically
  describe("locale layout sets html lang dynamically", () => {
    it("uses locale variable for html lang attribute", () => {
      const layout = fs.readFileSync(
        path.join(SRC, "app/[locale]/layout.tsx"),
        "utf-8"
      );
      expect(layout).toMatch(/lang=\{locale\}/);
    });

    it("awaits params to get locale", () => {
      const layout = fs.readFileSync(
        path.join(SRC, "app/[locale]/layout.tsx"),
        "utf-8"
      );
      expect(layout).toContain("await params");
    });

    it("calls setRequestLocale for SSG", () => {
      const layout = fs.readFileSync(
        path.join(SRC, "app/[locale]/layout.tsx"),
        "utf-8"
      );
      expect(layout).toContain("setRequestLocale");
    });

    it("wraps children in NextIntlClientProvider", () => {
      const layout = fs.readFileSync(
        path.join(SRC, "app/[locale]/layout.tsx"),
        "utf-8"
      );
      expect(layout).toContain("NextIntlClientProvider");
    });

    it("validates locale with hasLocale and calls notFound for invalid", () => {
      const layout = fs.readFileSync(
        path.join(SRC, "app/[locale]/layout.tsx"),
        "utf-8"
      );
      expect(layout).toContain("hasLocale");
      expect(layout).toContain("notFound");
    });
  });

  // 7.5 — generateStaticParams returns both locales
  describe("generateStaticParams", () => {
    it("locale layout exports generateStaticParams", () => {
      const layout = fs.readFileSync(
        path.join(SRC, "app/[locale]/layout.tsx"),
        "utf-8"
      );
      expect(layout).toContain("export function generateStaticParams");
    });

    it("generateStaticParams references routing.locales", () => {
      const layout = fs.readFileSync(
        path.join(SRC, "app/[locale]/layout.tsx"),
        "utf-8"
      );
      expect(layout).toContain("routing.locales");
    });
  });

  // 7.6 — en.json and fr.json have test key
  describe("locale files have test key", () => {
    it('en.json has test.greeting = "Hello"', () => {
      const en = JSON.parse(
        fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8")
      );
      expect(en.test).toBeDefined();
      expect(en.test.greeting).toBe("Hello");
    });

    it('fr.json has test.greeting = "Bonjour"', () => {
      const fr = JSON.parse(
        fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8")
      );
      expect(fr.test).toBeDefined();
      expect(fr.test.greeting).toBe("Bonjour");
    });

    it("both locale files have metadata.title", () => {
      const en = JSON.parse(
        fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8")
      );
      const fr = JSON.parse(
        fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8")
      );
      expect(en.metadata.title).toBeDefined();
      expect(fr.metadata.title).toBeDefined();
    });
  });

  // 7.7 & 7.8 — build and lint tested via npm scripts (run separately)

  // Additional: root layout is passthrough
  describe("root layout is passthrough", () => {
    it("root layout does not contain <html> or <body>", () => {
      const layout = fs.readFileSync(
        path.join(SRC, "app/layout.tsx"),
        "utf-8"
      );
      expect(layout).not.toContain("<html");
      expect(layout).not.toContain("<body");
    });

    it("root layout does not import from @/messages", () => {
      const layout = fs.readFileSync(
        path.join(SRC, "app/layout.tsx"),
        "utf-8"
      );
      expect(layout).not.toContain("@/messages");
    });
  });

  // All pages use useTranslations
  describe("all pages use next-intl", () => {
    const pages = [
      "app/[locale]/page.tsx",
      "app/[locale]/about/page.tsx",
      "app/[locale]/services/page.tsx",
      "app/[locale]/hire-our-engineers/page.tsx",
      "app/[locale]/build-with-us/page.tsx",
      "app/[locale]/contact/page.tsx",
    ];

    const pagesWithDirectTranslations = pages.filter(
      (p) => p !== "app/[locale]/page.tsx"
    );

    it.each(pagesWithDirectTranslations)(
      "%s uses useTranslations",
      (pagePath) => {
        const content = fs.readFileSync(path.join(SRC, pagePath), "utf-8");
        expect(content).toContain("useTranslations");
      }
    );

    it("homepage delegates translations to section components", () => {
      const content = fs.readFileSync(
        path.join(SRC, "app/[locale]/page.tsx"),
        "utf-8"
      );
      expect(content).toContain("HeroSection");
    });

    it.each(pages)("%s calls setRequestLocale", (pagePath) => {
      const content = fs.readFileSync(path.join(SRC, pagePath), "utf-8");
      expect(content).toContain("setRequestLocale");
    });

    it.each(pages)("%s accepts params prop", (pagePath) => {
      const content = fs.readFileSync(path.join(SRC, pagePath), "utf-8");
      expect(content).toContain("params");
    });

    it.each(pages)(
      "%s does not import directly from @/messages",
      (pagePath) => {
        const content = fs.readFileSync(path.join(SRC, pagePath), "utf-8");
        expect(content).not.toContain("@/messages/en.json");
      }
    );
  });

  // next.config.ts uses next-intl plugin
  describe("next.config.ts", () => {
    it("wraps config with createNextIntlPlugin", () => {
      const config = fs.readFileSync(
        path.join(ROOT, "next.config.ts"),
        "utf-8"
      );
      expect(config).toContain("createNextIntlPlugin");
      expect(config).toContain("next-intl/plugin");
      expect(config).toContain("withNextIntl");
    });
  });

  // navigation.ts exports
  describe("navigation.ts", () => {
    it("creates navigation utilities from routing", () => {
      const nav = fs.readFileSync(
        path.join(SRC, "i18n/navigation.ts"),
        "utf-8"
      );
      expect(nav).toContain("createNavigation");
      expect(nav).toContain("Link");
      expect(nav).toContain("usePathname");
      expect(nav).toContain("useRouter");
    });
  });
});
