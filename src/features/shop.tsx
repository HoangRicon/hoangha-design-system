"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import Rating from "@mui/material/Rating";
import {
  Card,
  Button,
  Field,
  SelectField,
  ComboBox,
  Icon,
  Tile,
  Avatar,
  Badge,
  Switch,
  Progress,
  useToast,
  foldText,
  tones,
} from "@/ui";
import { useStored, useTheme } from "@/ui/theme";
import { avatar, invoices, members, sales } from "./data";
import { Example } from "./library";
import { cities } from "./field-playground";
import { brand } from "@/config";
function SalesRecords({ slug }: { slug: string }) {
  const { t } = useTheme(),
    [rows] = useStored("invoices", invoices),
    [id, pick] = useStored("selected-invoice", invoices[0].id),
    [q, search] = useState("");
  const customer = slug.startsWith("customer"),
    active = rows.find((r) => r.id === id) || rows[0],
    detail = slug.endsWith("details");
  if (detail && active)
    return (
      <div className="examples">
        <Example title={(customer ? "Customer #" : "Order #") + active.id}>
          <div className="row">
            <Avatar src={avatar(active.id)} size={54} />
            <div className="grow">
              <h2>{active.name}</h2>
              <p style={{ overflowWrap: "anywhere" }}>{active.email}</p>
            </div>
          </div>
          <hr />
          <div className="row between">
            <h1>${active.amount}</h1>
            <Badge tone={active.status === "Paid" ? "success" : "warning"}>
              {active.status}
            </Badge>
          </div>
          <Link href={customer ? "/customers" : "/orders"}>
            ← {t("Back to list", "Về danh sách")}
          </Link>
        </Example>
        <Example
          title={
            customer
              ? t("Order history", "Lịch sử đơn hàng")
              : t("Shipping activity", "Vận chuyển")
          }
        >
          {customer ? (
            <>
              {rows
                .filter((r) => r.email === active.email)
                .map((r) => (
                  <Link
                    key={r.id}
                    href="/order-details"
                    onClick={() => pick(r.id)}
                  >
                    #{r.id} · ${r.amount}
                  </Link>
                ))}
            </>
          ) : (
            <div className="timeline">
              {[
                "Order placed",
                "Confirmed",
                active.status === "Paid" ? "Shipped" : "Awaiting payment",
              ].map((s, i) => (
                <div key={s} className="row">
                  <span className="grow">{s}</span>
                  <small>0{i + 1}/12</small>
                </div>
              ))}
            </div>
          )}
        </Example>
      </div>
    );
  const visible = rows.filter((r) =>
    foldText([r.name, r.email, r.id, r.status].join(" ")).includes(foldText(q)),
  );
  return (
    <div className="kit-stack">
      <div className="control-grid triple">
        {["Paid", "Pending", "Failed"].map((status, i) => (
          <Card key={status} className="row pad">
            <Tile
              tone={
                ["success", "warning", "danger"][i] as
                  "success" | "warning" | "danger"
              }
              icon={["check", "time", "x"][i]}
            />
            <div>
              <h2>{rows.filter((r) => r.status === status).length}</h2>
              <p>{status}</p>
            </div>
          </Card>
        ))}
      </div>
      <Card>
        <div className="pad">
          <Field
            label={t("Search", "Tìm kiếm")}
            type="search"
            sx={{ maxWidth: 320 }}
            value={q}
            onChange={(e) => search(e.target.value)}
          />
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Email</th>
                <th>Status</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((r) => (
                <tr key={r.id}>
                  <td>#{r.id}</td>
                  <td>
                    <Link
                      href={customer ? "/customer-details" : "/order-details"}
                      onClick={() => pick(r.id)}
                    >
                      {r.name}
                    </Link>
                  </td>
                  <td>{r.email}</td>
                  <td>{r.status}</td>
                  <td>${r.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {!visible.length && (
          <p className="pad">{t("No results", "Không có kết quả")}</p>
        )}
      </Card>
    </div>
  );
}
function InvoiceEditor({ edit }: { edit: boolean }) {
  const { t } = useTheme(),
    [rows, save] = useStored("invoices", invoices),
    [index, pick] = useState(0),
    router = useRouter();
  const active = edit ? rows[index] : undefined;
  return (
    <Card className="pad stack">
      {edit && (
        <SelectField
          label={t("Invoice", "Hóa đơn")}
          value={String(index)}
          options={rows.map((r, i) => ({
            label: "#" + r.id + " · " + r.name,
            value: String(i),
          }))}
          onChange={(e) => pick(Number(e.target.value))}
        />
      )}
      <form
        key={active?.id ?? "new"}
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget),
            item = {
              name: String(f.get("name")),
              email: String(f.get("email")),
              amount: Number(f.get("amount")).toFixed(2),
              status: String(f.get("status")),
              id: active?.id ?? Date.now(),
            };
          save(
            active
              ? rows.map((r) => (r.id === active.id ? item : r))
              : [item, ...rows],
          );
          router.push("/invoice");
        }}
      >
        <div className="control-grid">
          <Field
            name="name"
            required
            defaultValue={active?.name}
            label={t("Customer", "Khách hàng")}
          />
          <Field
            name="email"
            required
            defaultValue={active?.email}
            type="email"
            label="Email"
          />
          <Field
            name="amount"
            required
            defaultValue={active?.amount}
            type="number"
            min="0"
            step=".01"
            start="$"
            label={t("Total", "Tổng tiền")}
          />
          <SelectField
            name="status"
            options={["Paid", "Pending", "Failed"]}
            defaultValue={active?.status ?? "Pending"}
            label={t("Status", "Trạng thái")}
          />
        </div>
        <div className="row">
          <Button type="submit">{t("Save", "Lưu")}</Button>
          <Link href="/invoice">{t("Cancel", "Hủy")}</Link>
        </div>
      </form>
    </Card>
  );
}
function ShopExtras({ slug }: { slug: string }) {
  const { t } = useTheme(),
    toast = useToast(),
    [reviews, moderate] = useStored("approved", [
      true,
      false,
      true,
      false,
      true,
    ]),
    [store, save] = useStored("store", {
      name: brand.name,
      city: "Hà Nội",
      currency: "VND",
    }),
    [active, select] = useState(0),
    [done, finish] = useState(false);
  if (slug === "reviews")
    return (
      <Card className="stack pad">
        <div className="row between wrap">
          <div className="row">
            <h1>4.6</h1>
            <Rating precision={0.1} value={4.6} readOnly />
          </div>
          <span>
            {reviews.filter(Boolean).length} / {reviews.length}{" "}
            {t("published", "đã đăng")}
          </span>
        </div>
        <hr />
        {sales.map(([name], i) => (
          <div className="row wrap" key={name}>
            <Avatar src={avatar(i)} />
            <div className="grow">
              <h3>{name}</h3>
              <small>{members[i][0]}</small>
            </div>
            <Rating size="small" value={i % 2 ? 4 : 5} readOnly />
            <Switch
              label={name}
              checked={reviews[i]}
              onCheckedChange={(v) =>
                moderate(reviews.map((r, j) => (i === j ? v : r)))
              }
            />
          </div>
        ))}
      </Card>
    );
  if (slug === "user-view") {
    const [name, job, project] = members[active];
    return (
      <div className="examples">
        <Example title={t("Profile", "Hồ sơ")}>
          <SelectField
            label={t("User", "Người dùng")}
            options={members.map(([n], i) => ({ label: n, value: String(i) }))}
            value={String(active)}
            onChange={(e) => select(Number(e.target.value))}
          />
          <div className="row">
            <Avatar src={avatar(active)} size={68} />
            <div>
              <h2>{name}</h2>
              <small>{job}</small>
            </div>
          </div>
        </Example>
        <Example title={t("Projects", "Dự án")}>
          <h3>{project}</h3>
          <Progress value={45 + active * 9} />
          <Link href="/kanban">Kanban →</Link>
        </Example>
      </div>
    );
  }
  if (slug === "referrals")
    return (
      <div className="examples">
        <Example title={t("Invite friends", "Giới thiệu bạn bè")}>
          <Field
            label={t("Referral link", "Liên kết giới thiệu")}
            value={brand.inviteUrl}
            readOnly
          />
          <Button
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(brand.inviteUrl);
                toast(t("Copied", "Đã sao chép"));
              } catch {
                toast(t("Copy the link above", "Sao chép liên kết ở trên"));
              }
            }}
          >
            {t("Copy link", "Chép liên kết")}
          </Button>
        </Example>
        <Example title={t("Referred users", "Đã giới thiệu")}>
          {members.map(([name], i) => (
            <div key={name} className="row">
              <Avatar src={avatar(i)} size={30} />
              <span className="grow">{name}</span>
              <Badge tone={i < 3 ? "success" : "warning"}>
                {i < 3 ? "Joined" : "Pending"}
              </Badge>
            </div>
          ))}
        </Example>
      </div>
    );
  if (slug === "payment")
    return (
      <div className="examples">
        <Example title={t("Payment method", "Phương thức thanh toán")}>
          <SelectField
            label={t("Method", "Phương thức")}
            options={["Demo card •• 4242", "Demo wallet"]}
            defaultValue="Demo card •• 4242"
          />
          <Field label="Email" readOnly value="alex@example.com" />
          <p>
            {t(
              "Local preview only. No charge.",
              "Bản xem thử tại máy. Không thu tiền.",
            )}
          </p>
        </Example>
        <Example title={t("Team plan", "Gói nhóm")}>
          <h1>$99</h1>
          <Button disabled={done} onClick={() => finish(true)}>
            {done
              ? t("Demo complete", "Đã xem thử")
              : t("Preview payment", "Xem thử thanh toán")}
          </Button>
        </Example>
      </div>
    );
  if (slug === "landing")
    return (
      <div className="kit-stack">
        <Card className="award-card">
          <div className="stack grow">
            <h1>{brand.name} · Design System</h1>
            <p>
              {t(
                "Build a workspace with reusable forms, tables and charts.",
                "Lắp ghép các biểu mẫu, bảng và biểu đồ dùng chung.",
              )}
            </p>
            <div>
              <Link href="/design-system" className="btn solid">
                {t("Explore components", "Xem thư viện")}
              </Link>
            </div>
          </div>
          <img alt="" src="/images/illustrations/man-with-laptop.png" />
        </Card>
        <div className="control-grid triple">
          {[
            ["Forms", "inputs", "detail"],
            ["Charts", "recharts", "line-chart"],
            ["Tables", "react-table", "table"],
          ].map(([n, s, icon]) => (
            <Link href={"/" + s} key={s}>
              <Card className="pad row">
                <Tile icon={icon} />
                <h2 className="grow">{n}</h2>
                <Icon name="chevron-right" />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    );
  return (
    <Card className="pad stack">
      <h2>{t("Store details", "Thông tin cửa hàng")}</h2>
      <form
        className="stack"
        key={JSON.stringify(store)}
        onSubmit={(e) => {
          e.preventDefault();
          const f = new FormData(e.currentTarget);
          save({
            name: String(f.get("name")),
            city: String(f.get("city")),
            currency: String(f.get("currency")),
          });
          toast(t("Saved", "Đã lưu"));
        }}
      >
        <Field
          required
          name="name"
          label={t("Name", "Tên cửa hàng")}
          defaultValue={store.name}
        />
        <ComboBox
          label={t("City", "Thành phố")}
          freeSolo
          name="city"
          options={cities}
          defaultValue={store.city}
        />
        <SelectField
          name="currency"
          label={t("Currency", "Tiền tệ")}
          options={["VND", "USD", "EUR"]}
          defaultValue={store.currency}
        />
        <div>
          <Button type="submit">{t("Save", "Lưu")}</Button>
        </div>
      </form>
    </Card>
  );
}
export default function Shop({ slug }: { slug: string }) {
  if (
    ["orders", "order-details", "customers", "customer-details"].includes(slug)
  )
    return <SalesRecords slug={slug} />;
  if (slug.endsWith("-invoice"))
    return <InvoiceEditor edit={slug === "edit-invoice"} />;
  return <ShopExtras slug={slug} />;
}
