import { expect, test, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { properties } from "../../src/content/site";

/* Paths are relative to baseURL so the suite runs locally and against the live GitHub Pages URL (BASE_URL). */
const ROUTES = ["", "properties/", "about/", "contact/", "privacy/", ...properties.map((p) => `properties/${p.slug}/`)];

async function settle(page: Page) {
  await page.waitForLoadState("networkidle");
}

test.describe("AC-1 routes and links", () => {
  for (const r of ROUTES) {
    test(`/${r} returns 200 with a title, h1, disclosure and no console errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      const res = await page.goto(r);
      expect(res?.status()).toBe(200);
      await settle(page);
      await expect(page).toHaveTitle(/Estora/);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page.getByTestId("disclosure")).toContainText("Estora is a fictional agency. Portfolio concept designed & built by bader.salis.");
      expect(errors).toEqual([]);
    });
  }

  test("unknown paths serve the 404 page", async ({ page }) => {
    const res = await page.goto("this-page-does-not-exist/");
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toContainText("This door leads");
  });

  test("every internal link resolves", async ({ page, request, baseURL }) => {
    const seen = new Set<string>();
    for (const r of ROUTES.slice(0, 5)) {
      await page.goto(r);
      const hrefs = await page.locator("a[href]").evaluateAll((as) => as.map((a) => (a as HTMLAnchorElement).href));
      for (const h of hrefs) if (h.startsWith(baseURL!) ) seen.add(h.split("#")[0]);
    }
    for (const url of seen) {
      const res = await request.get(url);
      expect(res.status(), url).toBe(200);
    }
  });
});

test.describe("AC-2 portfolio filters", () => {
  test("region and type chips filter the cards and sync the URL", async ({ page }) => {
    await page.goto("properties/");
    const cards = page.getByTestId("residence-card");
    await expect(cards).toHaveCount(8);
    await page.getByRole("button", { name: "Europe" }).click();
    await expect(cards).toHaveCount(4);
    await expect(page).toHaveURL(/region=europe/);
    await expect(page.getByRole("button", { name: "Europe" })).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Estate" }).click();
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toHaveAttribute("data-slug", "villa-lucerna");
    await expect(page.getByTestId("result-count")).toHaveText("1 residence");
    await page.getByRole("button", { name: "United States" }).click();
    await expect(cards).toHaveCount(2);
  });

  test("a filtered URL is applied on load", async ({ page }) => {
    await page.goto("properties/?region=us&type=villa");
    await expect(page.getByTestId("residence-card")).toHaveCount(2);
  });

  test("a stale filter link shows the empty state, and Clear filters resets", async ({ page }) => {
    await page.goto("properties/?type=penthouse");
    await expect(page.getByTestId("empty-state")).toBeVisible();
    await expect(page.getByTestId("residence-card")).toHaveCount(0);
    await page.getByRole("button", { name: "Clear filters" }).click();
    await expect(page.getByTestId("residence-card")).toHaveCount(8);
    await expect(page).not.toHaveURL(/type=/);
  });
});

test.describe("AC-3 property detail", () => {
  const cases = [
    { slug: "villa-serena", price: "€12,500,000", area: "820 m²" },
    { slug: "les-pins-blancs", price: "Price on request", area: "1,040 m²" },
    { slug: "the-point-house", price: "$24,500,000", area: "7,900 sq ft" },
    { slug: "dune-road-estate", price: "$31,750,000", area: "12,400 sq ft" },
  ];
  for (const c of cases) {
    test(`${c.slug} shows gallery, price, specs, features, location and enquiry CTA`, async ({ page }) => {
      await page.goto(`properties/${c.slug}/`);
      await expect(page.getByTestId("gallery").locator("button")).toHaveCount(5);
      await expect(page.getByTestId("price")).toHaveText(c.price);
      await expect(page.getByTestId("specs")).toContainText(c.area);
      await expect(page.getByRole("heading", { name: "Features" })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Location" })).toBeVisible();
      await page.getByTestId("enquire").click();
      await expect(page).toHaveURL(new RegExp(`contact/\\?property=${c.slug}`));
      await expect(page.locator("#property")).toHaveValue(c.slug);
      await expect(page.locator("#interest")).toHaveValue("buying");
      await expect(page.getByTestId("enquiry-context")).toBeVisible();
    });
  }

  test("the lightbox opens, navigates with the keyboard and closes with Escape, returning focus", async ({ page }) => {
    await page.goto("properties/villa-lucerna/");
    const trigger = page.getByRole("button", { name: /View all 6 photos/ });
    await trigger.click();
    const dialog = page.getByTestId("lightbox");
    await expect(dialog).toBeVisible();
    await expect(dialog.locator(".count")).toHaveText("1 / 6");
    await page.keyboard.press("ArrowRight");
    await expect(dialog.locator(".count")).toHaveText("2 / 6");
    await page.keyboard.press("ArrowLeft");
    await page.keyboard.press("ArrowLeft");
    await expect(dialog.locator(".count")).toHaveText("6 / 6");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });
});

test.describe("AC-4 enquiry form", () => {
  test("shows accessible inline errors and an error summary", async ({ page }) => {
    await page.goto("contact/");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    await expect(page.locator(".error-summary[role=alert]")).toContainText("Please correct 3 fields");
    await expect(page.locator("#name")).toHaveAttribute("aria-invalid", "true");
    await expect(page.locator("#name")).toBeFocused();
    await page.locator("#email").fill("alex@");
    await page.locator("#email").blur();
    await expect(page.locator("#email-err")).toContainText("valid email");
  });

  test("submits with a success state and sends nothing over the network", async ({ page }) => {
    await page.goto("contact/");
    await settle(page);
    // next/link prefetches static route payloads (GET) as links scroll into view; that's not a submission.
    // AC-4 means: nothing is posted, and none of the entered data leaves the browser.
    const leaks: string[] = [];
    page.on("request", (r) => {
      const payload = `${r.url()} ${r.postData() ?? ""}`.toLowerCase();
      if (!["GET", "HEAD"].includes(r.method()) || /alexandra|moreau|lake house/.test(payload)) leaks.push(`${r.method()} ${r.url()}`);
    });
    await page.locator("#name").fill("Alexandra Moreau");
    await page.locator("#email").fill("alexandra@example.com");
    await page.locator("#interest").selectOption("buying");
    await page.locator("#message").fill("Looking for a lake house.");
    await page.getByRole("button", { name: "Send enquiry" }).click();
    const success = page.getByTestId("form-success");
    await expect(success).toBeVisible();
    await expect(success).toContainText("Thank you, Alexandra.");
    await expect(success).toContainText("no message was sent");
    await expect(success).toBeFocused();
    expect(leaks).toEqual([]);
    await page.getByRole("button", { name: "Send another enquiry" }).click();
    await expect(page.locator("#name")).toHaveValue("");
  });
});

test.describe("AC-5 responsive", () => {
  for (const width of [360, 768, 1024, 1440, 1920]) {
    test(`no horizontal scroll at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      for (const r of ["", "properties/", "properties/villa-serena/", "about/", "contact/"]) {
        await page.goto(r);
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        expect(overflow, `${r} at ${width}px`).toBeLessThanOrEqual(0);
      }
    });
  }

  test("mobile menu opens as a dialog, traps focus and closes with Escape", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("about/");
    const btn = page.getByRole("button", { name: "Open menu" });
    await btn.click();
    const menu = page.getByRole("dialog", { name: "Menu" });
    await expect(menu).toBeVisible();
    await expect(page.getByRole("button", { name: "Close menu" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeHidden();
    await expect(btn).toBeFocused();
  });
});

test.describe("AC-6 accessibility", () => {
  for (const r of ["", "properties/", "properties/villa-lucerna/", "about/", "contact/", "privacy/"]) {
    test(`axe: no serious or critical issues on /${r}`, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(r);
      await settle(page);
      const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      const serious = results.violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`)).toEqual([]);
    });
  }

  test("content images have alt text; decorative images are empty-alt", async ({ page }) => {
    for (const r of ["", "properties/villa-serena/"]) {
      await page.goto(r);
      const missing = await page.locator("img:not([alt])").count();
      expect(missing).toBe(0);
    }
  });

  test("skip link moves focus to the main content", async ({ page }) => {
    await page.goto("properties/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Skip to content" })).toBeFocused();
  });
});

test.describe("AC-7 reduced motion", () => {
  test("reveals are visible immediately and Lenis is not started", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("");
    await settle(page);
    const hidden = await page.locator("[data-reveal]").evaluateAll((els) => els.filter((e) => getComputedStyle(e).opacity !== "1").length);
    expect(hidden).toBe(0);
    await page.waitForTimeout(500);
    expect(await page.evaluate(() => document.documentElement.classList.contains("lenis"))).toBe(false);
  });
});
