import { test, expect } from "@playwright/test";

test("Màu Kanban tách theo cột, giữ khi tải lại và có thể khôi phục", async ({
  page,
}) => {
  await page.goto("/kanban");
  const columns = page.locator(".lane");
  await expect(columns).toHaveCount(4);
  const initial = await columns.evaluateAll((els) =>
    els.map((el) => {
      const css = getComputedStyle(el);
      return [css.borderTopColor, css.backgroundColor];
    }),
  );
  expect(new Set(initial.map((row) => row[0])).size).toBe(4);
  expect(new Set(initial.map((row) => row[1])).size).toBe(4);
  const open = page.getByRole("button", { name: "Column actions In progress" });
  await open.click();
  await expect(page.getByRole("menuitemradio")).toHaveCount(8);
  await expect(
    page.getByRole("menuitemradio", { name: "Violet" }),
  ).toHaveAttribute("aria-checked", "true");
  await page.getByRole("menuitemradio", { name: "Blue" }).click();
  await expect(columns.nth(1)).toHaveCSS(
    "border-top-color",
    "rgb(22, 117, 209)",
  );
  await expect(columns.first()).toHaveCSS("border-top-color", initial[0][0]);
  await page.reload();
  await expect(columns.nth(1)).toHaveCSS(
    "border-top-color",
    "rgb(22, 117, 209)",
  );
  await open.click();
  await page.getByRole("menuitem", { name: "Reset color" }).click();
  await expect(columns.nth(1)).toHaveCSS("border-top-color", initial[1][0]);
  await page.getByRole("button", { name: "Filter by category" }).click();
  await page.getByRole("button", { name: "Meetings", exact: true }).click();
  await expect(page.locator(".lane-empty")).toHaveCount(4);
  await expect(columns.first().locator("header .grow span")).toHaveText("0");
});

test("Mũi tên chỉ hiện khi mở thanh bên bằng chuột hoặc bàn phím", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 920 });
  await page.goto("/inputs");
  const nav = page.locator(".sidebar"),
    arrow = nav.locator(".collapse");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  await expect(nav.locator(".pin-sidebar")).toHaveCount(0);
  await arrow.click();
  await expect(nav).toHaveCSS("width", "84px");
  await expect(arrow).toHaveCSS("opacity", "0");
  await expect(arrow).toHaveCSS("pointer-events", "none");
  await nav.locator(".brand svg").hover();
  await expect(nav).toHaveCSS("width", "260px");
  await expect(arrow).toHaveCSS("opacity", "1");
  await expect(arrow).toHaveAccessibleName("Expand sidebar");
  await arrow.click();
  await page.mouse.move(800, 480);
  await expect(arrow).toHaveAccessibleName("Collapse sidebar");
  await expect(nav).toHaveCSS("width", "260px");
  await arrow.click();
  await page.mouse.move(800, 480);
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  await expect(nav).toHaveCSS("width", "84px");
  await page.keyboard.press("Tab");
  await expect(nav.locator(".brand")).toBeFocused();
  await page.keyboard.press("Tab");
  await expect(arrow).toBeFocused();
  await expect(arrow).toHaveCSS("opacity", "1");
  await page.keyboard.press("Enter");
  await expect(arrow).toHaveAccessibleName("Collapse sidebar");
  await expect(nav).toHaveCSS("width", "260px");
});
for (const layout of ["vertical", "collapsed"])
  test(
    "Đổi trang giữ vị trí menu và các nhóm đang mở · " + layout,
    async ({ page }) => {
      await page.setViewportSize({ width: 1440, height: 810 });
      await page.addInitScript(
        (layout) =>
          localStorage.setItem("sneat.theme.v1", JSON.stringify({ layout })),
        layout,
      );
      await page.emulateMedia({ reducedMotion: "no-preference" });
      await page.goto("/settings");
      await page.addStyleTag({ content: ":root{--motion-route: 4s}" });
      await page.evaluate(() => document.fonts.ready);
      await expect(page.locator("html")).toHaveAttribute(
        "data-motion",
        "ready",
      );
      const nav = page.locator(".sidebar");
      await nav.locator(".brand svg").hover();
      await expect(nav).toHaveCSS("width", "260px");
      const link = nav.locator('a[href="/forms"]');
      await link.evaluate((e) => e.scrollIntoView({ block: "center" }));
      const position = () =>
        link.evaluate((e) => [
          e.getBoundingClientRect().top,
          e.closest(".nav-scroll")!.scrollTop,
        ]);
      const clip = await nav.locator('a[href="/form-wizard"]').boundingBox();
      if (!clip) throw Error("Không tìm thấy mục bên cạnh");
      // Mốc so sánh bắt đầu khi hiệu ứng hover mở sidebar đã kết thúc.
      await nav.evaluate(async (el) => {
        await Promise.allSettled(
          el
            .getAnimations({ subtree: true })
            .filter((animation) => animation instanceof CSSTransition)
            .map((animation) => animation.finished),
        );
      });
      const before = await page.screenshot({ clip });
      const start = await position();
      await link.click();
      await expect(page.locator(".app")).toHaveAttribute("data-page", "forms");
      await expect(
        nav.getByRole("button", { name: "Pages", exact: true }),
      ).toHaveAttribute("aria-expanded", "true");
      await expect(nav).toHaveCSS("width", "260px");
      await page.waitForFunction(() =>
        document
          .getAnimations()
          .some(
            (a) =>
              a.effect instanceof KeyframeEffect &&
              a.effect.pseudoElement === "::view-transition-new(page-content)",
          ),
      );
      const during = await page.screenshot({ clip });
      expect(during.equals(before)).toBe(true);
      expect(await position()).toEqual(start);
    },
  );
