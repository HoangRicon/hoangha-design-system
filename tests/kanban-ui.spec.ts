import { test, expect } from "@playwright/test";
import { blank } from "../src/ui/work/model";

test("Mỗi cột Kanban cuộn riêng trong khung cố định", async ({ page }) => {
  const tasks = [0, 1].flatMap((status) =>
    Array.from({ length: 18 }, (_, index) => ({
      ...blank("2026-01-10", status),
      id: `scroll-${status}-${index}`,
      title: `Task ${status}-${index}`,
      description:
        "A task with enough content to test scrolling inside its column.",
    })),
  );
  await page.addInitScript(
    (items) => localStorage.setItem("sneat.work.v2", JSON.stringify(items)),
    tasks,
  );
  await page.goto("/kanban");
  const board = page.locator(".work-board");
  const lane = board.locator(".lane").nth(1);
  const todo = page.getByRole("region", { name: "Cards in To do" });
  const doing = page.getByRole("region", { name: "Cards in In progress" });
  const position = (target: typeof board) =>
    target.evaluate((el) => el.scrollTop);
  const height = (target: typeof board) =>
    target.evaluate((el) => el.clientHeight);
  const heading = lane.getByRole("button", { name: /^In progress/ });
  const addTask = lane.getByRole("button", { name: "Add task" });
  const initialHeight = await height(board);

  await expect(todo).toHaveCSS("overflow-y", "auto");
  expect(await height(lane)).toBe(await height(board.locator(".lane").last()));
  const headingY = (await heading.boundingBox())!.y;
  await doing.hover();
  await page.mouse.wheel(0, 400);
  await expect.poll(() => position(doing)).toBeGreaterThan(0);
  expect(await position(todo)).toBe(0);
  expect(await position(board)).toBe(0);
  expect((await heading.boundingBox())!.y).toBe(headingY);
  await expect(addTask).toBeInViewport();

  const source = todo.locator(".work-card").first();
  const target = doing.locator(".work-card").nth(6);
  await target.evaluate((el) => el.scrollIntoView({ block: "center" }));
  await source.dragTo(target, { targetPosition: { x: 20, y: 16 } });
  await expect(doing.locator(".work-card-title").nth(6)).toHaveText("Task 0-0");
  expect(await height(board)).toBe(initialHeight);

  await page.setViewportSize({ width: 390, height: 820 });
  await expect
    .poll(() => board.evaluate((el) => el.scrollWidth > el.clientWidth))
    .toBe(true);
  await expect(todo).toHaveCSS("overflow-y", "auto");
});

test("Khe chèn giữa hai thẻ giữ nguyên khi con trỏ đi vào chính khe đó", async ({
  page,
}) => {
  await page.goto("/kanban");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  const lanes = page.locator(".lane");
  const source = lanes.first().locator(".work-card").first();
  const target = lanes.nth(1).locator(".work-card").nth(1);
  const title = await source.locator(".work-card-title").innerText();
  const targetTitle = await target.locator(".work-card-title").innerText();
  const from = (await source.boundingBox())!;
  const to = (await target.boundingBox())!;
  await page.mouse.move(from.x + 20, from.y + 24);
  await page.mouse.down();
  await page.mouse.move(to.x + 30, to.y + 24, { steps: 8 });
  await page.mouse.move(to.x + 32, to.y + 24);
  const slot = lanes
    .nth(1)
    .locator(".work-drop-slot")
    .filter({ visible: true });
  const beforeSecond = lanes
    .nth(1)
    .locator(".work-card + .work-drop-slot:visible + .work-card")
    .filter({ hasText: targetTitle });
  await expect(slot).toHaveCount(1);
  for (const dx of [2, 4, 6]) {
    await page.mouse.move(to.x + 32 + dx, to.y + 24 + dx);
    await expect(slot).toHaveCount(1);
    await expect(beforeSecond).toHaveCount(1);
  }
  await page.mouse.up();
  await expect(lanes.nth(1).locator(".work-card-title").nth(1)).toHaveText(
    title,
  );
  await page.reload();
  await expect(lanes.nth(1).locator(".work-card-title").nth(1)).toHaveText(
    title,
  );
});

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

test("Thêm, đổi tên và sắp xếp cột theo trạng thái hiện có, đồng bộ màu sang danh sách", async ({
  page,
}) => {
  await page.goto("/kanban");
  const lanes = page.locator(".lane");
  const doing = lanes.nth(1).locator(".work-card-title").first();
  const title = await doing.innerText();
  await page.getByRole("button", { name: "Manage columns" }).click();
  const dialog = page.getByRole("dialog", { name: "Manage columns" });
  await dialog.getByLabel("Column name 2").fill("Building");
  await dialog.getByRole("button", { name: "Move column left 2" }).click();
  await dialog.getByRole("button", { name: "Add column" }).click();
  await dialog.getByLabel("Column name 5").fill("Ready for release");
  const syncColors = dialog.getByRole("checkbox", {
    name: "Match status badges to column colors",
  });
  await expect(syncColors).toHaveCSS("background-color", "rgb(255, 255, 255)");
  await expect(syncColors).toHaveCSS("border-top-width", "1px");
  await syncColors.press("Space");
  await expect(syncColors).toBeChecked();
  await expect(syncColors).toHaveCSS("background-color", "rgb(255, 255, 255)");
  expect(
    await syncColors.evaluate(
      (el) => getComputedStyle(el, "::after").borderBottomWidth,
    ),
  ).toBe("2px");
  await dialog.getByRole("button", { name: "Save", exact: true }).click();

  await expect(lanes).toHaveCount(5);
  await expect(lanes.first().locator("header")).toContainText("Building");
  await expect(lanes.first().locator(".work-card-title").first()).toHaveText(
    title,
  );
  await expect(lanes.last().locator("header")).toContainText(
    "Ready for release",
  );
  await page.reload();
  await expect(lanes.first().locator(".work-card-title").first()).toHaveText(
    title,
  );
  await page.getByRole("button", { name: "Column actions Building" }).click();
  await page.getByRole("menuitemradio", { name: "Teal" }).click();

  await page.locator(".work-views").getByText("Task list").click();
  const row = page.getByRole("row").filter({ hasText: title });
  const status = row.getByRole("button", { name: "Building" });
  await expect(status.locator(".badge")).toHaveCSS("--tone", "#0c9fa5");
  await status.click();
  await page.getByRole("menuitem", { name: "Ready for release" }).click();
  await page.locator(".work-views").getByText("Kanban").click();
  await expect(lanes.last().locator(".work-card-title")).toHaveText(title);
  await page.getByRole("button", { name: "Manage columns" }).click();
  await expect(dialog.getByRole("checkbox")).toBeChecked();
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
