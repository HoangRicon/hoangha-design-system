import { expect, test } from "@playwright/test";

test("Chuyển trạng thái làm việc từ header và giữ lịch sử khi tải lại", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-12-24T02:00:00Z"));
  await page.goto("/forms");
  const status = page.getByRole("button", { name: "Work status · Off shift" });
  await status.click();
  const panel = page.locator(".attendance-pop");
  await panel.getByRole("button", { name: "Clock in" }).click();
  await expect(
    page.getByRole("button", { name: "Work status · Working" }),
  ).toBeVisible();
  await panel.getByRole("button", { name: "Take a break" }).click();
  await expect(
    page.getByRole("button", { name: "Work status · On break" }),
  ).toBeVisible();
  await page.reload();
  await page.getByRole("button", { name: "Work status · On break" }).click();
  await panel.getByRole("button", { name: "Resume" }).click();
  await panel.getByRole("button", { name: "Clock out" }).click();
  await page.keyboard.press("Escape");
  await expect(
    page.getByRole("button", { name: "Work status · Off shift" }),
  ).toBeVisible();
});

test("Trạng thái làm việc mở được trên header điện thoại", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/forms");
  const status = page.getByRole("button", { name: "Work status · Off shift" });
  await status.click();
  await page.getByRole("button", { name: "Clock in" }).click();
  await expect(
    page.getByRole("button", { name: "Work status · Working" }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
