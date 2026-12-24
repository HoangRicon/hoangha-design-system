"use client";
import { ReactNode, useState, useEffect, useMemo, ViewTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { brand } from "@/config";
import { ShiftHeaderLink, WorkStatus } from "@/modules/attendance/header";
import { NavigationLoading } from "./navigation-loading";
import { AppFrame, type NavEntry } from "@/ui/layout";
import { Logo } from "@/ui/logo";
import {
  Avatar,
  Field,
  foldText,
  Button,
  Icon,
  IconButton,
  Menu,
  Modal,
  Popover,
} from "@/ui";
import { useTheme, useStored } from "@/ui/theme";
import { nav, pages, href, isAuthPage } from "./navigation";
import { Customizer } from "./customizer";
export function Brand() {
  return (
    <Link href="/" className="brand" aria-label={brand.name}>
      <Logo />
      <span className="brand-type">{brand.name}</span>
    </Link>
  );
}
function HorizontalMenu({ slug }: { slug: string }) {
  const { t } = useTheme(),
    router = useRouter();
  const groups: { title: string; icon: string; items: typeof pages }[] = [];
  for (const [en, vi, icon, items] of nav) {
    if (
      !icon ||
      en === "Dashboards" ||
      en === "Front Pages" ||
      en === "Design System"
    )
      groups.push({
        title: t(en, vi),
        icon:
          icon ||
          (
            {
              "Apps & Pages": "grid-alt",
              "UI Elements": "box",
              "Forms & Tables": "detail",
              Charts: "pie-chart-alt-2",
            } as Record<string, string>
          )[en] ||
          "dots-horizontal-rounded",
        items: [],
      });
    const group = groups.at(-1)!;
    if (Array.isArray(items)) group.items.push(...items);
    else if (items) group.items.push([en, vi, items]);
  }
  return (
    <nav className="horizontal-nav">
      <div className="nav-scroll">
        {groups.map((g) => (
          <div
            key={g.title}
            className={
              "nav-group " +
              (g.items.some((item) => item[2] === slug) ? "active" : "")
            }
          >
            <Menu
              trigger={
                <button className="nav-item">
                  <Icon name={g.icon} />
                  {g.title}
                  <Icon name="chevron-down" size={18} />
                </button>
              }
              items={g.items.map(([en, vi, path]) => ({
                label: t(en, vi),
                active: path === slug,
                action: () => router.push(href(path)),
              }))}
            />
          </div>
        ))}
      </div>
    </nav>
  );
}
function TopBar({
  search,
  showMenu,
  customize,
}: {
  search: () => void;
  showMenu: () => void;
  customize: () => void;
}) {
  const { t, theme, change } = useTheme(),
    router = useRouter();
  const [read, mark] = useStored("read", false);
  const [user] = useStored("profile", {
    name: brand.user,
    email: "john@example.com",
  });
  return (
    <header className="topbar">
      <IconButton
        name="menu"
        label="Open navigation"
        className="mobile"
        onClick={showMenu}
      />
      <div className="top-brand">
        <Brand />
      </div>
      <button
        className="search-trigger"
        onClick={search}
        aria-label={t("Search", "Tìm kiếm")}
      >
        <Icon name="search" />
        <span>{t("Search", "Tìm kiếm")}</span>
        <kbd>⌘K</kbd>
      </button>
      <div className="grow" />
      <div className="attendance-header-actions">
        <WorkStatus />
        <ShiftHeaderLink />
      </div>
      <Menu
        trigger={
          <button
            className="icon-btn"
            aria-label="Language"
            title={t("Language", "Ngôn ngữ")}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12.87 15.07 10.33 12.56A17.5 17.5 0 0 0 14.04 6H17V4h-7V2H8v2H1v2h10.96A15.6 15.6 0 0 1 9 11.25 15.6 15.6 0 0 1 6.83 8h-2.02A17.5 17.5 0 0 0 7.67 12.56L2.58 17.58 4 19l5-5 3.12 3.12zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2zm-2.62 7 1.62-4.33L19.12 17z" />
            </svg>
          </button>
        }
        items={[
          {
            label: "English",
            active: theme.lang === "en",
            action: () => change({ lang: "en" }),
          },
          {
            label: "Tiếng Việt",
            active: theme.lang === "vi",
            action: () => change({ lang: "vi" }),
          },
        ]}
      />
      <Menu
        trigger={
          <IconButton
            label={t("Theme", "Chủ đề")}
            name={
              theme.mode === "light"
                ? "sun"
                : theme.mode === "dark"
                  ? "moon"
                  : "desktop"
            }
          />
        }
        items={(["light", "dark", "system"] as const).map((mode, i) => ({
          label: t(
            ["Light", "Dark", "System"][i],
            ["Sáng", "Tối", "Hệ thống"][i],
          ),
          icon: ["sun", "moon", "desktop"][i],
          active: theme.mode === mode,
          action: () => change({ mode }),
        }))}
      />
      <Menu
        trigger={
          <IconButton name="grid-alt" label={t("Shortcuts", "Phím tắt")} />
        }
        items={[
          ["Design System", "Hệ thống thiết kế", "palette", "design-system"],
          ["Calendar", "Lịch", "calendar", "calendar"],
          ["Invoices", "Hóa đơn", "receipt", "invoice"],
          ["Users", "Người dùng", "user", "users"],
        ].map(([en, vi, icon, k]) => ({
          label: t(en, vi),
          icon,
          action: () => router.push(href(k)),
        }))}
      />
      <Popover
        trigger={
          <IconButton
            name="bell"
            label={t("Notifications", "Thông báo")}
            className={read ? "" : "unread"}
          />
        }
      >
        <div className="stack pad notices">
          <h2>{t("Notifications", "Thông báo")}</h2>
          <hr />
          {read ? (
            <span>
              {t("No unread notifications", "Không có thông báo mới")}
            </span>
          ) : (
            <>
              <Link href="/invoice">
                {t("Two invoices are pending", "Có hai hóa đơn chờ xử lý")}
              </Link>
              <Link href="/kanban">
                {t("Review your tasks", "Kiểm tra công việc của bạn")}
              </Link>
              <Button variant="tonal" onClick={() => mark(true)}>
                {t("Mark all as read", "Đánh dấu đã đọc")}
              </Button>
            </>
          )}
        </div>
      </Popover>
      <Menu
        trigger={
          <button className="profile" aria-label={user.name}>
            <Avatar src={brand.avatar} alt={user.name} />
          </button>
        }
        items={[
          {
            label: user.name,
            icon: "user",
            action: () => router.push("/profile"),
          },
          {
            label: t("Settings", "Cài đặt"),
            icon: "cog",
            action: () => router.push("/settings"),
          },
          {
            label: t("Theme Customizer", "Tùy chỉnh giao diện"),
            icon: "palette",
            action: customize,
          },
          {
            label: t("Log Out", "Đăng xuất"),
            icon: "log-out",
            action: () => router.push("/login"),
          },
        ]}
      />
    </header>
  );
}
function Search({ open, close }: { open: boolean; close: () => void }) {
  const { t } = useTheme(),
    [q, set] = useState(""),
    router = useRouter();
  const results = pages.filter(([en, vi, slug]) =>
    foldText([en, vi, slug].join(" ")).includes(foldText(q)),
  );
  useEffect(() => {
    if (open) set("");
  }, [open]);
  return (
    <Modal
      open={open}
      onOpenChange={close}
      title={t("Search", "Tìm kiếm")}
      className="search-dialog"
    >
      <div className="stack pad">
        <Field
          autoFocus
          label={t("Search pages and components", "Tìm trang và thành phần")}
          value={q}
          onChange={(e) => set(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && results[0]) {
              router.push(href(results[0][2]));
              close();
            }
          }}
        />
        <div className="results">
          {!results.length && t("No results found", "Không có kết quả")}
          {results.map(([en, vi, key]) => (
            <Link className="option" href={href(key)} key={key} onClick={close}>
              <Icon name="file" size={19} />
              {t(en, vi)}
            </Link>
          ))}
        </div>
      </div>
    </Modal>
  );
}
export function Shell({ children }: { children: ReactNode }) {
  const { t } = useTheme(),
    path = usePathname(),
    slug = path.split("/").pop() || "crm";
  const [custom, setCustom] = useState(false),
    [search, setSearch] = useState(false);
  const entries = useMemo(
    () =>
      nav.map(([en, vi, icon, links]): NavEntry => {
        const base = { id: icon + en, label: t(en, vi) };
        if (!icon) return base;
        if (typeof links === "string")
          return { ...base, icon, href: href(links) };
        return {
          ...base,
          icon,
          badge: en === "Dashboards" ? links.length : undefined,
          children: links.map(([e, v, s]) => ({
            label: t(e, v),
            href: href(s),
          })),
        };
      }),
    [t],
  );
  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearch((v) => !v);
      }
    };
    window.addEventListener("keydown", listener);
    return () => window.removeEventListener("keydown", listener);
  }, []);
  useEffect(() => {
    setSearch(false);
  }, [path]);
  const special = isAuthPage(slug) || slug === "blank";
  return (
    <>
      {special ? (
        children
      ) : (
        <AppFrame
          pageId={slug}
          path={href(slug)}
          link={Link}
          items={entries}
          brand={<Brand />}
          header={(showMenu) => (
            <TopBar
              showMenu={showMenu}
              search={() => setSearch(true)}
              customize={() => setCustom(true)}
            />
          )}
          horizontal={<HorizontalMenu slug={slug} />}
          footer={
            <>
              <span>
                © {new Date().getFullYear()}{" "}
                <Link className="footer-brand" href="/">
                  {brand.footerName}
                </Link>{" "}
                <i aria-hidden="true" className="bx bxs-heart footer-heart" />
              </span>
              <span className="row wrap">
                <Link href="/design-system">
                  {t("Design System", "Hệ thống thiết kế")}
                </Link>
                <Link href="/docs">{t("Documentation", "Tài liệu")}</Link>
              </span>
            </>
          }
        >
          <ViewTransition name="page-content">
            <main>
              {children}
              <NavigationLoading />
            </main>
          </ViewTransition>
        </AppFrame>
      )}
      <Customizer open={custom} set={setCustom} />
      <Search open={search} close={() => setSearch(false)} />
    </>
  );
}
