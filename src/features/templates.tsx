"use client";
import { Field, SelectField } from "@/ui";
import Link from "next/link";
import { useState } from "react";
import {
  Accordions,
  Badge,
  Button,
  Card,
  CardHeader,
  Icon,
  Progress,
  Tile,
  tones,
} from "@/ui";
import { useStored, useTheme } from "@/ui/theme";
import { invoices, sales, volume } from "./data";
import {
  Countries,
  Earnings,
  InvoiceTable,
  Metrics,
  Overview,
  Products,
  SalesAnalytics,
  Stats,
  Team,
} from "./dashboard";
import { Example } from "./library";
export function Analytics() {
  const { t } = useTheme();
  return (
    <div className="dashboard">
      <Card className="welcome">
        <div className="stack">
          <h2 className="primary">
            {t("Congratulations John! 🎉", "Chúc mừng John! 🎉")}
          </h2>
          <p>
            {t(
              "You have done 72% more sales today. Check your new badge in your profile.",
              "Doanh số hôm nay của bạn đã tăng 72%. Xem huy hiệu mới trong hồ sơ.",
            )}
          </p>
          <Link href="/profile">{t("View profile", "Xem hồ sơ")} →</Link>
        </div>
        <img src="/images/illustrations/man-with-laptop.png" alt="" />
      </Card>
      <div className="mini-grid">
        {["Profit", "Sales"].map((n, i) => (
          <Card className="pad stack" key={n}>
            <img
              width="42"
              alt=""
              src={
                "/images/icons/unicons/" +
                (i ? "wallet-info" : "chart-success") +
                ".png"
              }
            />
            <div>
              {n}
              <h1>{i ? "$4,679" : "$12,628"}</h1>
            </div>
            <span className="success">{i ? "↑ 28.42%" : "↑ 72.80%"}</span>
          </Card>
        ))}
      </div>
      <Overview />
      <SalesAnalytics />
      <Earnings />
      <Team />
      <InvoiceTable />
    </div>
  );
}
export function Commerce({ slug }: { slug: string }) {
  const { t } = useTheme(),
    [rows] = useStored("invoices", invoices),
    [selected, pick] = useState(0);
  if (slug === "preview") {
    const row = rows[selected] || rows[0];
    return row ? (
      <Card className="pad stack">
        <div className="row between wrap">
          <h1>
            {t("Invoice", "Hóa đơn")} #{row.id}
          </h1>
          <SelectField
            label={t("Customer", "Khách hàng")}
            value={String(selected)}
            onChange={(e) => pick(+e.target.value)}
            options={rows.map((r, i) => ({ value: String(i), label: r.name }))}
            sx={{ maxWidth: 235 }}
          />
        </div>
        <hr />
        <h2>{row.name}</h2>
        {row.email}
        <div className="row between">
          <Badge>{row.status}</Badge>
          <h1>${row.amount}</h1>
        </div>
        <hr />
        <div>
          <Button onClick={() => window.print()}>
            {t("Print", "In hóa đơn")}
          </Button>
        </div>
      </Card>
    ) : (
      <Link href="/invoice">{t("Create invoice", "Tạo hóa đơn")}</Link>
    );
  }
  return (
    <div className="dashboard">
      <Overview />
      <Earnings />
      <Metrics />
      <Card className="products">
        <Products rows={sales} title="Sales" />
        <Products rows={volume} title="Volume" />
      </Card>
      <Countries />
    </div>
  );
}
const courses = [
  "Design fundamentals",
  "Building accessible components",
  "Responsive layouts",
  "Forms and validation",
];
export function Academy({ slug }: { slug: string }) {
  const { t } = useTheme(),
    [values, set] = useStored("lessons", [75, 25, 50, 0]),
    [active, pick] = useStored("activeCourse", 0);
  if (slug === "course-details")
    return (
      <Card className="pad stack">
        <h2>{courses[active]}</h2>
        <Progress value={values[active]} />
        {["Introduction", "Foundations", "Practice", "Review"].map((k, i) => (
          <div key={k} className="row between">
            <Link href={["/docs", "/typography", "/buttons", "/forms"][i]}>
              {i + 1}. {k}
            </Link>
            <Button
              variant="tonal"
              disabled={i * 25 > values[active]}
              onClick={() =>
                set(
                  values.map((v, j) =>
                    active === j ? (v > i * 25 ? i * 25 : (i + 1) * 25) : v,
                  ),
                )
              }
            >
              {values[active] > i * 25
                ? t("Completed", "Hoàn thành")
                : t("Mark complete", "Đánh dấu xong")}
            </Button>
          </div>
        ))}
        <Link href="/courses">{t("All courses", "Tất cả khóa học")}</Link>
      </Card>
    );
  return (
    <div className="stack">
      {slug === "academy" && (
        <div className="board">
          {["Courses", "Completed lessons", "Remaining lessons"].map(
            (title, i) => (
              <Card className="pad stack" key={title}>
                <Tile icon={["book", "check", "time"][i]} tone={tones[i]} />
                <h2>{title}</h2>
                <h1>
                  {
                    [
                      4,
                      values.reduce((a, b) => a + b, 0) / 25,
                      16 - values.reduce((a, b) => a + b, 0) / 25,
                    ][i]
                  }
                </h1>
              </Card>
            ),
          )}
        </div>
      )}
      <div className="examples">
        {courses.map((name, i) => (
          <Card className="stack pad" key={name}>
            <h2>{name}</h2>
            <Progress value={values[i]} />
            <div className="row between">
              {values[i]}%
              <Link onClick={() => pick(i)} href="/course-details">
                {t("View course", "Xem khóa học")} →
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
export function Logistics({ slug }: { slug: string }) {
  const { t } = useTheme(),
    [q, filter] = useState(""),
    rows = [
      ["DHL 018", "Bangkok", "Phuket", 72],
      ["UPS 203", "Hà Nội", "Đà Nẵng", 45],
      ["DHL 956", "Huế", "Hồ Chí Minh", 100],
      ["UPS 471", "Hải Phòng", "Hà Nội", 86],
    ] as const;
  return (
    <div className="stack">
      {slug === "logistics" && (
        <div className="board">
          {["On route", "Delivered", "Vehicles"].map((v, i) => (
            <Card key={v} className="pad stack">
              <Tile icon={["car", "package", "bus"][i]} tone={tones[i]} />
              <h2>{v}</h2>
              <h1>{[3, 1, 4][i]}</h1>
            </Card>
          ))}
        </div>
      )}
      <Card>
        <div className="pad">
          <Field
            type="search"
            sx={{ maxWidth: 320 }}
            label={t("Search", "Tìm kiếm")}
            onChange={(e) => filter(e.target.value)}
          />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {[
                  slug === "shipments" ? "Shipment" : "Vehicle",
                  "From",
                  "To",
                  "Progress",
                ].map((v) => (
                  <th key={v}>{v}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows
                .filter((r) =>
                  r.join(" ").toLowerCase().includes(q.toLowerCase()),
                )
                .map(([id, from, to, v]) => (
                  <tr key={id}>
                    <td>
                      <div className="row">
                        <Tile icon="car" />
                        {id}
                      </div>
                    </td>
                    <td>{from}</td>
                    <td>{to}</td>
                    <td>
                      {v}%
                      <Progress
                        tone={v === 100 ? "success" : "primary"}
                        value={v}
                      />
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
export function PublicPages({ slug }: { slug: string }) {
  const { t } = useTheme(),
    [plan, set] = useStored("plan", 0);
  return slug === "pricing" ? (
    <div className="board">
      {["Basic", "Standard", "Enterprise"].map((p, i) => (
        <Card key={p} className="pad stack">
          <Tile icon={["user", "group", "buildings"][i]} tone={tones[i]} />
          <h2>{p}</h2>
          <h1>
            ${[0, 29, 99][i]} <small>/ {t("month", "tháng")}</small>
          </h1>
          <p>
            {[1, 10, 100][i]} {t("users", "người dùng")}
          </p>
          <Button
            variant={i === plan ? "tonal" : "solid"}
            disabled={plan === i}
            onClick={() => set(i)}
          >
            {plan === i
              ? t("Current plan", "Gói hiện tại")
              : t("Preview plan", "Xem thử gói")}
          </Button>
        </Card>
      ))}
    </div>
  ) : (
    <div className="examples">
      <Example title={t("Getting started", "Bắt đầu")} wide>
        <Accordions
          items={{
            [t("How do I change the theme?", "Đổi giao diện ở đâu?")]: t(
              "Open the gear on the right or choose Theme Customizer in your profile menu.",
              "Mở bánh răng bên phải hoặc chọn Tùy chỉnh giao diện trong menu hồ sơ.",
            ),
            [t("Where are the components?", "Tìm các thành phần ở đâu?")]: (
              <Link href="/design-system">Design System</Link>
            ),
            [t("How do I update my profile?", "Làm sao để sửa hồ sơ?")]: (
              <Link href="/settings">
                {t("Account settings", "Cài đặt tài khoản")}
              </Link>
            ),
          }}
        />
      </Example>
    </div>
  );
}
