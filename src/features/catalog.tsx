"use client";
import Link from "next/link";
import { useState } from "react";
import {
  components,
  formEntries,
  foundation,
  pages,
  type Entry,
} from "./navigation";
import { useTheme } from "@/ui/theme";
import { Card, Icon, Tile, Field, Button, foldText, type Tone } from "@/ui";
import { FieldPlayground } from "./field-playground";
const rows = (...slugs: string[]) =>
  slugs.map((slug) => pages.find((p) => p[2] === slug)!);
const groups: [string, string, string, Tone, Entry[]][] = [
  [
    "Management views",
    "Màn hình quản lý",
    "briefcase",
    "primary",
    rows("users", "tasks", "kanban", "calendar", "gantt", "workload"),
  ],
  ["Form elements", "Trường dữ liệu", "detail", "primary", formEntries],
  [
    "Feedback & loading",
    "Phản hồi và tải dữ liệu",
    "loader-circle",
    "info",
    rows(
      "loading",
      "progress",
      "spinners",
      "alerts",
      "snackbar",
      "toasts",
      "dialogs",
      "drawer",
      "tooltips",
    ),
  ],
  ["Foundation", "Nền tảng", "layer", "warning", foundation],
  [
    "Components",
    "Thành phần",
    "cube-alt",
    "success",
    components
      .filter(
        (p) =>
          ![
            "loading",
            "progress",
            "spinners",
            "alerts",
            "snackbar",
            "toasts",
            "dialogs",
            "drawer",
            "tooltips",
          ].includes(p[2]),
      )
      .concat(rows("timeline", "dividers", "scrollbar")),
  ],
  [
    "Tables & charts",
    "Bảng và biểu đồ",
    "bar-chart-alt-2",
    "primary",
    rows(
      "mui-table",
      "react-table",
      "tables",
      "recharts",
      "analytics-charts",
      "charts",
      "statistics",
    ),
  ],
  [
    "Patterns",
    "Mẫu giao diện",
    "layout",
    "danger",
    rows(
      "forms",
      "validation",
      "form-wizard",
      "cards",
      "advanced-cards",
      "card-actions",
      "gamification",
      "dialog-examples",
      "layouts",
      "login",
      "register-steps",
      "settings",
    ),
  ],
];
const aliases: Record<string, string> = {
  inputs: "textbox textfield input floating label nhãn nổi",
  autocomplete: "combobox combo box multiselect select",
  select: "dropdown",
  pickers: "datepicker timepicker",
  loading: "skeleton shimmer loading busy spinner",
  carousel: "swiper slides",
  dropdowns: "menu",
};
export function Catalog() {
  const { t } = useTheme(),
    [q, set] = useState("");
  const term = foldText(q);
  const filtered = groups
    .map(([en, vi, icon, tone, items]) => ({
      title: t(en, vi),
      icon,
      tone,
      items: items.filter((row) =>
        foldText([en, vi, ...row, aliases[row[2]]].join(" ")).includes(term),
      ),
    }))
    .filter((g) => g.items.length);
  return (
    <div className="kit-stack">
      <FieldPlayground />
      <div className="row between wrap kit-search">
        <div className="row">
          <h2>{t("Component library", "Thư viện thành phần")}</h2>
          <span className="muted">
            {filtered.reduce((n, g) => n + g.items.length, 0)}
          </span>
        </div>
        <div className="row">
          <Field
            label={t("Find a component", "Tìm thành phần")}
            type="search"
            value={q}
            onChange={(e) => set(e.target.value)}
            end={<Icon name="search" size={19} />}
            sx={{ width: 300, maxWidth: "100%" }}
          />
          <Link className="row" href="/docs">
            <Icon name="book-open" size={18} />
            {t("Guide", "Hướng dẫn")}
          </Link>
        </div>
      </div>
      <div className="kit-groups">
        {filtered.map(({ title, icon, tone, items }) => (
          <Card key={title} className="kit-group">
            <div className="card-head">
              <Tile icon={icon} tone={tone} size={36} />
              <h2 className="grow">{title}</h2>
              <small className="muted">{items.length}</small>
            </div>
            <div className="kit-links">
              {items.map(([en, vi, s]) => (
                <Link key={s} href={"/" + s}>
                  {t(en, vi)}
                  <Icon name="chevron-right" size={18} />
                </Link>
              ))}
            </div>
          </Card>
        ))}
      </div>
      {!filtered.length && (
        <Card className="pad stack">
          <p>{t("No components found", "Không tìm thấy thành phần")}</p>
          <div>
            <Button variant="tonal" onClick={() => set("")}>
              {t("Clear search", "Xóa tìm kiếm")}
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
