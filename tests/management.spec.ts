import { readFile } from "node:fs/promises";
import { test, expect, type Page } from "@playwright/test";
async function ready(page: Page, path: string) {
  await page.goto(path);
  await expect(page.locator("html")).toHaveAttribute("data-motion", "ready");
}
test("Thẻ Kanban, bảng, Gantt và lịch cùng cập nhật một công việc", async ({
  page,
}) => {
  await ready(page, "/kanban");
  await page
    .getByRole("button", { name: "Add task", exact: true })
    .first()
    .click();
  const form = page.getByRole("dialog");
  await form.getByLabel(/^Title/).fill("Kiểm tra giao diện");
  await form.getByLabel("New step").fill("Xem bố cục");
  await form.getByRole("button", { name: "Add step" }).click();
  await form.getByLabel("Write a comment").fill("Đã xem");
  await form.getByRole("button", { name: "Save", exact: true }).click();
  const card = page
    .locator(".work-card")
    .filter({ hasText: "Kiểm tra giao diện" });
  await expect(form).toHaveCount(0);
  await expect(card).toContainText("0/1");
  await card.dragTo(page.locator(".lane").nth(1).locator("header"));
  await expect(page.locator(".lane").nth(1)).toContainText(
    "Kiểm tra giao diện",
  );
  await page.locator(".work-views").getByText("Task list").click();
  await page.getByRole("searchbox").fill("kiem tra giao dien");
  await expect(page.locator("tbody tr")).toHaveCount(1);
  await expect(page.locator("tbody")).toContainText("In progress");
  await page.locator(".work-views").getByText("Gantt").click();
  const row = page
    .locator(".time-line")
    .filter({ hasText: "Kiểm tra giao diện" });
  await expect(row).toBeVisible();
  await row.locator(".gantt-bar").click();
  await expect(form).toContainText("Đã xem");
  await form.getByLabel("Xem bố cục").check();
  await form.getByLabel("Progress (%)").fill("75");
  await form.getByRole("button", { name: "Save", exact: true }).click();
  await expect(row.locator(".gantt-bar")).toHaveText("75%");
  await page.locator(".work-views").getByText("Calendar").click();
  await page.getByRole("button", { name: "List", exact: true }).click();
  await expect(
    page.locator(".fc-list-event").filter({ hasText: "Kiểm tra giao diện" }),
  ).toBeVisible();
  await page.reload();
  await page.locator(".work-views").getByText("Kanban").click();
  await expect(card).toContainText("1/1");
});
test("Lịch hỗ trợ tạo, sửa, lọc, chuyển chế độ và xóa sự kiện", async ({
  page,
}) => {
  await ready(page, "/calendar");
  await page.locator(".plan-add button").click();
  const form = page.getByRole("dialog");
  await form.getByLabel(/^Title/).fill("Weekly workshop");
  await form.getByLabel("All day").uncheck();
  await form.getByRole("button", { name: "Save", exact: true }).click();
  await page.locator(".plan-modes").getByText("Week", { exact: true }).click();
  await expect(page.locator(".fc-timeGridWeek-view")).toBeVisible();
  await page.locator(".plan-modes").getByText("Day", { exact: true }).click();
  await expect(page.locator(".fc-timeGridDay-view")).toBeVisible();
  await page.locator(".plan-modes").getByText("List", { exact: true }).click();
  const event = page
    .locator(".fc-list-event")
    .filter({ hasText: "Weekly workshop" });
  await expect(event).toBeVisible();
  await page.getByLabel("Meetings", { exact: true }).uncheck();
  await expect(event).toHaveCount(0);
  await page.getByLabel("Meetings", { exact: true }).check();
  await event.click();
  await form.getByLabel(/^Title/).fill("Workshop 2");
  await form.getByRole("button", { name: "Save", exact: true }).click();
  await page
    .locator(".fc-list-event")
    .filter({ hasText: "Workshop 2" })
    .click();
  await form.getByRole("button", { name: "Delete", exact: true }).click();
  await page
    .getByRole("dialog", { name: "Confirm deletion" })
    .getByRole("button", { name: "Delete" })
    .click();
  await expect(
    page.locator(".fc-list-event").filter({ hasText: "Workshop 2" }),
  ).toHaveCount(0);
});
test("Bảng người dùng có lọc, sắp xếp, điều chỉnh cột, xuất và lưu", async ({
  page,
}) => {
  await ready(page, "/users");
  const table = page.locator(".ds-grid");
  await expect(table.locator("tbody tr")).toHaveCount(10);
  await table.getByRole("button", { name: "Next page" }).click();
  await expect(table.locator("tbody tr")).toHaveCount(5);
  await page.getByRole("searchbox").fill("ngoc ha");
  await expect(table.locator("tbody tr")).toHaveCount(1);
  await table.getByLabel("Select Ngọc Hà").check();
  const [file] = await Promise.all([
    page.waitForEvent("download"),
    table.getByRole("button", { name: "Export" }).click(),
  ]);
  expect(file.suggestedFilename()).toMatch(/csv$/);
  const csv = await readFile(await file.path(), "utf8");
  expect(csv).toContain("Ngọc Hà");
  expect(csv).toContain("@example.com");
  expect(csv.split("\r\n")).toHaveLength(2);
  await table.getByRole("button", { name: "Columns" }).click();
  await page.locator(".grid-options").getByLabel("Plan").uncheck();
  await page.keyboard.press("Escape");
  await expect(table.getByRole("columnheader", { name: "Plan" })).toHaveCount(
    0,
  );
  await table.getByLabel("Edit Ngọc Hà").click();
  const form = page.getByRole("dialog");
  await form.getByLabel(/^Name/).fill("Hà Ngọc");
  await form.getByRole("combobox", { name: /Role/ }).click();
  await page.getByRole("option", { name: "Editor" }).click();
  await form.getByRole("button", { name: "Save", exact: true }).click();
  await page.reload();
  await page.getByRole("searchbox").fill("ha ngoc");
  await expect(table.locator("tbody")).toContainText("Editor");
  await table.getByRole("button", { name: "User", exact: true }).click();
  await expect(table.locator("th[aria-sort=ascending]")).toHaveCount(1);
});
test("Không làm mất dữ liệu Kanban và sự kiện từ bản cũ", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "sneat.tasks",
      JSON.stringify([{ name: "Original", status: 2 }]),
    );
    localStorage.setItem(
      "sneat.events",
      JSON.stringify({ "2026-12-16": ["Họp cũ"] }),
    );
  });
  await ready(page, "/kanban");
  await expect(page.locator(".lane").last()).toContainText("Original");
  await page.getByRole("button", { name: "Original", exact: true }).click();
  await page.getByRole("menuitem", { name: "In progress" }).click();
  await expect(page.locator(".lane").nth(1)).toContainText("Original");
  expect(
    await page.evaluate(() =>
      JSON.parse(localStorage.getItem("sneat.work.v2")!).map(
        (v: { title: string }) => v.title,
      ),
    ),
  ).toEqual(["Original", "Họp cũ"]);
});

test("Kéo thanh Gantt đổi ngày và cập nhật giờ phân bổ sau khi tải lại", async ({
  page,
}) => {
  await ready(page, "/gantt");
  await page.getByRole("button", { name: "Add task", exact: true }).click();
  const form = page.getByRole("dialog");
  await form.getByLabel(/^Title/).fill("Gantt time");
  await form.getByLabel("Effort (hours)").fill("10");
  await form.getByRole("button", { name: "Save", exact: true }).click();
  await expect(form).toHaveCount(0);
  const row = page.locator(".time-line").filter({ hasText: "Gantt time" });
  const target = row.locator(".time-days [data-date]").nth(8);
  const date = await target.getAttribute("data-date");
  await row.locator(".gantt-bar").dragTo(target);
  await expect(row.locator(".gantt-bar")).toHaveAttribute(
    "title",
    "Gantt time · " + date + " – " + date,
  );
  await page.reload();
  await expect(row.locator(".gantt-bar")).toHaveAttribute(
    "title",
    "Gantt time · " + date + " – " + date,
  );
  await page.locator(".work-views").getByText("Workload").click();
  const group = page
    .locator(".resource-group")
    .filter({ hasText: "Gantt time" });
  await expect(group.locator(".resource-cell").nth(8)).toHaveClass(/over/);
  await page.getByRole("button", { name: "4 weeks", exact: true }).click();
  await expect(group.locator(".resource-cell")).toHaveCount(28);
  await page.getByRole("button", { name: "1 week", exact: true }).click();
  await expect(page.locator(".time-head .time-days span")).toHaveCount(7);
});
test("Lưu nháp sản phẩm khi mới nhập tên, mở lại và đăng từ danh sách", async ({
  page,
}) => {
  await ready(page, "/add-product");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page).toHaveURL(/add-product$/);
  await page.getByRole("textbox", { name: /^Name/ }).fill("Draft example");
  await page.getByRole("button", { name: "Save draft" }).click();
  await expect(page).toHaveURL(/products$/);
  const row = page.locator("tbody tr").filter({ hasText: "Draft example" });
  await expect(row.locator(".badge")).toHaveText("Draft");
  await row.locator(".grid-title").click();
  await expect(page.locator("main h1")).toHaveCount(1);
  await page.getByRole("textbox", { name: /^Brand/ }).fill("Test");
  await page.getByRole("spinbutton").fill("20");
  await page.getByRole("combobox", { name: /Category/ }).click();
  await page.getByRole("option", { name: "Mobile", exact: true }).click();
  await page.getByRole("combobox", { name: /Status/ }).click();
  await page.getByRole("option", { name: "Published" }).click();
  await page.getByRole("button", { name: "Save product" }).click();
  await expect(row.locator(".badge")).toHaveText("Published");
});

test("Trên màn hình 320 px, lịch hiện đủ chế độ và tạo sự kiện ở ngày đang xem", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.addInitScript(() =>
    localStorage.setItem(
      "sneat.theme.v1",
      JSON.stringify({ lang: "vi", mode: "dark", skin: "bordered" }),
    ),
  );
  await ready(page, "/calendar");
  const modes = page.locator(".plan-main .plan-modes");
  await expect(modes.getByRole("button")).toHaveCount(4);
  expect(await modes.evaluate((e) => e.scrollWidth <= e.clientWidth + 1)).toBe(
    true,
  );
  await modes.getByRole("button", { name: "Ngày", exact: true }).click();
  const col = page
    .locator(".fc-timeGridDay-view .fc-timegrid-col[data-date]")
    .first();
  const first = await col.getAttribute("data-date");
  await page
    .locator(".plan-main")
    .getByRole("button", { name: "Sau", exact: true })
    .click();
  await expect(col).not.toHaveAttribute("data-date", first!);
  const next = await col.getAttribute("data-date");
  await page.getByRole("button", { name: "Thêm sự kiện" }).click();
  const form = page.getByRole("dialog");
  await expect(form.getByLabel(/^Bắt đầu/)).toHaveValue(next!);
  await form.getByLabel("Cả ngày").uncheck();
  await form.getByLabel(/^Từ giờ/).fill("");
  await expect(form.getByLabel(/^Đến giờ/)).toBeVisible();
});
