import { test, expect } from "@playwright/test";

test("Nhãn nổi hoạt động khi focus, nhập, xóa và đổi trạng thái", async ({
  page,
}) => {
  await page.goto("/design-system");
  const field = page.getByRole("textbox", { name: "Full name" }),
    label = page.locator(".play-fields label").first();
  await expect(label).toHaveAttribute("data-shrink", "false");
  const before = await field.boundingBox();
  await field.click();
  await expect(label).toHaveAttribute("data-shrink", "true");
  await expect(label).toHaveCSS("transition-duration", /0\.25s/);
  await field.fill("Hoàng Hà");
  await field.blur();
  await expect(label).toHaveAttribute("data-shrink", "true");
  expect((await field.boundingBox())?.height).toBe(before?.height);
  await field.clear();
  await field.blur();
  await expect(label).toHaveAttribute("data-shrink", "false");
  await page.getByRole("button", { name: "Filled", exact: true }).click();
  await expect(page.locator(".play-fields .MuiFilledInput-root")).toHaveCount(
    3,
  );
  await page.getByRole("button", { name: "Small", exact: true }).click();
  await page.getByRole("button", { name: "View code", exact: true }).click();
  await expect(page.locator(".code-dialog pre")).toContainText(
    'variant="filled" size="medium"',
  );
});
test("Combobox tìm không dấu, chọn bằng phím, xóa và tải gợi ý", async ({
  page,
}) => {
  await page.goto("/autocomplete");
  const city = page.getByRole("combobox", { name: "City", exact: true });
  await city.fill("da nang");
  await expect(page.getByRole("option")).toHaveCount(1);
  await expect(page.getByRole("option", { name: "Đà Nẵng" })).toBeVisible();
  await city.press("Enter");
  await expect(city).toHaveValue("Đà Nẵng");
  await city.hover();
  await page
    .getByRole("button", { name: "Clear", exact: true })
    .first()
    .click();
  await expect(city).toHaveValue("");
  await city.press("Escape");
  const asyncField = page.getByRole("combobox", { name: "Load on open" });
  await asyncField.click();
  await expect(page.getByText("Loading…", { exact: true })).toBeVisible();
  await expect(page.getByRole("option", { name: "Hà Nội" })).toBeVisible();
  await asyncField.press("Escape");
  const multi = page.getByRole("combobox", { name: "Checkboxes" });
  await multi.click();
  await page.getByRole("option", { name: "React", exact: true }).click();
  await page.getByRole("option", { name: "Angular", exact: true }).click();
  await multi.press("Escape");
  await expect(
    page
      .locator(".MuiAutocomplete-root")
      .filter({ has: multi })
      .locator(".MuiChip-root"),
  ).toHaveCount(2);
});
test("Select thường và Select trong hộp thoại", async ({ page }) => {
  await page.goto("/select");
  await page.getByRole("combobox", { name: "Outlined" }).click();
  await page.getByRole("option", { name: "Editor", exact: true }).click();
  await expect(page.getByRole("combobox", { name: /Outlined/ })).toHaveText(
    "Editor",
  );
  await page.getByRole("button", { name: "Change role" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByRole("combobox").click();
  await page
    .getByRole("option", { name: "Viewer", exact: true })
    .click({ timeout: 4500 });
  await dialog.getByRole("button", { name: "Apply" }).click();
  await expect(page.getByRole("combobox", { name: /Current role/ })).toHaveText(
    "Viewer",
  );
});
test("Loading giữ kích thước, chặn gửi lặp, bỏ qua tác vụ ngắn và thử lại", async ({
  page,
}) => {
  await page.goto("/loading");
  await page.locator('html[data-motion="ready"]').waitFor();
  const btn = page.getByRole("button", { name: "Save", exact: true }),
    box = await btn.boundingBox();
  await btn.click();
  await expect(btn).toBeDisabled();
  await expect(btn).toHaveAttribute("aria-busy", "true");
  expect((await btn.boundingBox())?.width).toBe(box?.width);
  await page.evaluate(() => {
    const el = document.querySelector(".busy-cover")!;
    new MutationObserver(() => el.setAttribute("data-tested", "yes")).observe(
      el,
      { attributes: true, attributeFilter: ["data-visible"] },
    );
  });
  await page.getByRole("button", { name: "80 ms" }).click();
  await page.waitForTimeout(350);
  await expect(page.locator(".busy-cover")).not.toHaveAttribute(
    "data-tested",
    "yes",
  );
  await page.getByRole("button", { name: "Simulate error" }).click();
  await expect(page.locator(".busy-cover")).toHaveAttribute(
    "data-visible",
    "true",
  );
  await page.getByRole("button", { name: "Retry" }).click();
  await expect(page.getByText("Dean Hogan")).toBeVisible();
  await expect(page.locator(".busy-area")).toHaveAttribute(
    "aria-busy",
    "false",
  );
});
test("Chọn tệp cục bộ, xóa tệp và từ chối định dạng sai", async ({ page }) => {
  await page.goto("/file-uploader");
  const inputs = page.locator("input[type=file]");
  await expect(inputs).toHaveCount(3);
  const file = {
    name: "sample.txt",
    mimeType: "text/plain",
    buffer: Buffer.from("abc"),
  };
  await inputs.first().setInputFiles(file);
  await expect(page.getByText("sample.txt")).toBeVisible();
  await page.getByLabel("Remove sample.txt").click();
  await expect(page.getByText("sample.txt")).toHaveCount(0);
  await inputs.last().setInputFiles(file);
  await expect(page.getByText(/Check file type/)).toBeVisible();
});
test("Recharts hiển thị sáu biểu đồ và chú giải tương tác", async ({
  page,
}) => {
  await page.goto("/charts/recharts");
  await expect(page.locator(".report-plot .recharts-surface")).toHaveCount(6);
  const key = page.getByRole("button", { name: "Visits", exact: true });
  await key.click();
  await expect(key).toHaveAttribute("aria-pressed", "false");
  await expect(page.locator(".recharts-area")).toHaveCount(2);
});
test("Bảng cho phép lọc, chọn hàng, sửa và đổi trang", async ({ page }) => {
  await page.goto("/react-table");
  const main = page.locator("main");
  await main.getByRole("button", { name: "Next", exact: true }).click();
  await expect(main.getByText("2 / 3")).toBeVisible();
  await main.getByRole("searchbox").fill("ha pham");
  await expect(main.getByText("Hà Phạm")).toBeVisible();
  await main.getByLabel("Select Hà Phạm").check();
  await expect(main.getByText("1 selected")).toBeVisible();
  await main.getByLabel("Edit Hà Phạm").click();
  await page.getByRole("dialog").getByLabel(/Name/).fill("Hà Phạm Minh");
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(main.getByText("Hà Phạm Minh")).toBeVisible();
});
test("Dùng được nhãn nổi tiếng Việt ở giao diện tối trên điện thoại", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.addInitScript(() =>
    localStorage.setItem(
      "sneat.theme.v1",
      JSON.stringify({ mode: "dark", lang: "vi", color: "#0d9394" }),
    ),
  );
  await page.goto("/design-system");
  const name = page.getByRole("textbox", { name: "Họ và tên" });
  await name.focus();
  await expect(page.locator(".play-fields label").first()).toHaveCSS(
    "color",
    "rgb(13, 147, 148)",
  );
  await page.getByRole("combobox", { name: "Thành phố" }).fill("ha noi");
  await page.getByRole("option", { name: "Hà Nội" }).click();
  await expect(page.getByRole("combobox", { name: "Thành phố" })).toHaveValue(
    "Hà Nội",
  );
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    390,
  );
});

test("Ô chọn đợi bộ lọc sẵn sàng khi JavaScript tải muộn", async ({ page }) => {
  let resume!: () => void;
  const blocked = new Promise<void>((resolve) => {
    resume = resolve;
  });
  await page.route("**/_next/static/**/*.js", async (route) => {
    await blocked;
    await route.continue();
  });
  await page.goto("/autocomplete", { waitUntil: "commit" });
  const city = page.getByRole("combobox", { name: "City", exact: true });
  try {
    await expect(city).toBeVisible();
    await expect(city).toHaveAttribute("readonly", "");
  } finally {
    resume();
  }
  await expect(city).toBeEditable();
  await city.fill("da nang");
  await expect(page.getByRole("option")).toHaveCount(1);
  await city.press("Enter");
  await expect(city).toHaveValue("Đà Nẵng");
});
test("Bộ lọc thư viện không làm mất dữ liệu người dùng đang nhập", async ({
  page,
}) => {
  await page.goto("/design-system");
  const name = page.getByRole("textbox", { name: "Full name" });
  await name.fill("Hoàng Hà");
  const search = page.getByRole("searchbox", { name: "Find a component" });
  const before = await search.boundingBox();
  await search.fill("combobox");
  await expect(page.locator(".kit-links a")).toHaveCount(1);
  await expect(name).toHaveValue("Hoàng Hà");
  expect((await search.boundingBox())?.y).toBe(before?.y);
});
test("Thêm sản phẩm từ các component dùng chung và lọc danh mục", async ({
  page,
}) => {
  await page.goto("/add-product");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  await page.getByRole("textbox", { name: /^Name/ }).fill("Bàn phím");
  await page.getByRole("textbox", { name: /^Brand/ }).fill("Hoàng Hà Digital");
  await page.getByRole("combobox", { name: /Category/ }).click();
  await page.getByRole("option", { name: "Accessories" }).click();
  await page.getByRole("spinbutton").fill("98.50");
  await page.getByRole("button", { name: "Save product" }).click();
  await expect(page).toHaveURL(/products$/);
  await page.reload();
  await page.getByRole("searchbox").fill("ban phim");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await expect(page.getByText("Bàn phím")).toBeVisible();
});
test("Form nhiều bước giữ dữ liệu khi quay lại và cho phép làm lại", async ({
  page,
}) => {
  await page.goto("/property-listing");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
  await page.getByRole("textbox", { name: /Listing title/ }).fill("Studio");
  await page.getByRole("combobox", { name: /Type/ }).click();
  await page.getByRole("option", { name: "Apartment" }).click();
  await page.getByRole("spinbutton").fill("750");
  const next = page.getByRole("button", { name: "Next", exact: true });
  await next.click();
  await page
    .getByRole("textbox", { name: /Street address/ })
    .fill("12 Phố Huế");
  await page.getByRole("combobox", { name: /City/ }).fill("ha noi");
  await page.getByRole("option", { name: "Hà Nội" }).click();
  await page.getByRole("textbox", { name: /Phone/ }).fill("0900000000");
  await next.click();
  await expect(page.getByText("Studio", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Back", exact: true }).click();
  await expect(page.getByRole("combobox", { name: /City/ })).toHaveValue(
    "Hà Nội",
  );
  await next.click();
  await page.getByRole("button", { name: "Confirm" }).click();
  await page.getByRole("button", { name: "Start over" }).click();
  await expect(
    page.getByRole("textbox", { name: /Listing title/ }),
  ).toHaveValue("");
});

test("Thông báo chờ đổi sang xác nhận và cho phép đóng", async ({ page }) => {
  await page.goto("/toasts");
  await page.getByRole("button", { name: "Save changes", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Saving");
  await expect(page.getByRole("status")).toContainText("Changes saved");
  await page.getByRole("status").getByLabel("Close").click();
  await expect(page.getByRole("status")).toHaveCount(0);
});
test("Chọn quý hiển thị đúng ngày đầu và cuối", async ({ page }) => {
  await page.goto("/pickers");
  await page.getByRole("combobox", { name: /Quarter/ }).click();
  await page.getByRole("option", { name: /Q2/ }).click();
  await expect(page.getByRole("status")).toContainText("1/4/2026 – 30/6/2026");
});

for (const slug of ["tasks", "inputs"]) {
  test(
    "Nhãn tìm kiếm nằm cạnh biểu tượng khi trống · " + slug,
    async ({ page }) => {
      await page.goto("/" + slug);
      await page.locator("html[data-motion=ready]").waitFor();
      const field = page.getByRole("searchbox", { name: /^Search/ }).first();
      const root = page
        .locator(".MuiFormControl-root")
        .filter({ has: field })
        .first();
      const label = root.locator("label");
      await expect(label).toHaveAttribute("data-shrink", "false");
      const icon = await root.locator(".search-icon").boundingBox(),
        box = await label.boundingBox();
      expect(box!.x).toBeGreaterThan(icon!.x + icon!.width);
      expect(
        Math.abs(box!.y + box!.height / 2 - icon!.y - icon!.height / 2),
      ).toBeLessThan(3);
      await field.focus();
      await expect(label).toHaveAttribute("data-shrink", "true");
      await field.fill("ABC");
      await field.blur();
      await expect(label).toHaveAttribute("data-shrink", "true");
      await field.clear();
      await field.blur();
      await expect(label).toHaveAttribute("data-shrink", "false");
    },
  );
}
