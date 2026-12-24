import { expect, test } from "@playwright/test";

test("Đăng ký ca, chấm công từ header và giữ lịch sử khi tải lại", async ({
  page,
}) => {
  await page.clock.setFixedTime(new Date("2026-12-24T02:00:00Z"));
  await page.goto("/shifts");
  await page.getByRole("button", { name: "Register shift" }).click();
  await page.getByRole("button", { name: "Confirm registration" }).click();
  await expect(
    page.getByRole("table", { name: "Registered shifts" }),
  ).toContainText("Morning");

  await page.getByRole("button", { name: "Register shift" }).click();
  await page.getByRole("button", { name: "Confirm registration" }).click();
  await expect(page.getByRole("alert")).toContainText("overlaps");
  await page.getByRole("button", { name: "Close", exact: true }).last().click();

  await page.getByRole("button", { name: "Work status · Off shift" }).click();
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
    page.getByRole("table", { name: "Attendance history" }),
  ).toContainText("Morning");
  await expect(
    page.getByRole("table", { name: "Registered shifts" }),
  ).toContainText("Completed");
  await expect(
    page.getByRole("button", { name: "Work status · Off shift" }),
  ).toBeVisible();
});

test("Trạng thái ca vẫn mở được trên header điện thoại", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/forms");
  const status = page.getByRole("button", { name: "Work status · Off shift" });
  await status.click();
  await page.getByRole("link", { name: "Manage shifts" }).click();
  await expect(
    page.getByRole("heading", { name: "Shift management" }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    320,
  );
});
