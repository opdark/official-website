import { describe, it, expect } from "vitest";
import fs from "fs";
import path from "path";

const ROOT = path.resolve(__dirname, "../..");
const SRC = path.join(ROOT, "src");
const COMPONENTS_UI = path.join(SRC, "components/ui");
const MESSAGES = path.join(SRC, "messages");

describe("Story 1.5: Shared UI Components", () => {
  // --- File existence (5.1-5.3) ---
  describe("UI component files exist", () => {
    it("src/components/ui/button.tsx exists", () => {
      expect(fs.existsSync(path.join(COMPONENTS_UI, "button.tsx"))).toBe(true);
    });

    it("src/components/ui/section-container.tsx exists", () => {
      expect(
        fs.existsSync(path.join(COMPONENTS_UI, "section-container.tsx"))
      ).toBe(true);
    });

    it("src/components/ui/heading-block.tsx exists", () => {
      expect(
        fs.existsSync(path.join(COMPONENTS_UI, "heading-block.tsx"))
      ).toBe(true);
    });
  });

  // --- Named exports, no defaults (5.4) ---
  describe("button component structure", () => {
    const button = fs.readFileSync(
      path.join(COMPONENTS_UI, "button.tsx"),
      "utf-8"
    );

    it("uses named export Button", () => {
      expect(button).toContain("export function Button");
    });

    it("does not use export default", () => {
      expect(button).not.toMatch(/export\s+default/);
    });
  });

  describe("section-container component structure", () => {
    const component = fs.readFileSync(
      path.join(COMPONENTS_UI, "section-container.tsx"),
      "utf-8"
    );

    it("uses named export SectionContainer", () => {
      expect(component).toContain("export function SectionContainer");
    });

    it("does not use export default", () => {
      expect(component).not.toMatch(/export\s+default/);
    });
  });

  describe("heading-block component structure", () => {
    const component = fs.readFileSync(
      path.join(COMPONENTS_UI, "heading-block.tsx"),
      "utf-8"
    );

    it("uses named export HeadingBlock", () => {
      expect(component).toContain("export function HeadingBlock");
    });

    it("does not use export default", () => {
      expect(component).not.toMatch(/export\s+default/);
    });
  });

  // --- No forbidden imports (5.5-5.7) ---
  describe("no CSS modules or component libraries", () => {
    const button = fs.readFileSync(
      path.join(COMPONENTS_UI, "button.tsx"),
      "utf-8"
    );
    const sectionContainer = fs.readFileSync(
      path.join(COMPONENTS_UI, "section-container.tsx"),
      "utf-8"
    );
    const headingBlock = fs.readFileSync(
      path.join(COMPONENTS_UI, "heading-block.tsx"),
      "utf-8"
    );

    const allComponents = [button, sectionContainer, headingBlock];

    it("no CSS modules import", () => {
      allComponents.forEach((file) => {
        expect(file).not.toMatch(/\.module\.css/);
        expect(file).not.toMatch(/styled-components/);
        expect(file).not.toMatch(/css-in-js/);
      });
    });

    it("no component library imports (shadcn, radix, headless-ui, material-ui)", () => {
      const forbidden = [
        "shadcn",
        "radix-ui",
        "headless-ui",
        "@mui/material",
      ];
      allComponents.forEach((file) => {
        forbidden.forEach((lib) => {
          expect(file).not.toContain(lib);
        });
      });
    });

    it("no icon library imports (lucide, heroicons, fontawesome)", () => {
      const forbidden = ["lucide-react", "heroicons", "fontawesome"];
      allComponents.forEach((file) => {
        forbidden.forEach((lib) => {
          expect(file).not.toContain(lib);
        });
      });
    });
  });

  // --- Touch target verification (5.8) ---
  describe("button touch target", () => {
    const button = fs.readFileSync(
      path.join(COMPONENTS_UI, "button.tsx"),
      "utf-8"
    );

    it("contains min-h-[44px] touch target", () => {
      expect(button).toContain("min-h-[44px]");
    });
  });

  // --- Locale keys (5.9) ---
  describe("locale keys exist", () => {
    const en = JSON.parse(fs.readFileSync(path.join(MESSAGES, "en.json"), "utf-8"));
    const fr = JSON.parse(fs.readFileSync(path.join(MESSAGES, "fr.json"), "utf-8"));

    it("ui.loading exists in en.json", () => {
      expect(en.ui?.loading).toBeDefined();
      expect(typeof en.ui.loading).toBe("string");
    });

    it("ui.loading exists in fr.json", () => {
      expect(fr.ui?.loading).toBeDefined();
      expect(typeof fr.ui.loading).toBe("string");
    });
  });


  // --- Functional behavior (5.12-5.19) ---
  describe("functional behavior", () => {
    const button = fs.readFileSync(
      path.join(COMPONENTS_UI, "button.tsx"),
      "utf-8"
    );

    it("button with href prop renders Link element (5.12)", () => {
      expect(button).toContain("if (href)");
      expect(button).toContain("<Link");
      expect(button).toContain('href={href}');
    });

    it("button with loading={true} contains inline SVG with animate-spin (5.13)", () => {
      expect(button).toContain("animate-spin");
      expect(button).toContain("<svg");
      expect(button).toContain("{loading &&");
    });

    it("button with loading={true} has aria-busy and aria-label (5.14)", () => {
      expect(button).toContain("aria-busy={loading}");
      expect(button).toContain("aria-label=");
      expect(button).toContain("loadingLabel");
    });

    const sectionContainer = fs.readFileSync(
      path.join(COMPONENTS_UI, "section-container.tsx"),
      "utf-8"
    );

    it("SectionContainer with background=default contains bg-frost-white (5.15)", () => {
      expect(sectionContainer).toContain("bg-frost-white");
      expect(sectionContainer).toContain('background = "default"');
    });

    it("SectionContainer with background=tinted contains bg-section-tint (5.16)", () => {
      expect(sectionContainer).toContain("bg-section-tint");
      expect(sectionContainer).toContain('tinted');
    });

    it("SectionContainer with background=navy contains bg-opdark-navy and text-white (5.17)", () => {
      expect(sectionContainer).toContain("bg-opdark-navy");
      expect(sectionContainer).toContain("text-white");
      expect(sectionContainer).toContain('navy');
    });

    const headingBlock = fs.readFileSync(
      path.join(COMPONENTS_UI, "heading-block.tsx"),
      "utf-8"
    );

    it("HeadingBlock renders correct h1-h4 tag based on level prop (5.18)", () => {
      expect(headingBlock).toContain("headingTagMap");
      expect(headingBlock).toContain('"h1"');
      expect(headingBlock).toContain('"h2"');
      expect(headingBlock).toContain('"h3"');
      expect(headingBlock).toContain('"h4"');
      expect(headingBlock).toContain("level");
    });

    it("HeadingBlock subtitle contains text-warm-grey and font-body (5.19)", () => {
      expect(headingBlock).toContain("text-warm-grey");
      expect(headingBlock).toContain("font-body");
      expect(headingBlock).toContain("subtitle &&");
    });
  });
});
