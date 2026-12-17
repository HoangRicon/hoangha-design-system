"use client";
import {
  type ReactNode,
  type ElementType,
  useLayoutEffect,
  useState,
  useRef,
  useEffect,
} from "react";
import { useTheme } from "../theme";
import { Icon, IconButton } from "../actions";
export type NavLink = { label: string; href: string };
export type NavEntry = { id: string; label: string; badge?: ReactNode } & (
  | { icon?: never; children?: never; href?: never }
  | { icon: string; href: string; children?: never }
  | { icon: string; children: readonly NavLink[]; href?: never }
);
export type SidebarProps = {
  items: readonly NavEntry[];
  path: string;
  brand: ReactNode;
  link?: ElementType;
  close?: () => void;
};
export function Sidebar({
  items: nav,
  path,
  brand,
  link: Link = "a",
  close,
}: SidebarProps) {
  const panel = useRef<HTMLDivElement>(null);
  const { t, theme, change } = useTheme();
  const collapsed = theme.layout === "collapsed";
  // Chờ con trỏ rời thanh đang thu để hover không mở lại ngay sau cú bấm.
  const [ignoreHover, setIgnoreHover] = useState(false);
  // Giữ các nhóm đã mở để liên kết vừa bấm không bị dịch chuyển.
  const groupKey = nav.find((entry) =>
    entry.children?.some((item) => item.href === path),
  )?.id;
  const [expanded, setExpanded] = useState(
    () => new Set(groupKey ? [groupKey] : []),
  );
  useLayoutEffect(() => {
    if (groupKey)
      setExpanded((previous) =>
        previous.has(groupKey) ? previous : new Set(previous).add(groupKey),
      );

    const scroll = panel.current;
    const active = scroll?.querySelector<HTMLElement>(
      '[aria-current="page"],.active:not(:has(.subnav)) > .nav-item',
    );
    if (!active || !scroll) return;
    const rect = active.getBoundingClientRect(),
      frame = scroll.getBoundingClientRect();
    if (rect.top < frame.top || rect.bottom > frame.bottom)
      scroll.scrollTop += rect.top - frame.top - frame.height * 0.38;
  }, [path, groupKey]);
  return (
    <nav
      className="sidebar"
      aria-label={t("Navigation", "Điều hướng")}
      data-ignore-hover={ignoreHover || undefined}
      onPointerLeave={() => setIgnoreHover(false)}
    >
      <>
        <div className="brand-row">
          {brand}
          <IconButton
            label={t("Close navigation", "Đóng thanh bên")}
            name="x"
            className="mobile"
            onClick={close}
          />
        </div>
        <button
          className="collapse"
          aria-label={
            collapsed
              ? t("Expand sidebar", "Mở rộng thanh bên")
              : t("Collapse sidebar", "Thu gọn thanh bên")
          }
          aria-expanded={!collapsed}
          onClick={(event) => {
            setIgnoreHover(!collapsed && event.currentTarget.matches(":hover"));
            change({ layout: collapsed ? "vertical" : "collapsed" });
          }}
        >
          <Icon name="chevron-left" size={19} />
        </button>
      </>
      <div className="nav-scroll" ref={panel}>
        {nav.map(
          ({ id: k, label: name, icon, href, children: items, badge }) => {
            const group = !!items,
              active = items
                ? items.some((item) => item.href === path)
                : href === path,
              open = expanded.has(k);
            if (!icon)
              return (
                <div className="nav-label" key={k}>
                  <span>{name}</span>
                </div>
              );
            const label = (
              <>
                <Icon name={icon} size={22} />
                <span className="grow truncate">{name}</span>
                {badge != null && <b>{badge}</b>}
                {group && <Icon name="chevron-right" size={20} />}
              </>
            );
            return (
              <div
                key={k}
                className={
                  "nav-group " +
                  (active ? "active " : "") +
                  (open ? "expanded" : "")
                }
              >
                {group ? (
                  <button
                    className="nav-item"
                    title={name}
                    aria-expanded={open}
                    onClick={() =>
                      setExpanded((previous) => {
                        const next = new Set(previous);
                        if (next.has(k)) next.delete(k);
                        else next.add(k);
                        return next;
                      })
                    }
                  >
                    {label}
                  </button>
                ) : (
                  <Link
                    className="nav-item"
                    title={name}
                    href={href}
                    aria-current={active ? "page" : undefined}
                    onClick={close}
                  >
                    {label}
                  </Link>
                )}
                {group && (
                  <div className="subnav" inert={!open}>
                    <div className="subnav-inner">
                      {items.map(({ label, href: s }) => (
                        <Link
                          key={s}
                          href={s}
                          aria-current={s === path ? "page" : undefined}
                          className="nav-item"
                          onClick={close}
                        >
                          <i />
                          <span>{label}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          },
        )}
      </div>
    </nav>
  );
}

export type AppFrameProps = Omit<SidebarProps, "close"> & {
  children: ReactNode;
  pageId?: string;
  header: (openMenu: () => void) => ReactNode;
  horizontal?: ReactNode;
  footer?: ReactNode;
};
export function AppFrame({
  children,
  header,
  horizontal,
  footer,
  pageId,
  ...sidebar
}: AppFrameProps) {
  const [mobile, setMobile] = useState(false);
  const { t } = useTheme();
  useEffect(() => setMobile(false), [sidebar.path]);
  useEffect(() => {
    if (!mobile) return;
    const dismiss = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobile(false);
    };
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [mobile]);
  return (
    <div data-page={pageId} className={"app " + (mobile ? "show-mobile" : "")}>
      <button
        className="menu-backdrop"
        aria-label={t("Dismiss", "Đóng")}
        tabIndex={-1}
        onClick={() => setMobile(false)}
      />
      <Sidebar {...sidebar} close={() => setMobile(false)} />
      <div className="workspace">
        <div className="container">
          {header(() => setMobile(true))}
          {horizontal}
          {children}
          {footer && <footer className="row between wrap">{footer}</footer>}
        </div>
      </div>
    </div>
  );
}
