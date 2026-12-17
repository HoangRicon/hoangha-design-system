import { expect, test } from "@playwright/test";

for (const reducedMotion of ["no-preference", "reduce"] as const) {
  test(`Trang cũ không hiện lại ở khung hình cuối (${reducedMotion})`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await page.goto("/users");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");

    // Kéo dài thời gian trình duyệt giữ ảnh chụp sau khi hiệu ứng mờ đã hết.
    // Nhờ vậy có thể kiểm tra khung hình lỗi ngay cả khi máy chạy test chậm.
    await page.addStyleTag({
      content: `
        @keyframes hold-last-frame { from, to { opacity: 1 } }
        ::view-transition-group(page-content) {
          animation: hold-last-frame 5s linear !important;
        }`,
    });
    await page.locator('.sidebar a[href="/user-view"]').click();
    await page.waitForFunction(() =>
      document
        .getAnimations()
        .some(
          (a) =>
            a instanceof CSSAnimation && a.animationName === "hold-last-frame",
        ),
    );
    const frame = await page.evaluate(async () => {
      const snapshots = document
        .getAnimations()
        .filter(
          (a) =>
            a.effect instanceof KeyframeEffect &&
            a.effect.pseudoElement?.startsWith("::view-transition-old("),
        );
      await Promise.all(snapshots.map((a) => a.finished));
      const root = document.documentElement;
      const opacity = (layer: string) =>
        getComputedStyle(root, `::view-transition-${layer}(page-content)`)
          .opacity;
      return {
        active: root.matches(":active-view-transition"),
        old: opacity("old"),
        current: opacity("new"),
      };
    });
    expect(frame).toEqual({ active: true, old: "0", current: "1" });
    await expect(page.locator("main h1")).toHaveText("User details");
  });
}

test("Checkbox và radio không nhận thêm viền của ô nhập văn bản", async ({
  page,
}) => {
  await page.goto("/selection");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  for (const type of ["checkbox", "radio"]) {
    const control = page.locator(`main input[type=${type}]`).nth(1);
    await control.click();
    await expect(control).toBeChecked();
    expect(await control.evaluate((el) => getComputedStyle(el).boxShadow)).toBe(
      "none",
    );
    await expect(control).toHaveCSS("outline-style", "none");
    await page.keyboard.press("Tab");
    await page.keyboard.press("Shift+Tab");
    await expect(control).toBeFocused();
    await expect(control).not.toHaveCSS("outline-style", "none");
    await expect(control).toHaveCSS("outline-offset", "-1px");
    await expect(control).toHaveCSS("box-shadow", "none");
  }
});

test("Viền focus của ô nhập và combobox chỉ do khung ngoài vẽ", async ({
  page,
}) => {
  for (const [path, selector] of [
    ["/users", "input[type=search]"],
    ["/select", ".MuiSelect-select"],
    ["/autocomplete", "input[role=combobox]"],
  ]) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
    const field = page
      .locator("main .MuiOutlinedInput-root")
      .filter({
        has: page.locator(selector),
      })
      .first();
    const control = field.locator(selector).first();
    await control.focus();
    await expect(field).toHaveClass(/Mui-focused/);
    await expect(control).toHaveCSS("box-shadow", "none");
    await expect(control).toHaveCSS("outline-style", "none");
    const border = field.locator("fieldset");
    await expect(border).toHaveCSS("border-top-width", "2px");
    await expect(border).toHaveCSS("box-shadow", "none", { timeout: 1000 });
  }
});

test("Ô chọn MUI giữ toàn bộ vùng bấm ở bản production", async ({ page }) => {
  for (const [path, selector] of [
    ["/checkbox", ".MuiCheckbox-root"],
    ["/radio", ".MuiRadio-root"],
    ["/react-table", ".MuiCheckbox-root"],
  ]) {
    await page.goto(path);
    await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
    const button = page.locator("main " + selector).first();
    const input = button.locator("input");
    await expect(input).toBeAttached();
    expect(await input.boundingBox()).toEqual(await button.boundingBox());
  }
});

test("Focus bàn phím bám vào viền vùng thả tệp và ô chọn màu", async ({
  page,
}) => {
  await page.goto("/file-uploader");
  const drop = page.locator('.drop-target[aria-disabled="false"]').first();
  await drop.focus();
  await page.keyboard.press("Tab");
  await page.keyboard.press("Shift+Tab");
  await expect(drop).toBeFocused();
  await expect
    .soft(drop)
    .toHaveCSS("outline-style", "solid", { timeout: 1000 });
  await expect
    .soft(drop)
    .toHaveCSS("outline-offset", "-1px", { timeout: 1000 });
  await page.locator(".gear").click();
  const swatches = page.locator(".swatches");
  await swatches.locator("button").last().focus();
  await page.keyboard.press("Tab");
  await expect(swatches.locator("input")).toBeFocused();
  const color = swatches.locator("label");
  await expect(color).toHaveCSS("outline-style", "solid", { timeout: 1000 });
  await expect(color).toHaveCSS("outline-offset", "-1px");
});

test("Nội dung không đè lên menu điện thoại khi chuyển trang", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/users");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  await page.getByRole("button", { name: "Open navigation" }).click();
  // Giữ menu mở để so sánh một mục không đổi ở đúng thời điểm hai lớp giao nhau.
  await page.addStyleTag({
    content: `
      .app .sidebar {
        visibility: visible !important;
        transform: none !important;
        transition: none !important;
      }
      :root { --motion-route: 5s; }`,
  });
  await page.evaluate(() => document.fonts.ready);
  const item = page.locator('.sidebar a[href="/design-system"]');
  const clip = await item.boundingBox();
  if (!clip) throw new Error("Không tìm thấy mục Design System trong menu");
  const before = await page.screenshot({ clip });
  await page.locator('.sidebar a[href="/user-view"]').click();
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
});
