import { test, expect } from "@playwright/test";
test("Bộ biến thể chỉ tác động tới phần xem thử và tạo đúng mã cấu hình", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/design-system");
  await page.locator('html[data-motion="ready"]').waitFor();
  const fields = page.locator(".play-fields");
  const before = fields.locator(".MuiOutlinedInput-root");
  await expect(before).toHaveCount(3);
  await page.getByRole("button", { name: "UI presets" }).click();
  const dialog = page.getByRole("dialog");
  const stage = dialog.locator(".preset-stage");
  await dialog.getByRole("button", { name: "Soft", exact: true }).click();
  await expect(stage.locator(".MuiFilledInput-root")).toHaveCount(2);
  const save = stage.getByRole("button", { name: "Save" });
  await expect(save).toHaveAttribute("data-shape", "rounded");
  await dialog.getByRole("combobox", { name: "Button size" }).click();
  await page.getByRole("option", { name: "Lg", exact: true }).click();
  await expect(save).toHaveAttribute("data-size", "lg");
  await dialog.getByRole("button", { name: "Copy configuration" }).click();
  const code = await page.evaluate(() => navigator.clipboard.readText());
  expect(code).toContain('"buttonSize": "lg"');
  expect(code).toContain('"preset": "soft"');
  await dialog.getByRole("button", { name: "Reset" }).click();
  await expect(stage.locator(".MuiOutlinedInput-root")).toHaveCount(2);
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(before).toHaveCount(3);
});
test("Trình tùy biến vừa điện thoại và giữ giá trị khi đổi mẫu", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/design-system");
  await page.locator('html[data-motion="ready"]').waitFor();
  await page.getByRole("button", { name: "UI presets" }).click();
  const dialog = page.getByRole("dialog");
  const name = dialog.getByRole("textbox", { name: "Contact name" });
  await name.fill("Linh");
  for (const preset of ["Compact", "Soft", "Minimal", "Standard"]) {
    await dialog.getByRole("button", { name: preset, exact: true }).click();
    await expect(name).toHaveValue("Linh");
    expect(
      await dialog.evaluate((el) => el.scrollWidth <= el.clientWidth),
    ).toBe(true);
  }
});
