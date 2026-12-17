import { test, expect } from "@playwright/test";
test("Chuyển trang chậm hiện khung Kanban và giữ sidebar", async ({ page }) => {
  let release!: () => void;
  const hold = new Promise<void>((resolve) => {
    release = resolve;
  });
  await page.route("**/kanban?*", async (route) => {
    await hold;
    await route.continue();
  });
  await page.goto("/loading");
  await page.locator('html[data-motion="ready"]').waitFor();
  const sidebar = page.locator(".sidebar");
  const bounds = await sidebar.boundingBox();
  try {
    await sidebar.locator('a[href="/kanban"]').first().click();
    await expect(
      page.locator('.sk-cover [data-variant="kanban"]'),
    ).toBeVisible();
    await expect(page.locator(".route-meter")).toHaveCSS("opacity", "1");
    expect(await sidebar.boundingBox()).toEqual(bounds);
  } finally {
    release();
  }
  await expect(page).toHaveURL(/\/kanban$/);
  await expect(page.locator(".sk-cover")).toHaveCount(0);
  await expect(page.locator(".route-meter")).toHaveCSS("opacity", "0");
});
test("Bảy khung chờ vừa màn hình nhỏ và tắt shimmer khi giảm chuyển động", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/loading");
  const content = page.locator("main");
  for (const name of [
    "Dashboard",
    "Charts",
    "Table",
    "Kanban",
    "Calendar",
    "Gantt",
    "Page",
  ]) {
    await content.getByRole("button", { name, exact: true }).click();
    await expect(
      content.getByRole("status", { name: "Loading · " + name, exact: true }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(390);
  }
  expect(
    await content
      .locator(".page-sk .card")
      .first()
      .evaluate((e) => getComputedStyle(e, "::after").display),
  ).toBe("none");
});
