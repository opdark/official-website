import { test, expect } from "@playwright/test";

test.describe("Hero Section — English", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/en");
  });

  test("renders heading, subheading, and 3 CTAs", async ({ page }) => {
    const hero = page.locator("section[aria-labelledby='hero-heading']");
    await expect(hero).toBeVisible();

    const heading = hero.locator("h1#hero-heading");
    await expect(heading).toBeVisible();
    await expect(heading).toHaveText("Experts of the Digital World");

    const subheading = hero.locator("p").first();
    await expect(subheading).toBeVisible();
    await expect(subheading).toContainText("co-build products");

    const ctas = hero.locator("a");
    await expect(ctas).toHaveCount(3);
  });

  test("CTA links point to correct pages", async ({ page }) => {
    const hero = page.locator("section[aria-labelledby='hero-heading']");

    // Default locale (EN) has no prefix — hrefs are /services, /hire-our-engineers, /build-with-us
    const servicesLink = hero.locator('a:has-text("See Our Services")');
    await expect(servicesLink).toHaveAttribute("href", /\/services/);

    const hireLink = hero.locator('a:has-text("Hire Our Engineers")');
    await expect(hireLink).toHaveAttribute("href", /\/hire-our-engineers/);

    const buildLink = hero.locator('a:has-text("Build With Us")');
    await expect(buildLink).toHaveAttribute("href", /\/build-with-us/);
  });

  test("hero has navy background", async ({ page }) => {
    const hero = page.locator("section[aria-labelledby='hero-heading']");
    const bgColor = await hero.evaluate(
      (el) => getComputedStyle(el).backgroundColor
    );
    // #062A65 = rgb(6, 42, 101)
    expect(bgColor).toBe("rgb(6, 42, 101)");
  });

  test("heading is white text", async ({ page }) => {
    const heading = page.locator("h1#hero-heading");
    const color = await heading.evaluate((el) => getComputedStyle(el).color);
    // white = rgb(255, 255, 255)
    expect(color).toBe("rgb(255, 255, 255)");
  });

  test("pixel cross mark pattern is present and decorative", async ({
    page,
  }) => {
    const pattern = page.locator(
      "section[aria-labelledby='hero-heading'] > div[aria-hidden='true']"
    );
    await expect(pattern).toBeVisible();
    const opacity = await pattern.evaluate(
      (el) => getComputedStyle(el).opacity
    );
    expect(parseFloat(opacity)).toBeCloseTo(0.05, 1);
  });

  test("no nested main landmarks", async ({ page }) => {
    const mainElements = page.locator("main");
    await expect(mainElements).toHaveCount(1);
  });

  test("single h1 on page", async ({ page }) => {
    const h1Elements = page.locator("h1");
    await expect(h1Elements).toHaveCount(1);
  });

  test("CTA buttons meet 44px minimum touch target", async ({ page }) => {
    const hero = page.locator("section[aria-labelledby='hero-heading']");
    const ctas = hero.locator("a");

    for (let i = 0; i < (await ctas.count()); i++) {
      const box = await ctas.nth(i).boundingBox();
      expect(box).not.toBeNull();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });
});

test.describe("Hero Section — French", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/fr");
  });

  test("renders French heading and CTAs", async ({ page }) => {
    const heading = page.locator("h1#hero-heading");
    await expect(heading).toHaveText("Experts du Monde Numérique");

    const hero = page.locator("section[aria-labelledby='hero-heading']");
    await expect(
      hero.locator('a:has-text("Voir nos services")')
    ).toBeVisible();
    await expect(
      hero.locator('a:has-text("Recruter nos ingénieurs")')
    ).toBeVisible();
    await expect(
      hero.locator('a:has-text("Construire avec nous")')
    ).toBeVisible();
  });

  test("French CTA links point to correct pages", async ({ page }) => {
    const hero = page.locator("section[aria-labelledby='hero-heading']");

    const servicesLink = hero.locator('a:has-text("Voir nos services")');
    await expect(servicesLink).toHaveAttribute("href", /\/fr\/services/);

    const hireLink = hero.locator('a:has-text("Recruter nos ingénieurs")');
    await expect(hireLink).toHaveAttribute("href", /\/fr\/hire-our-engineers/);

    const buildLink = hero.locator('a:has-text("Construire avec nous")');
    await expect(buildLink).toHaveAttribute("href", /\/fr\/build-with-us/);
  });

  test("French text does not overflow hero section", async ({ page }) => {
    const hero = page.locator("section[aria-labelledby='hero-heading']");
    const heroBox = await hero.boundingBox();
    expect(heroBox).not.toBeNull();

    const subheading = hero.locator("p").first();
    const subBox = await subheading.boundingBox();
    expect(subBox).not.toBeNull();

    // Subheading should be fully within hero width
    expect(subBox!.x).toBeGreaterThanOrEqual(heroBox!.x);
    expect(subBox!.x + subBox!.width).toBeLessThanOrEqual(
      heroBox!.x + heroBox!.width + 1
    );
  });
});

test.describe("Hero Section — Responsive", () => {
  test("mobile: CTAs stack vertically", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Viewport test on Chromium only");
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/en");

    const hero = page.locator("section[aria-labelledby='hero-heading']");
    const ctas = hero.locator("a");

    const boxes = [];
    for (let i = 0; i < (await ctas.count()); i++) {
      boxes.push(await ctas.nth(i).boundingBox());
    }

    // Each CTA should be below the previous one (stacked)
    for (let i = 1; i < boxes.length; i++) {
      expect(boxes[i]!.y).toBeGreaterThan(boxes[i - 1]!.y);
    }
  });

  test("desktop: CTAs in a row", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Viewport test on Chromium only");
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/en");

    const hero = page.locator("section[aria-labelledby='hero-heading']");
    const ctas = hero.locator("a");

    const boxes = [];
    for (let i = 0; i < (await ctas.count()); i++) {
      boxes.push(await ctas.nth(i).boundingBox());
    }

    // CTAs should be roughly on the same Y (horizontal row)
    const yTolerance = 5;
    expect(Math.abs(boxes[0]!.y - boxes[1]!.y)).toBeLessThan(yTolerance);
    expect(Math.abs(boxes[1]!.y - boxes[2]!.y)).toBeLessThan(yTolerance);
  });

  test("mobile: CTAs are full width", async ({ page, browserName }) => {
    test.skip(browserName !== "chromium", "Viewport test on Chromium only");
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/en");

    const hero = page.locator("section[aria-labelledby='hero-heading']");
    const heroBox = await hero.boundingBox();
    const cta = hero.locator("a").first();
    const ctaBox = await cta.boundingBox();

    // CTA should take most of the hero width (accounting for padding)
    expect(ctaBox!.width).toBeGreaterThan(heroBox!.width * 0.7);
  });
});
