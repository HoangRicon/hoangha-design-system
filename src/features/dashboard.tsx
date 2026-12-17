"use client";
import { Field, SelectField } from "@/ui";
import { ProductIcon } from "@/ui/product-icon";
import { ReactNode, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Avatar,
  Badge,
  Button,
  Card,
  CardHeader,
  Icon,
  IconButton,
  Menu,
  Modal,
  Progress,
  Tile,
  Tone,
  tones,
  useToast,
} from "@/ui";
import {
  HeatMap,
  RatingChart,
  Ring,
  SalesColumns,
  SessionsChart,
  WeekBars,
} from "@/ui/charts";
import { useStored, useTheme } from "@/ui/theme";
import {
  Product,
  countries,
  invoices,
  members,
  sales,
  volume,
  avatar,
} from "./data";
export function More({ label }: { label: string }) {
  const router = useRouter();
  const { t } = useTheme(),
    toast = useToast();
  return (
    <Menu
      trigger={<IconButton name="dots-vertical-rounded" label={label} />}
      items={[
        {
          label: t("Share", "Chia sẻ"),
          action: async () => {
            try {
              await navigator.clipboard.writeText(location.href);
              toast(t("Link copied", "Đã sao chép liên kết"));
            } catch {
              toast(location.href);
            }
          },
        },
        { label: t("Refresh", "Tải lại"), action: () => router.refresh() },
        {
          label: t("Export", "Xuất dữ liệu"),
          action: () => {
            const a = document.createElement("a");
            a.href = URL.createObjectURL(
              new Blob([document.getElementById(label)?.innerText || label], {
                type: "text/plain;charset=utf-8",
              }),
            );
            a.download = label + ".txt";
            a.click();
            URL.revokeObjectURL(a.href);
          },
        },
      ]}
    />
  );
}
function Panel({
  title,
  subtitle,
  children,
  className = "",
  action,
}: {
  title: string;
  subtitle?: ReactNode;
  children: ReactNode;
  className?: string;
  action?: ReactNode;
}) {
  return (
    <Card id={title} className={className}>
      <CardHeader
        title={title}
        subtitle={subtitle}
        action={action ?? <More label={title} />}
      />
      {children}
    </Card>
  );
}
export function Ratings() {
  const { t } = useTheme();
  const [score, set] = useStored("rating", 4);
  return (
    <Panel
      title={t("Customer Ratings", "Đánh giá khách hàng")}
      className="ratings"
    >
      <div className="rating-text">
        <div className="score">
          <strong>{score.toFixed(1)}</strong>
          {[1, 2, 3, 4, 5].map((i) => (
            <button
              key={i}
              aria-label={i + " / 5"}
              aria-pressed={score === i}
              onClick={() => set(i)}
              style={{ color: i <= score ? "var(--warning)" : "var(--border)" }}
            >
              <Icon name="bxs-star" size={22} />
            </button>
          ))}
        </div>
        <div className="row">
          <Badge>+5.0</Badge>
          {t("Points from last month", "Điểm so với tháng trước")}
        </div>
      </div>
      <RatingChart />
    </Panel>
  );
}
export function Overview() {
  const { t } = useTheme();
  return (
    <Panel
      title={t("Overview & Sales Activity", "Tổng quan bán hàng")}
      subtitle={t(
        "Check out each column for more details",
        "Xem chi tiết ở từng cột",
      )}
      className="overview"
    >
      <SalesColumns />
    </Panel>
  );
}
export function Metrics() {
  const { t } = useTheme();
  const order = t("Order", "Đơn hàng");
  return (
    <div className="metrics">
      <Card className="sessions pad">
        {t("Sessions", "Phiên")}
        <strong className="metric-value">2845</strong>
        <SessionsChart />
      </Card>
      <Card id={order} className="order pad">
        <div className="row between">
          <ProductIcon icon="bxs-cube" tone="secondary" />
          <More label={order} />
        </div>
        <p>{order}</p>
        <strong className="metric-value">$1,286</strong>
        <small className="row danger">
          <Icon name="down-arrow-alt" size={19} />
          13.24%
        </small>
      </Card>
      <Card className="leads pad">
        <div>
          <h2>{t("Generated Leads", "Khách tiềm năng")}</h2>
          {t("Monthly Report", "Báo cáo tháng")}
        </div>
        <div>
          <strong className="metric-value">4,234</strong>
          <div className="row success">
            <Icon name="chevron-up" />
            22.3%
          </div>
        </div>
        <Ring value={25} />
      </Card>
    </div>
  );
}
export function Products({ rows, title }: { rows: Product[]; title: string }) {
  const { t } = useTheme();
  return (
    <div className="products-half" id={title}>
      <CardHeader
        title={
          <>
            {t("Top Products by ", "Sản phẩm theo ")}
            <span className="primary">{title}</span>
          </>
        }
        action={<More label={title} />}
      />
      <div className="product-list">
        {rows.map(([name, brand, price, icon, tone, change]) => (
          <div className="row" key={name}>
            <ProductIcon icon={icon} tone={tone} />
            <div className="grow">
              <h3 className="truncate">{name}</h3>
              <small>{brand}</small>
            </div>
            <span className="amount">{price}</span>
            {change && (
              <Badge tone={change.startsWith("-") ? "danger" : "success"}>
                {change}
              </Badge>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
export function Earnings() {
  const { t } = useTheme();
  const list: [string, string, string, string, Tone, string][] = [
    [
      t("Net Profit", "Lợi nhuận"),
      t("12.4k Sales", "12,4k giao dịch"),
      "$1,619",
      "trending-up",
      "primary",
      "18.6%",
    ],
    [
      t("Total Income", "Tổng thu nhập"),
      t("Sales, Affiliation", "Bán hàng, tiếp thị"),
      "$3,571",
      "dollar",
      "success",
      "39.6%",
    ],
    [
      t("Total Expenses", "Tổng chi phí"),
      t("ADVT, Marketing", "Quảng cáo"),
      "$430",
      "credit-card",
      "secondary",
      "52.8%",
    ],
  ];
  return (
    <Panel
      title={t("Earning Report", "Báo cáo thu nhập")}
      subtitle={t("Weekly Earnings Overview", "Tổng quan thu nhập tuần")}
      className="earnings"
    >
      <div className="earning-list">
        {list.map(([name, detail, price, icon, tone, change]) => (
          <div className="row" key={name}>
            <Tile icon={icon} tone={tone} size={34} />
            <div className="grow">
              <h3 className="truncate">{name}</h3>
              <small className="subtle truncate">{detail}</small>
            </div>
            {price}
            <span className="row">
              <Icon name="chevron-up" size={17} />
              {change}
            </span>
          </div>
        ))}
      </div>
      <WeekBars />
    </Panel>
  );
}
export function SalesAnalytics() {
  const { t } = useTheme();
  const [year, set] = useState(2022);
  return (
    <Panel
      title={t("Sales Analytics", "Phân tích bán hàng")}
      subtitle={
        <div className="row">
          <Badge tone="success">
            {["+17.4%", "+32.1%", "+42.6%"][year - 2020]}
          </Badge>
          {t("Than last year", "So với năm trước")}
        </div>
      }
      className="analytics"
      action={
        <Menu
          trigger={
            <Button variant="tonal">
              {year}
              <Icon name="chevron-down" size={16} />
            </Button>
          }
          items={[2022, 2021, 2020].map((y) => ({
            label: String(y),
            action: () => set(y),
            active: y === year,
          }))}
        />
      }
    >
      <HeatMap year={year} />
    </Panel>
  );
}
export function Countries() {
  const { t } = useTheme();
  return (
    <Panel
      title={t("Sales by Countries", "Doanh số theo quốc gia")}
      subtitle={t("Monthly Sales Overview", "Tổng quan tháng")}
    >
      <div className="countries">
        {countries.map(([flag, country, sales, rate, count]) => (
          <div className="row" key={country}>
            <span className={"flag fi fi-" + flag.toLowerCase()} />
            <div className="grow">
              <div className="row">
                <h3>{sales}</h3>
                <small
                  className={
                    "row " + (rate.startsWith("-") ? "danger" : "success")
                  }
                >
                  <Icon
                    name={rate.startsWith("-") ? "chevron-down" : "chevron-up"}
                    size={17}
                  />
                  {rate}
                </small>
              </div>
              <small>{country}</small>
            </div>
            <strong>{count}</strong>
          </div>
        ))}
      </div>
    </Panel>
  );
}
export function Stats() {
  const { t } = useTheme();
  return (
    <Panel title={t("Sales Stats", "Thống kê bán hàng")} className="stats">
      <Ring large value={75} />
      <div className="row">
        <small>{t("Conversion Ratio", "Tỷ lệ chuyển đổi")}</small>
        <small>{t("Total requirements", "Tổng yêu cầu")}</small>
      </div>
    </Panel>
  );
}
export function Team() {
  const { t } = useTheme();
  return (
    <Panel title={t("Team Members", "Thành viên")} className="team">
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {[
                t("Name", "Tên"),
                t("Project", "Dự án"),
                t("Tasks", "Nhiệm vụ"),
                t("Progress", "Tiến độ"),
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {members.map(([n, r, p, a, b], i) => (
              <tr key={n}>
                <td>
                  <div className="row">
                    <Avatar src={avatar(i)} size={34} />
                    <div>
                      <h3>{n}</h3>
                      <small>{r}</small>
                    </div>
                  </div>
                </td>
                <td>
                  <Badge tone={tones[[0, 2, 4, 3, 1][i]]}>{p}</Badge>
                </td>
                <td>
                  {a}/{b}
                </td>
                <td>
                  <Progress
                    value={Math.round((a / b) * 100)}
                    tone={tones[[0, 2, 4, 3, 1][i]]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Panel>
  );
}
export function InvoiceTable({ editable = false }: { editable?: boolean }) {
  const { t } = useTheme();
  const [rows, save] = useStored("invoices", invoices);
  const [active, set] = useState<(typeof invoices)[number] | null>(null),
    [query, search] = useState("");
  const filtered = rows.filter((r) =>
    (r.name + r.email + r.status).toLowerCase().includes(query.toLowerCase()),
  );
  return (
    <Card className="invoice-table">
      {editable && (
        <div className="row wrap between pad">
          <Field
            type="search"
            sx={{ maxWidth: 320 }}
            label={t("Search", "Tìm kiếm")}
            value={query}
            onChange={(e) => search(e.target.value)}
          />
          <Button
            onClick={() =>
              set({
                name: "",
                email: "",
                status: "Pending",
                amount: "",
                id: Date.now(),
              })
            }
          >
            + {t("New invoice", "Tạo hóa đơn")}
          </Button>
        </div>
      )}
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              {[
                t("Customer", "Khách hàng"),
                t("Amount", "Số tiền"),
                t("Status", "Trạng thái"),
                t("Paid by", "Thanh toán"),
                t("Actions", "Thao tác"),
              ].map((h) => (
                <th key={h}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr key={r.id}>
                <td>
                  <div className="row">
                    <Avatar src={avatar(i)} size={34} />
                    <div>
                      <h3>{r.name}</h3>
                      <small>{r.email}</small>
                    </div>
                  </div>
                </td>
                <td>${r.amount}</td>
                <td>
                  <Badge
                    tone={
                      r.status === "Paid"
                        ? "success"
                        : r.status === "Pending"
                          ? "warning"
                          : "danger"
                    }
                  >
                    {r.status}
                  </Badge>
                </td>
                <td>
                  {i === 2 ? (
                    <Icon name="bxl-paypal" />
                  ) : (
                    <span className="mastercard" aria-label="Mastercard" />
                  )}
                </td>
                <td>
                  <Menu
                    trigger={
                      <IconButton name="dots-vertical-rounded" label={r.name} />
                    }
                    items={[
                      { label: t("Edit", "Chỉnh sửa"), action: () => set(r) },
                      {
                        label: t("Delete", "Xóa"),
                        action: () => {
                          if (confirm(t("Delete invoice?", "Xóa hóa đơn?")))
                            save(rows.filter((v) => v.id !== r.id));
                        },
                      },
                    ]}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && (
          <p className="pad">{t("No invoices found", "Không có hóa đơn")}</p>
        )}
      </div>
      <Modal
        open={!!active}
        onOpenChange={() => set(null)}
        title={t("Invoice", "Hóa đơn")}
      >
        {active && (
          <form
            className="stack pad"
            onSubmit={(e) => {
              e.preventDefault();
              save(
                rows.some((r) => r.id === active.id)
                  ? rows.map((r) => (r.id === active.id ? active : r))
                  : [active, ...rows],
              );
              set(null);
            }}
          >
            {(["name", "email", "amount"] as const).map((k) => (
              <Field
                key={k}
                label={k}
                required
                type={
                  k === "amount" ? "number" : k === "email" ? "email" : "text"
                }
                min="0"
                step=".01"
                value={active[k]}
                onChange={(e) => set({ ...active, [k]: e.target.value })}
              />
            ))}
            <SelectField
              label={t("Status", "Trạng thái")}
              options={["Paid", "Pending", "Failed"]}
              value={active.status}
              onChange={(e) => set({ ...active, status: e.target.value })}
            />
            <Button type="submit">{t("Save", "Lưu")}</Button>
          </form>
        )}
      </Modal>
    </Card>
  );
}
export function Dashboard() {
  const { t } = useTheme();
  return (
    <div className="dashboard">
      <h1 className="sr-only">CRM</h1>
      <Ratings />
      <Overview />
      <Metrics />
      <Card className="products">
        <Products rows={sales} title={t("Sales", "doanh số")} />
        <Products rows={volume} title={t("Volume", "số lượng")} />
      </Card>
      <Earnings />
      <SalesAnalytics />
      <Countries />
      <Stats />
      <Team />
      <InvoiceTable />
    </div>
  );
}
