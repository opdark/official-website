import { test, expect } from "@playwright/test";

test.describe("Story 2.0: Navbar — French text overflow", () => {
  test("FR desktop (1280px): all nav links visible, no overflow", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/fr");

    const nav = page.locator("nav[aria-label]").first();
    const navBox = await nav.boundingBox();
    expect(navBox).not.toBeNull();

    // All French nav links should be visible
    const links = [
      "Accueil",
      "À propos",
      "Services",
      "Recruter nos ingénieurs",
      "Construire avec nous",
      "Contact",
    ];
    for (const label of links) {
      const link = nav.locator(`a:has-text("${label}")`);
      await expect(link).toBeVisible();
      const linkBox = await link.boundingBox();
      // Link must not overflow outside the nav container
      expect(linkBox!.x + linkBox!.width).toBeLessThanOrEqual(
        navBox!.x + navBox!.width + 1
      );
    }
  });

  test("FR desktop: CTA button visible and not clipped", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/fr");

    const cta = page.locator(
      'nav a:has-text("Dites-nous ce que vous construisez")'
    );
    await expect(cta).toBeVisible();
    const ctaBox = await cta.boundingBox();
    expect(ctaBox).not.toBeNull();
    // CTA should not be cut off
    expect(ctaBox!.width).toBeGreaterThan(100);
  });

  test("desktop nav is hidden below xl breakpoint (1280px)", async ({
    page,
  }) => {
    // At 1024px (lg), desktop nav should be hidden — breakpoint is xl
    await page.setViewportSize({ width: 1024, height: 720 });
    await page.goto("/en");

    const desktopNav = page.locator("header nav > div.hidden");
    // The div has class "hidden xl:flex" — at 1024px it should not be visible
    await expect(desktopNav).toBeHidden();

    // Hamburger should be visible instead
    const hamburger = page.locator('button[aria-label="Open menu"]');
    await expect(hamburger).toBeVisible();
  });

  test("EN desktop (1280px): all nav links visible", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    const nav = page.locator("nav[aria-label]").first();
    const links = [
      "Home",
      "About",
      "Services",
      "Hire Our Engineers",
      "Build With Us",
      "Contact",
    ];
    for (const label of links) {
      await expect(nav.locator(`a:has-text("${label}")`)).toBeVisible();
    }
  });

  test("FR mobile: hamburger menu shows all French links", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/fr");

    // Open mobile menu
    const hamburger = page.locator('button[aria-label="Ouvrir le menu"]');
    await expect(hamburger).toBeVisible();
    await hamburger.click();

    // Mobile menu dialog should appear
    const menu = page.locator('div[role="dialog"]');
    await expect(menu).toBeVisible();

    // All French links in mobile menu
    const links = [
      "Accueil",
      "À propos",
      "Services",
      "Recruter nos ingénieurs",
      "Construire avec nous",
      "Contact",
    ];
    for (const label of links) {
      await expect(menu.locator(`a:has-text("${label}")`)).toBeVisible();
    }

    // CTA button in mobile menu
    const mobileCta = menu.locator(
      'a:has-text("Dites-nous ce que vous construisez")'
    );
    await expect(mobileCta).toBeVisible();
  });
});

test.describe("Story 2.0: Footer cross mark pattern", () => {
  test("footer cross mark pattern has 3% opacity", async ({ page }) => {
    await page.goto("/en");

    const pattern = page.locator(
      "footer > div[aria-hidden='true']"
    );
    await expect(pattern).toBeAttached();
    const opacity = await pattern.evaluate(
      (el) => getComputedStyle(el).opacity
    );
    expect(parseFloat(opacity)).toBeCloseTo(0.03, 2);
  });

  test("footer text is readable on EN", async ({ page }) => {
    await page.goto("/en");

    const footer = page.locator("footer");
    await expect(footer).toBeVisible();

    // Key text elements should be visible
    await expect(footer.locator('text="Contact"').first()).toBeVisible();
    await expect(footer.locator("text=info@opdark.com")).toBeVisible();
    await expect(footer.locator("text=All rights reserved")).toBeVisible();
  });

  test("footer text is readable on FR", async ({ page }) => {
    await page.goto("/fr");

    const footer = page.locator("footer");
    await expect(footer).toBeVisible();

    await expect(footer.locator("text=Contact").first()).toBeVisible();
    await expect(footer.locator("text=info@opdark.com")).toBeVisible();
    await expect(footer.locator("text=Tous droits réservés")).toBeVisible();
  });
});

test.describe("Story 2.0: CTA button padding", () => {
  test("navbar CTA has tighter padding (px-5 py-2.5)", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    const cta = page.locator(
      'nav a:has-text("Tell Us What You\'re Building")'
    );
    await expect(cta).toBeVisible();
    const box = await cta.boundingBox();
    expect(box).not.toBeNull();

    // With px-5 py-2.5, the button should be more compact than px-6 py-3
    // py-2.5 = 10px top + 10px bottom + line-height ~20px = ~40-48px height
    // min-h-[44px] ensures at least 44px
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeLessThan(60); // should not be as tall as old py-3
  });

  test("mobile CTA has tighter padding", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/en");

    // Open mobile menu
    await page.locator('button[aria-label="Open menu"]').click();
    const menu = page.locator('div[role="dialog"]');
    await expect(menu).toBeVisible();

    const mobileCta = menu.locator(
      'a:has-text("Tell Us What You\'re Building")'
    );
    await expect(mobileCta).toBeVisible();
    const box = await mobileCta.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.height).toBeLessThan(60);
  });

  test("all CTA buttons meet 44px touch target", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    // Navbar CTA
    const navCta = page.locator(
      'nav a:has-text("Tell Us What You\'re Building")'
    );
    const navBox = await navCta.boundingBox();
    expect(navBox!.height).toBeGreaterThanOrEqual(44);

    // Hero CTAs
    const heroCtas = page.locator(
      "section[aria-labelledby='hero-heading'] a"
    );
    for (let i = 0; i < (await heroCtas.count()); i++) {
      const box = await heroCtas.nth(i).boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });
});

test.describe("Story 2.0: Cross-page French layout", () => {
  const frPages = [
    { path: "/fr", name: "Homepage" },
    { path: "/fr/about", name: "About" },
    { path: "/fr/services", name: "Services" },
    { path: "/fr/hire-our-engineers", name: "Hire" },
    { path: "/fr/build-with-us", name: "Build With Us" },
    { path: "/fr/contact", name: "Contact" },
  ];

  for (const { path, name } of frPages) {
    test(`${name} (${path}): no horizontal overflow`, async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.goto(path);

      // Page body should not have horizontal scrollbar
      const hasOverflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      expect(hasOverflow).toBe(false);
    });
  }
});
