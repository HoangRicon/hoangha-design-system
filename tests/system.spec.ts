import { test, expect } from "@playwright/test";
import { pages, href } from "../src/features/navigation";
test("CRM ở ba chiều rộng", async ({ page }) => {
  await page.goto("/");
  for (const width of [1440, 1024, 390]) {
    await page.setViewportSize({ width, height: 960 });
    await expect(
      page.getByRole("heading", { name: "Customer Ratings" }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    const card = await page.locator(".ratings").boundingBox();
    expect(Math.round(card!.x)).toBe(width === 1440 ? 284 : 24);
    expect(Math.round(card!.y)).toBe(104);
  }
  await page.getByRole("button", { name: "Open navigation" }).click();
  await page.getByRole("link", { name: "Calendar", exact: true }).click();
  await expect(page.locator(".calendar")).toBeVisible();
});
test("Tùy chỉnh, lưu và đặt lại giao diện", async ({ page }) => {
  await page.goto("/");
  await page.locator(".gear").click();
  const drawer = page.getByRole("dialog");
  for (const name of ["Dark", "Default", "Collapsed", "Wide", "Right to left"])
    await drawer.getByRole("button", { name, exact: true }).click();
  await drawer.getByLabel("#0d9394").click();
  await page.keyboard.press("Escape");
  await page.reload();
  const root = page.locator("html");
  for (const [name, value] of Object.entries({
    "data-layout": "collapsed",
    "data-mode": "dark",
    "data-content": "wide",
    dir: "rtl",
    "data-skin": "default",
  }))
    await expect(root).toHaveAttribute(name, value);
  await page.locator(".gear").click();
  await drawer.getByRole("button", { name: "Horizontal" }).click();
  await drawer.getByLabel("Close", { exact: true }).click();
  await expect(page.locator(".horizontal-nav")).toBeVisible();
  await page.locator(".gear").click();
  await drawer.getByLabel("Reset").click();
  await expect(root).toHaveAttribute("data-mode", "light");
  await expect(root).toHaveAttribute("dir", "ltr");
});
test("Tìm kiếm và đổi ngôn ngữ", async ({ page }) => {
  await page.goto("/");
  await page.getByLabel("Language", { exact: true }).click();
  await page.getByRole("menuitem", { name: "Tiếng Việt" }).click();
  await expect(
    page.getByRole("heading", { name: "Đánh giá khách hàng" }),
  ).toBeVisible();
  await page.keyboard.press("Control+k");
  await page.getByRole("dialog").getByRole("textbox").fill("Nút bấm");
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/buttons$/);
  await page
    .getByRole("button", { name: "Primary", exact: true })
    .first()
    .click();
  await expect(page.getByRole("status")).toBeVisible();
});
test("Tạo và lưu hóa đơn", async ({ page }) => {
  await page.goto("/invoice");
  await page.getByText("New invoice", { exact: false }).click();
  const modal = page.getByRole("dialog");
  await modal.getByLabel("name").fill("Hoàng Hà");
  await modal.getByLabel("email").fill("ha@example.com");
  await modal.getByLabel("amount").fill("250");
  await modal.getByText("Save").click();
  await page.reload();
  await expect(
    page.getByRole("heading", { name: "Hoàng Hà", exact: true }),
  ).toBeVisible();
});
test("Tạo và di chuyển thẻ Kanban", async ({ page }) => {
  await page.goto("/kanban");
  await page.getByText("Add task", { exact: false }).first().click();
  await page.getByLabel("Title").fill("Kiểm tra UI");
  await page.getByRole("button", { name: "Save" }).click();
  await page.getByRole("button", { name: "Kiểm tra UI" }).click();
  await page.getByRole("menuitem", { name: "Done" }).click();
  await expect(page.locator(".lane").last()).toContainText("Kiểm tra UI");
});
for (let group = 0; group < 3; group++)
  test("Các trang mẫu và thành phần " + group, async ({ page }) => {
    test.setTimeout(180000);
    const errors: string[] = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text().slice(0, 200));
    });
    await page.setViewportSize({ width: 390, height: 844 });
    for (const [, , slug] of pages.filter((_, i) => i % 3 === group)) {
      const response = await page.goto(href(slug), { waitUntil: "load" });
      expect(response?.status(), slug).toBe(200);
      // Có trang tải theo module. Đợi nội dung thật thay thế khung chờ trước khi đo.
      await page.locator("html[data-motion=ready]").waitFor();
      await page.waitForFunction(() => {
        const last =
          document.querySelector("main > :last-child") ||
          document.querySelector(".auth,.layout-sample");
        return last && !last.matches(".page-title,.sk-module,.sk-cover");
      });
      await page.evaluate(() => document.fonts.ready);
      const result = await page.evaluate(() => ({
        width: document.documentElement.scrollWidth,
        height:
          (
            document.querySelector("main > :last-child") ||
            document.querySelector(".auth,.layout-sample")
          )?.getBoundingClientRect().height || 0,
      }));
      expect.soft(result.width, slug).toBeLessThanOrEqual(390);
      expect.soft(result.height, slug).toBeGreaterThan(50);
    }
    expect(errors.slice(0, 5)).toEqual([]);
  });
