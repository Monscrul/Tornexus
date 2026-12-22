import { test, expect } from "@playwright/test";

test("Desktop scrollbar appears during use and hides without changing layout", async ({
  page,
}) => {
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-auto-hide-scrollbar", "");
  await expect(root).toHaveCSS(
    "scrollbar-color",
    "rgba(0, 0, 0, 0) rgba(0, 0, 0, 0)",
  );
  const width = await root.evaluate((element) => element.clientWidth);

  await page.keyboard.press("PageDown");
  await expect(root).toHaveAttribute("data-scrollbar-visible", "");
  await expect(root).toHaveCSS(
    "scrollbar-color",
    "rgb(115, 121, 133) rgba(0, 0, 0, 0)",
  );
  await expect(root).not.toHaveAttribute("data-scrollbar-visible");
  expect(await root.evaluate((element) => element.clientWidth)).toBe(width);

  await page.mouse.move(width - 10, 300);
  await expect(root).toHaveAttribute("data-scrollbar-visible", "");
  await expect(root).not.toHaveAttribute("data-scrollbar-visible");
});

for (const width of [320, 390, 768, 1024, 1440]) {
  test("Responsive navigation and simulation " + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.locator(".skip")).toBeFocused();
    expect(await page.evaluate(() => document.body.scrollWidth)).toBe(width);
    if (width < 961) await page.getByLabel("Open menu").click();
    await page.locator("nav").getByText("Services").click();
    await expect(page).toHaveURL(/#services$/);
    await page.getByRole("button", { name: "Databases" }).click();
    await expect(page.getByText(/Backup copies/)).toBeVisible();
    await page.getByText("Service details", { exact: true }).first().click();
    await page
      .getByRole("link", { name: "Discuss Cybersecurity Consultation" })
      .click();
    await expect(page.locator("select[name=service]")).toHaveValue(
      "Cybersecurity Consultation",
    );
    expect(errors).toEqual([]);
  });
}
test("Form errors and successful mock receipt", async ({ page }) => {
  await page.goto("/#contact");
  await page.locator("form button").click();
  await expect(page.locator("input[name=name]")).toBeFocused();
  for (const [name, value] of Object.entries({
    name: "Test User",
    company: "Other Company",
    industry: "Retail",
    email: "team@example.com",
    concerns: "Access control policy",
  }))
    await page.locator("[name=" + name + "]").fill(value);
  for (const select of await page.locator("select").all())
    await select.selectOption({ index: 1 });
  await page.getByRole("checkbox").check();
  await page.locator("form button").click();
  await expect(page.getByRole("status")).toContainText("Unable");
  await page.getByLabel("Company name").fill("Example Company");
  await page.locator("form button").click();
  await expect(page.getByRole("status")).toContainText("Inquiry sent");
});
test("Server rejects invalid requests and limits retries", async ({
  request,
  baseURL,
}) => {
  const send = (origin = baseURL!, data: unknown = {}) =>
    request.post("/api/inquiry", {
      headers: { origin, "x-test-client": "one" },
      data,
    });
  expect((await send("https://example.org")).status()).toBe(403);
  expect((await send(baseURL, { body: "x".repeat(13000) })).status()).toBe(413);
  for (let i = 0; i < 4; i++) expect((await send()).status()).toBe(400);
  expect((await send()).status()).toBe(429);
});
test("Tab reaches the visible first service with animations enabled", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const first = page.locator(".service-list summary").first();
  for (let i = 0; i < 18; i++) {
    await page.keyboard.press("Tab");
    if (await first.evaluate((el) => el === document.activeElement)) break;
  }
  await expect(first).toBeFocused();
  await expect(first).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator(".inline-link").first()).toBeVisible();
});

test("Service guidance and motion controls are available on a phone", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");

  const root = page.locator("html");
  await page.getByRole("button", { name: "Pause animation" }).click();
  await expect(root).toHaveClass(/\bpaused\b/);
  await page.getByRole("button", { name: "Resume animation" }).click();
  await expect(root).not.toHaveClass(/\bpaused\b/);

  await page.getByRole("link", { name: "Explore Our Services" }).click();
  const research = page.getByRole("complementary", {
    name: "Security Research & Development",
  });
  await expect(research.getByText("Planned research")).toBeVisible();
  await expect(research.getByRole("link")).toHaveCount(0);
  await page.getByRole("link", { name: "Help me choose a service" }).click();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.getByLabel("Service of interest")).toHaveValue(
    "Help me choose",
  );
});

test("Tall phone and tablet heroes keep the eye close to the calls to action", async ({
  page,
}) => {
  for (const width of [390, 768]) {
    await page.setViewportSize({ width, height: 1400 });
    await page.goto("/");
    await page.evaluate(() => document.fonts.ready);

    const hero = page.locator("#home");
    const actions = (await hero.locator(".actions").boundingBox())!;
    const scope = (await hero.locator(".scope").boundingBox())!;
    const instrument = (await hero.locator(".instrument").boundingBox())!;
    const section = (await hero.boundingBox())!;

    expect(scope.y).toBeGreaterThan(actions.y + actions.height);
    expect(scope.y - (actions.y + actions.height)).toBeLessThan(40);
    expect(Math.abs(scope.x + scope.width / 2 - width / 2)).toBeLessThan(2);
    expect(instrument.y).toBeGreaterThanOrEqual(scope.y + scope.height);
    expect(section.height).toBeLessThan(1100);
  }
});
