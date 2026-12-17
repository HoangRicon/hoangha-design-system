import { test, expect } from "@playwright/test";

test("Select phân nhóm mở phía còn chỗ, không đè lên ô kích hoạt", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1450, height: 740 });
  await page.goto("/select");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  const trigger = page.getByRole("combobox", { name: "Team member" });
  const field = await trigger.locator("..").elementHandle();
  await trigger.click();
  const paper = page.locator(".MuiMenu-paper");
  await expect(paper).toBeVisible();
  await paper.evaluate(async (e) => {
    await Promise.all(e.getAnimations().map((a) => a.finished.catch(() => {})));
  });
  for (const height of [740, 980, 520]) {
    await page.setViewportSize({ width: 1450, height });
    if (height === 520) await field.scrollIntoViewIfNeeded();
    await expect
      .poll(
        async () => {
          const a = (await field.boundingBox())!,
            b = (await paper.boundingBox())!;
          return (
            b.y >= 6 &&
            b.y + b.height <= height - 6 &&
            Math.max(b.y - a.y - a.height, a.y - b.y - b.height) >= 3
          );
        },
        { timeout: 2000 },
      )
      .toBe(true);
  }
  await page.getByRole("option", { name: "Linh" }).click();
  await expect(trigger).toContainText("Linh");
});
test("Đổi giao diện dùng một hiệu ứng chung và tôn trọng giảm chuyển động", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/add-product");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  await page.evaluate(() => {
    const stats = { max: 0, captured: false };
    Object.assign(window, { stats });
    function read() {
      const list = document.getAnimations();
      stats.max = Math.max(
        stats.max,
        list.filter(
          (a) =>
            a instanceof CSSTransition &&
            a.transitionProperty.includes("color"),
        ).length,
      );
      if (document.documentElement.matches(":active-view-transition"))
        stats.captured = true;
      requestAnimationFrame(read);
    }
    requestAnimationFrame(read);
  });
  await page.getByRole("button", { name: "Theme", exact: true }).click();
  await page.getByRole("menuitem", { name: "Dark" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "dark");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(35, 35, 51)",
  );
  const stats = await page.evaluate(
    () =>
      (
        window as unknown as Window & {
          stats: { max: number; captured: boolean };
        }
      ).stats,
  );
  expect(stats.max).toBeLessThan(20);
  expect(stats.captured).toBeTruthy();
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-theme-switching",
    "true",
  );
  await expect(page.getByRole("menuitem")).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Theme", exact: true }).click();
  await page.getByRole("menuitem", { name: "Light" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-mode", "light");
  await expect(page.locator("html")).not.toHaveAttribute(
    "data-theme-switching",
    "true",
  );
});

test("Trong ngăn công việc, Escape đóng đúng danh sách và giữ nội dung đang nhập", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 650 });
  await page.goto("/kanban");
  await page
    .getByRole("button", { name: "Add task", exact: true })
    .first()
    .click();
  const form = page.getByRole("dialog");
  await form.getByLabel(/^Title/).fill("Test overlay");
  const assignees = form.getByRole("combobox", { name: "Assignees" });
  await assignees.click();
  const list = page.getByRole("listbox");
  await expect(list).toHaveCSS("scrollbar-width", "thin");
  await page.getByRole("option", { name: "Hilda Rice" }).click();
  await expect(list).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(list).toHaveCount(0);
  await expect(form).toHaveAttribute("data-state", "open");
  await expect(form.locator(".MuiChip-label")).toHaveText([
    "Dean Hogan",
    "Hilda Rice",
  ]);
  await form.getByRole("combobox", { name: "Status" }).click();
  await expect(list).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(list).toHaveCount(0);
  await expect(form).toHaveAttribute("data-state", "open");
  await expect(form.getByLabel(/^Title/)).toHaveValue("Test overlay");
  await page.keyboard.press("Escape");
  await expect(form).toHaveCount(0);
});
test("Combobox tự lật khi sát đáy và chừa chỗ cho nhãn nổi", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 560 });
  await page.goto("/add-product");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  const input = page.getByRole("combobox", { name: "Collection" });
  await input.evaluate((el) =>
    el.scrollIntoView({ block: "end", behavior: "instant" }),
  );
  await input.click();
  const paper = page.locator(".MuiAutocomplete-paper");
  await expect(paper).toBeVisible();
  const anchor = (await input.locator("..").boundingBox())!;
  await expect
    .poll(async () => {
      const menu = (await paper.boundingBox())!;
      return menu.y >= 5 && menu.y + menu.height <= anchor.y - 8;
    })
    .toBe(true);
  await page.keyboard.press("ArrowDown");
  await page.keyboard.press("Enter");
  await expect(input).not.toHaveValue("");
  await expect(paper).toHaveCount(0);
});
