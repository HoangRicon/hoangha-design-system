"use client";
import { FormFields } from "@/ui";
import { brand } from "@/config";
import Link from "next/link";
import { Catalog } from "./catalog";
import { ReactNode, useState } from "react";
import {
  Accordions,
  Avatar,
  Badge,
  Button,
  Card,
  CardHeader,
  Field,
  Icon,
  IconButton,
  Menu,
  Modal,
  Popover,
  Switch,
  TabGroup,
  Tile,
  Tooltip,
  tones,
  useToast,
} from "@/ui";
import { useStored, useTheme } from "@/ui/theme";
import { pages } from "./navigation";
import { avatar, members } from "./data";
import {
  Earnings,
  Metrics,
  Overview,
  Ratings,
  SalesAnalytics,
  Stats,
} from "./dashboard";
export function Example({
  title,
  children,
  wide = false,
}: {
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  return (
    <Card className={wide ? "wide" : ""}>
      <CardHeader title={title} />
      <div className="example stack">{children}</div>
    </Card>
  );
}
const variantNames = ["solid", "tonal", "outline", "text"] as const;
const controlList = ["User profile", "Billing", "Notifications", "Security"];
const allIcons = [
  "home-smile",
  "user",
  "envelope",
  "calendar",
  "chat",
  "bell",
  "grid",
  "calendar-event",
  "sun",
  "moon",
  "palette",
  "menu",
  "file",
  "book",
  "dollar",
  "chevron-down",
  "edit",
  "copy",
  "check",
  "trash",
  "lock-alt",
  "cog",
  "cart",
  "phone",
  "camera",
  "share-alt",
  "upload",
  "download",
  "printer",
  "time",
  "map",
  "heart",
  "star",
  "search",
  "plus",
  "x",
  "toggle-right",
  "location-plus",
  "gift",
  "package",
  "folder",
  "folder-open",
  "filter",
  "key",
  "shield",
  "message",
  "bar-chart",
  "trending-up",
  "mobile-alt",
  "image",
  "info-circle",
  "credit-card",
  "link",
  "refresh",
  "cloud",
  "customize",
  "data",
  "extension",
  "table",
  "show",
  "hide",
  "globe",
  "box",
  "layer",
  "send",
  "receipt",
  "group",
  "laptop",
  "help-circle",
  "dots-horizontal-rounded",
  "check-circle",
  "error-circle",
];
function copy(value: string, toast: (v: string) => void) {
  navigator.clipboard
    .writeText(value)
    .then(() => toast("Đã sao chép " + value))
    .catch(() => toast(value));
}
function Carousel() {
  const [i, set] = useState(0);
  return (
    <div className="carousel">
      <img
        src={"/images/photo-" + [1, 10, 11, 12][i] + ".png"}
        alt={"Slide " + (i + 1)}
      />
      <IconButton
        name="chevron-left"
        label="Previous"
        onClick={() => set((i + 3) % 4)}
      />
      <IconButton
        name="chevron-right"
        label="Next"
        onClick={() => set((i + 1) % 4)}
      />
      <Badge>{i + 1} / 4</Badge>
    </div>
  );
}
function Buttons() {
  const toast = useToast();
  return (
    <>
      {variantNames.map((v) => (
        <Example key={v} title={v[0].toUpperCase() + v.slice(1) + " buttons"}>
          <div className="row wrap">
            {tones.map((tone) => (
              <Button
                key={tone}
                tone={tone}
                variant={v}
                onClick={() => toast(tone + " · " + v)}
              >
                {tone[0].toUpperCase() + tone.slice(1)}
              </Button>
            ))}
          </div>
        </Example>
      ))}
      <Example title="Icons and states">
        <div className="row wrap">
          <Button onClick={() => toast("Saved")}>
            <Icon name="check" />
            Save
          </Button>
          <Button disabled>Disabled</Button>
          <Button variant="tonal" disabled>
            <span className="spinner" />
            Loading
          </Button>
        </div>
      </Example>
      <Example title="React">
        <pre>{'<Button tone="success" variant="tonal">Save</Button>'}</pre>
      </Example>
    </>
  );
}
function Messages({ slug }: { slug: string }) {
  const [dismissed, set] = useState<string[]>([]),
    toast = useToast();
  return (
    <Example title="Variants" wide>
      <div className={slug === "alerts" ? "stack" : "row wrap"}>
        {tones
          .filter((t) => !dismissed.includes(t))
          .map((tone, i) =>
            slug === "alerts" ? (
              <div
                className="alert row"
                role="alert"
                key={tone}
                data-tone={tone}
              >
                <Icon name="info-circle" />
                <span className="grow">
                  {
                    [
                      "Your profile has been updated.",
                      "A new version is available.",
                      "Invoice paid successfully.",
                      "Check the email address and try again.",
                      "Your trial ends tomorrow.",
                      "Updates are available in Settings.",
                    ][tones.indexOf(tone)]
                  }
                </span>
                <IconButton
                  name="x"
                  label="Dismiss"
                  onClick={() => set([...dismissed, tone])}
                />
              </div>
            ) : slug === "toasts" ? (
              <Button
                tone={tone}
                key={tone}
                onClick={() => toast("Notification · " + tone, { tone })}
              >
                {tone}
              </Button>
            ) : (
              <Badge tone={tone} key={tone}>
                {tone}
                {slug === "chips" && (
                  <IconButton
                    className="tiny"
                    label="Remove"
                    size={16}
                    name="x"
                    onClick={() => set([...dismissed, tone])}
                  />
                )}
              </Badge>
            ),
          )}
      </div>
      {dismissed.length > 0 && (
        <Button variant="text" onClick={() => set([])}>
          Reset
        </Button>
      )}
    </Example>
  );
}
export function Library({ slug }: { slug: string }) {
  const { t, theme, change } = useTheme(),
    toast = useToast(),
    [q, setQ] = useState(""),
    [index, setIndex] = useState(0),
    [open, setOpen] = useState(false);
  if (slug === "design-system") return <Catalog />;
  if (slug === "charts" || slug === "statistics")
    return (
      <div className="dashboard">
        <Ratings />
        <Overview />
        <Metrics />
        {slug === "charts" && (
          <>
            <SalesAnalytics />
            <Stats />
            <Earnings />
          </>
        )}
      </div>
    );
  const items = Object.fromEntries(
    controlList.map((s, i) => [
      s,
      <div key={s} className="stack">
        <p>
          {
            [
              "Manage your name, photo and contact information.",
              "Review invoices and payment status.",
              "Choose how you receive updates.",
              "Review roles and access.",
            ][i]
          }
        </p>
        <Link href={["/settings", "/invoice", "/settings", "/permissions"][i]}>
          View {s.toLowerCase()}
        </Link>
      </div>,
    ]),
  );
  const dialog = ["dialogs", "dialog-examples", "drawer"].includes(slug);
  return (
    <div className="examples">
      {slug === "buttons" && <Buttons />}
      {["alerts", "badges", "chips", "toasts"].includes(slug) && (
        <Messages slug={slug} />
      )}
      {slug === "typography" && (
        <>
          <Example title="Public Sans">
            {[38, 32, 28, 24, 18, 15].map((v, i) => (
              <div className="type-row" key={v}>
                <small>
                  H{i + 1} · {v}px
                </small>
                <strong style={{ fontSize: v, lineHeight: 1.4 }}>
                  Heading {i + 1}
                </strong>
              </div>
            ))}
          </Example>
          <Example title="Text styles">
            {[400, 500, 600, 700].map((w) => (
              <p key={w} style={{ fontWeight: w }}>
                Public Sans {w} · Tiếng Việt có dấu
              </p>
            ))}
            <small>Caption · 13px</small>
            <p className="muted">Secondary text · 15px</p>
            <Link href="/design-system">Link</Link>
          </Example>
        </>
      )}
      {slug === "icons" && (
        <Example title="Boxicons" wide>
          <Field
            type="search"
            label={t("Search icons", "Tìm biểu tượng")}
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
          <div className="icon-grid">
            {allIcons
              .filter((n) => n.includes(q.toLowerCase()))
              .map((n) => (
                <button
                  key={n}
                  onClick={() => copy('<Icon name="' + n + '" />', toast)}
                >
                  <Icon name={n} size={28} />
                  <small>{n}</small>
                </button>
              ))}
          </div>
        </Example>
      )}
      {slug === "cards" && (
        <>
          {[1, 10, 11, 12].map((n, i) => (
            <Card className="photo-card" key={n}>
              <img src={"/images/photo-" + n + ".png"} alt="" />
              <div className="pad stack">
                <h2>
                  {
                    [
                      "Design essentials",
                      "Color and type",
                      "Patterns and layout",
                      "Building components",
                    ][i]
                  }
                </h2>
                <p>
                  Explore{" "}
                  {
                    [
                      "the design system",
                      "Public Sans and text styles",
                      "responsive layouts",
                      "buttons and variants",
                    ][i]
                  }
                  .
                </p>
                <Link
                  href={
                    "/" +
                    ["design-system", "typography", "layouts", "buttons"][i]
                  }
                >
                  View details →
                </Link>
              </div>
            </Card>
          ))}
        </>
      )}
      {slug === "avatars" && (
        <>
          <Example title="Sizes">
            <div className="row wrap">
              {[28, 36, 44, 56, 76].map((n, i) => (
                <Avatar key={n} src={avatar(i)} size={n} />
              ))}
            </div>
          </Example>
          <Example title="Initials">
            <div className="row wrap">
              {tones.map((tone, i) => (
                <span className="tile initials" data-tone={tone} key={tone}>
                  {["AB", "KH", "TE", "LT", "CK", "DH"][i]}
                </span>
              ))}
            </div>
          </Example>
        </>
      )}
      {slug === "accordion" && (
        <Example title="Account">
          <Accordions items={items} />
        </Example>
      )}
      {slug === "tabs" && (
        <Example title="Account tabs" wide>
          <TabGroup items={items} />
        </Example>
      )}
      {slug === "carousel" && (
        <Example title="Image carousel">
          <Carousel />
        </Example>
      )}
      {dialog && (
        <Example title={slug === "drawer" ? "Side drawer" : "Edit profile"}>
          <div>
            <Button onClick={() => setOpen(true)}>
              Open {slug === "drawer" ? "drawer" : "dialog"}
            </Button>
          </div>
          <Modal
            open={open}
            onOpenChange={setOpen}
            drawer={slug === "drawer"}
            title="Edit profile"
          >
            <ProfileForm done={() => setOpen(false)} />
          </Modal>
        </Example>
      )}
      {slug === "dropdowns" && (
        <Example title="Dropdown menu">
          <div>
            <Menu
              trigger={
                <Button>
                  {controlList[index]}
                  <Icon name="chevron-down" />
                </Button>
              }
              items={controlList.map((label, i) => ({
                label,
                active: index === i,
                action: () => setIndex(i),
              }))}
            />
          </div>
          {items[controlList[index]]}
        </Example>
      )}
      {slug === "tooltips" && (
        <Example title="Tooltips & popovers">
          <div className="row wrap">
            <Tooltip label="Copy to clipboard">
              <Button onClick={() => copy(brand.name, toast)}>
                Hover or focus
              </Button>
            </Tooltip>
            <Popover trigger={<Button variant="outline">Click to open</Button>}>
              <div className="pad">
                <h2>Popover</h2>
                <p>Click outside or press Esc to close.</p>
              </div>
            </Popover>
          </div>
        </Example>
      )}
      {["lists", "scrollbar", "timeline", "pagination"].includes(slug) && (
        <Example title="Team members">
          <div className={"stack " + slug}>
            {(slug === "pagination"
              ? members.slice(index * 2, index * 2 + 2)
              : members
            ).map(([name, job, project], i) => (
              <div className="row" key={name}>
                <Avatar src={avatar(members.findIndex((m) => m[0] === name))} />
                <div className="grow">
                  <h3>{name}</h3>
                  <small>{job}</small>
                </div>
                <Badge tone={tones[i]}>{project}</Badge>
              </div>
            ))}
          </div>
          {slug === "pagination" && (
            <div className="row">
              {[0, 1, 2].map((i) => (
                <Button
                  variant={index === i ? "solid" : "tonal"}
                  onClick={() => setIndex(i)}
                  key={i}
                >
                  {i + 1}
                </Button>
              ))}
            </div>
          )}
        </Example>
      )}
      {slug === "navigation" && (
        <Example title="Breadcrumbs & navigation" wide>
          <div className="row wrap">
            <Link href="/">Home</Link> /{" "}
            <Link href="/design-system">Components</Link> / Navigation
          </div>
          <hr />
          <div className="row wrap">
            <h2 className="grow">{brand.name}</h2>
            <Link href="/profile">Profile</Link>
            <Link href="/settings">Settings</Link>
          </div>
        </Example>
      )}
      {slug === "dividers" && (
        <Example title="Dividers">
          <hr />
          <div className="row">
            <hr />
            OR
            <hr />
          </div>
          <hr style={{ borderStyle: "dashed" }} />
        </Example>
      )}
      {slug === "layouts" && (
        <Example title={t("Choose layout", "Chọn bố cục")} wide>
          <div className="row wrap">
            {(["vertical", "horizontal", "collapsed"] as const).map(
              (layout) => (
                <Button
                  key={layout}
                  variant={layout === theme.layout ? "solid" : "tonal"}
                  onClick={() => change({ layout })}
                >
                  {layout}
                </Button>
              ),
            )}
          </div>
          <div className="row">
            {(["compact", "wide"] as const).map((content) => (
              <Button
                key={content}
                variant={content === theme.content ? "solid" : "tonal"}
                onClick={() => change({ content })}
              >
                {content}
              </Button>
            ))}
          </div>
          <hr />
          <div className="row wrap">
            {pages
              .filter((p) =>
                [
                  "without-menu",
                  "without-navbar",
                  "blank",
                  "container",
                  "fluid",
                ].includes(p[2]),
              )
              .map(([en, vi, s]) => (
                <Link key={s} href={"/" + s}>
                  {t(en, vi)}
                </Link>
              ))}
          </div>
        </Example>
      )}
      {slug === "docs" && (
        <Example title="Dùng cho dự án Next.js mới" wide>
          <p>
            Đổi tên và tài khoản mẫu trong <code>src/config.ts</code>. Cấu hình
            màu và bố cục mặc định trong <code>src/ui/preferences.ts</code>.
          </p>
          <p>
            Chọn thành phần trong <Link href="/design-system">thư viện UI</Link>
            . Các thành phần dùng chung lấy màu, kiểu chữ và khoảng cách từ{" "}
            <code>src/styles/tokens.css</code>.
          </p>
          <pre>
            {
              'import { Card, CardHeader, Button } from "@/ui"\n\n<Card>\n  <CardHeader title="Khách hàng" />\n  <div className="pad">\n    <Button tone="primary">Thêm mới</Button>\n  </div>\n</Card>'
            }
          </pre>
          <p>
            Dữ liệu là ví dụ cục bộ. Kết nối dịch vụ xác thực và API trước khi
            triển khai ứng dụng thực tế.
          </p>
          <Link href="/">{brand.name}</Link>
        </Example>
      )}
    </div>
  );
}
export function ProfileForm({ done }: { done?: () => void }) {
  const { t } = useTheme(),
    toast = useToast(),
    [user, save] = useStored("profile", {
      name: "John Doe",
      email: "john@example.com",
      phone: "",
      city: "",
    });
  return (
    <form
      className="pad stack"
      key={JSON.stringify(user)}
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        save({
          name: String(data.get("name")),
          email: String(data.get("email")),
          phone: String(data.get("phone")),
          city: String(data.get("city")),
        });
        toast(t("Changes saved", "Đã lưu thay đổi"));
        done?.();
      }}
    >
      <FormFields<keyof typeof user>
        fields={[
          {
            name: "name",
            label: t("Name", "Họ tên"),
            required: true,
            defaultValue: user.name,
          },
          {
            name: "email",
            label: "Email",
            type: "email",
            required: true,
            defaultValue: user.email,
          },
          {
            name: "phone",
            label: t("Phone", "Điện thoại"),
            type: "tel",
            defaultValue: user.phone,
          },
          {
            name: "city",
            label: t("City", "Thành phố"),
            defaultValue: user.city,
          },
        ]}
      />
      <div className="row">
        <Button type="submit">{t("Save changes", "Lưu thay đổi")}</Button>
        <Button type="reset" variant="outline" tone="secondary">
          {t("Reset", "Đặt lại")}
        </Button>
      </div>
    </form>
  );
}
