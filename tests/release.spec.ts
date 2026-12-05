import { expect, test } from "@playwright/test";
import { detailEvents, getEventStatus, siteEvents, validateEvents } from "../app/data/events";

test.describe("homepage with JavaScript disabled", () => {
  test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });

  test("shows primary content and a working native menu", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();

    const menu = page.locator("summary").filter({ hasText: /^Menu\b/i });
    const disclosure = page.locator("details").filter({ has: menu });
    const events = disclosure.getByRole("link", { name: "Events", exact: true });
    await expect(events).toBeHidden();
    await menu.click();
    await expect(events).toBeVisible();
    await events.click();
    await expect(page).toHaveURL(/#events$/);
  });
});

for (const width of [320, 390, 768]) {
  test(`keyboard menu and Join work at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 844 });
    await page.goto("/");

    const skip = page.getByRole("link", { name: /skip to (main )?content/i });
    await page.keyboard.press("Tab");
    await expect(skip).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("main")).toBeFocused();

    const menu = page.locator("summary").filter({ hasText: /^Menu\b/i });
    const disclosure = page.locator("details").filter({ has: menu });
    await menu.focus();
    await page.keyboard.press("Enter");
    const join = page.getByRole("banner").getByRole("link", { name: /join/i });
    const events = disclosure.getByRole("link", { name: "Events", exact: true });
    await expect(events).toBeVisible();
    await expect(join).toBeInViewport();
    await expect(join).toHaveAttribute("href", /^https:\/\/(?:[^/.]+\.)*ieee\.org\//);
    await events.focus();
    await page.keyboard.press("Escape");
    await expect(events).toBeHidden();
    await expect(menu).toBeFocused();
  });
}

test("wide navigation keeps links inline and section Back works", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const header = page.getByRole("banner");
  await expect(header.locator("summary")).toBeHidden();
  await header.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL(/#about$/);
  await header.getByRole("link", { name: "Events", exact: true }).click();
  await expect(page).toHaveURL(/#events$/);
  await page.goBack();
  await expect(page).toHaveURL(/#about$/);
});

test("a cold homepage load does not request the original video", async ({ page }) => {
  const videoRequests: string[] = [];
  page.on("request", (request) => {
    if (new URL(request.url()).pathname === "/output.mp4") {
      videoRequests.push(request.url());
    }
  });
  await page.goto("/", { waitUntil: "load" });
  await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
  expect(videoRequests).toEqual([]);
});

test("the event index links to details and unknown slugs return a useful 404", async ({ page }) => {
  expect((await page.goto("/events"))?.status()).toBe(200);
  await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
  await expect(page.getByRole("main").getByRole("link", { name: /brainvolt/i })).toHaveAttribute(
    "href",
    "/events/brainvolt-2026",
  );

  expect((await page.goto("/events/brainvolt-2026"))?.status()).toBe(200);
  await expect(page.getByRole("heading", { level: 1, name: /brainvolt/i })).toBeVisible();

  expect((await page.goto("/events/nonexistent-event"))?.status()).toBe(404);
  const missingEvent = page.getByRole("main");
  await expect(missingEvent.getByRole("link", { name: "Chapter homepage", exact: true })).toHaveAttribute("href", "/");
  await expect(missingEvent.getByRole("link", { name: "All events", exact: true })).toHaveAttribute("href", "/events");
});

test("the event archive publishes no meeting or past registration links", async ({ request }) => {
  for (const path of ["/events", "/events/brainvolt-2026", "/events/soldering-workshop-2026"]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    const html = await response.text();
    expect(html).not.toMatch(/href=["']https?:\/\/(?:meet\.google\.com|(?:[^/.]+\.)?zoom\.us|teams\.microsoft\.com)\//i);
    expect(html).not.toMatch(/href=["']https?:\/\/(?:forms\.gle|docs\.google\.com\/forms|tinkerhub\.org\/events)\//i);
  }
});

test("search metadata and both public reports remain reachable", async ({ request }) => {
  const robots = await request.get("/robots.txt");
  expect(robots.status()).toBe(200);
  expect(await robots.text()).toMatch(/^Sitemap:\s+https?:\/\/\S+\/sitemap\.xml$/im);

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toMatch(/<loc>https?:\/\/[^<]+\/events<\/loc>/);
  expect(xml).toMatch(/<loc>https?:\/\/[^<]+\/events\/brainvolt-2026<\/loc>/);
  expect(xml).not.toContain("/events/nonexistent-event");

  for (const path of [
    "/reports/2025/inauguration-ceremony.pdf",
    "/reports/2025/Onam_Tech_Fusion_2025_Report.pdf",
  ]) {
    const report = await request.head(path);
    expect(report.status()).toBe(200);
    expect(report.headers()["content-type"]).toMatch(/^application\/pdf\b/);
  }
});

test("validated event data retains the archive and detail subset", () => {
  const slugs = siteEvents.map((event) => event.slug);
  expect(new Set(slugs).size).toBe(slugs.length);
  expect(slugs).toContain("brainvolt-2026");
  expect(detailEvents.map((event) => event.slug)).toContain("brainvolt-2026");
  expect(detailEvents.every((event) => slugs.includes(event.slug))).toBe(true);
});

const dateOnlyEvent = {
  slug: "fixture-event",
  title: "Fixture event",
  category: "lecture",
  summary: "A fixture for testing event validation.",
  startDate: "2026-09-27",
  sortKey: "2026-09-27",
  dateLabel: "27 September 2026",
} as const;

test("the build validator rejects duplicate slugs, invalid schedules and unapproved media", () => {
  expect(() => validateEvents([dateOnlyEvent])).not.toThrow();
  expect(() => validateEvents([dateOnlyEvent, dateOnlyEvent])).toThrow(/duplicate/i);
  expect(() => validateEvents([{ ...dateOnlyEvent, startDate: "2026-02-30" }])).toThrow(/calendar date/i);
  expect(() => validateEvents([{ ...dateOnlyEvent, endDate: "2026-09-26" }])).toThrow(/end date/i);
  expect(() => validateEvents([{ ...dateOnlyEvent, related: ["missing"] }])).toThrow(/related/i);
  expect(() => validateEvents([{
    ...dateOnlyEvent,
    image: "/events/fixture.webp",
    imageAlt: "Fixture poster",
  }])).toThrow(/approved/i);
});

test("a date-only event rolls over at midnight in Kolkata", () => {
  expect(getEventStatus(dateOnlyEvent, new Date("2026-09-27T18:29:59Z"))).toBe("upcoming");
  expect(getEventStatus(dateOnlyEvent, new Date("2026-09-27T18:30:00Z"))).toBe("past");
});
