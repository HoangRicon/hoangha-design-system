import { test, expect } from "@playwright/test";

test("Khôi phục nền tối và bố cục trước khi React tải", async ({ page }) => {
  await page.addInitScript(() =>
    localStorage.setItem(
      "sneat.theme.v1",
      JSON.stringify({ mode: "dark", layout: "collapsed" }),
    ),
  );
  await page.route("**/_next/static/**/*.js", (r) => r.abort());
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator(".sidebar")).toHaveCSS("width", "84px");
  await expect(page.locator(".ratings")).toHaveCSS(
    "background-color",
    "rgb(43, 44, 64)",
  );
  await expect(
    page.locator(".sidebar .nav-group").first().locator("button"),
  ).toHaveAttribute("aria-expanded", "true");
});

test("Menu con và bảng tùy chỉnh chuyển động theo thời lượng đã chọn", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  await page.evaluate(() => {
    const log: string[] = [];
    document.addEventListener("transitionrun", (e) => {
      const el = e.target as HTMLElement;
      if (el.matches(".subnav,.drawer"))
        log.push(
          e.propertyName +
            " " +
            getComputedStyle(el).transitionDuration.split(",")[0],
        );
    });
    Object.assign(window, { motionLog: log });
  });
  const group = page.locator(".sidebar .nav-group").first();
  await group.locator("button").click();
  await expect(group.locator(".subnav")).toHaveCSS("height", "0px");
  await group.locator("button").click();
  await expect(group.locator(".subnav")).toHaveCSS("height", "230px");
  await page.locator(".gear").click();
  const drawer = page.getByRole("dialog");
  await drawer.getByLabel("Close", { exact: true }).click();
  await expect(drawer).toHaveCount(0);
  const events = await page.evaluate(
    () => (window as Window & { motionLog?: string[] }).motionLog || [],
  );
  expect(events.filter((x) => x === "grid-template-rows 0.25s")).toHaveLength(
    2,
  );
  expect(events.filter((x) => x === "transform 0.5s")).toHaveLength(2);
});

test("Tắt chuyển động theo cài đặt hệ thống", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  await page.locator(".gear").click();
  await expect(page.locator(".drawer")).toHaveCSS("animation-name", "none");
  await expect(page.locator(".drawer")).toHaveCSS("transition-duration", "0s");
  await page.keyboard.press("Escape");
  await expect(page.locator(".drawer")).toHaveCount(0);
  await expect(page.locator(".subnav").first()).toHaveCSS(
    "transition-duration",
    "0s",
  );
});
