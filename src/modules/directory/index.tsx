"use client";
import { useState, useMemo } from "react";
import { useTheme, useStored } from "@/ui/theme";
import {
  Button,
  Card,
  Field,
  SelectField,
  Icon,
  IconButton,
  Avatar,
  Tile,
  Modal,
  Badge,
  foldText,
  useToast,
  type Tone,
} from "@/ui";
import { DataGrid, type GridColumn } from "@/ui/data-grid";
import {
  type User,
  roles,
  plans,
  statuses,
  initialUsers,
  emptyUser,
} from "./model";

export default function Users({ rolePage = false }: { rolePage?: boolean }) {
  const { t } = useTheme(),
    toast = useToast();
  const [saved, save] = useStored<User[]>("users", initialUsers);
  const rows = useMemo(
    () => saved.map((v) => ({ ...emptyUser, ...v })),
    [saved],
  );
  const [query, search] = useState(""),
    [role, selectRole] = useState(""),
    [plan, selectPlan] = useState(""),
    [status, selectStatus] = useState("");
  const [user, edit] = useState<User | null>(null),
    [deleting, remove] = useState<User[]>([]);
  const [readOnly, preview] = useState(false);
  const reset = () => {
    selectRole("");
    selectPlan("");
    selectStatus("");
    search("");
  };
  const filtered = rows.filter(
    (v) =>
      (!role || role === v.role) &&
      (!plan || plan === v.plan) &&
      (!status || status === v.status) &&
      foldText([v.name, v.email, v.job, v.role, v.plan].join(" ")).includes(
        foldText(query),
      ),
  );
  function open(v: User, read = false) {
    preview(read);
    edit(v);
  }
  const statusName = (s: string) =>
    s === "Active"
      ? t("Active", "Hoạt động")
      : s === "Pending"
        ? t("Pending", "Đang chờ")
        : t("Inactive", "Tạm dừng");
  const roleName = (s: string) =>
    s === "Admin"
      ? t("Admin", "Quản trị")
      : s === "Editor"
        ? t("Editor", "Biên tập")
        : t("Viewer", "Người xem");
  const options = (values: string[], fn: (s: string) => string = (s) => s) =>
    values.map((value) => ({ label: fn(value), value }));
  const statusOptions = options(statuses, statusName),
    roleOptions = options(roles, roleName),
    all = { label: t("All", "Tất cả"), value: "" };
  const face = (v: User) =>
    v.photo ? (
      <Avatar src={"/images/avatars/" + v.photo + ".png"} size={37} />
    ) : (
      <span
        className="directory-initials"
        data-tone={["primary", "warning", "info", "success"][v.id % 4]}
      >
        {v.name
          .split(/\s+/)
          .slice(0, 2)
          .map((s) => s[0])
          .join("")
          .toUpperCase()}
      </span>
    );
  const columns: GridColumn<User>[] = [
    {
      id: "name",
      title: t("User", "Người dùng"),
      value: (v) => v.name,
      exportFields: [
        { title: t("Name", "Họ tên"), value: (v) => v.name },
        { title: "Email", value: (v) => v.email ?? "" },
      ],
      render: (v) => (
        <div className="row">
          {face(v)}
          <div>
            <button
              type="button"
              className="grid-title"
              onClick={() => open(v, true)}
            >
              {v.name}
            </button>
            <small className="muted">{v.email || v.job}</small>
          </div>
        </div>
      ),
    },
    {
      id: "role",
      title: t("Role", "Vai trò"),
      value: (v) => roleName(v.role),
      render: (v) => (
        <span
          className="directory-role"
          data-tone={["primary", "info", "warning"][roles.indexOf(v.role)]}
        >
          <Icon
            name={["shield", "edit", "user"][roles.indexOf(v.role)] ?? "user"}
            size={18}
          />
          {roleName(v.role)}
        </span>
      ),
    },
    { id: "job", title: t("Job title", "Chức danh"), value: (v) => v.job },
    { id: "plan", title: t("Plan", "Gói"), value: (v) => v.plan },
    {
      id: "status",
      title: t("Status", "Trạng thái"),
      value: (v) => statusName(v.status),
      render: (v) => (
        <Badge
          tone={
            v.status === "Active"
              ? "success"
              : v.status === "Pending"
                ? "warning"
                : "secondary"
          }
        >
          {statusName(v.status)}
        </Badge>
      ),
    },
  ];
  const metrics = rolePage
    ? roles.map((s, i) => ({
        title: roleName(s),
        count: rows.filter((v) => v.role === s).length,
        tone: ["primary", "info", "warning"][i],
        icon: ["shield", "edit", "user"][i],
        action: () => {
          reset();
          selectRole(s);
        },
        pressed: role === s,
      }))
    : ["", ...statuses].map((s, i) => ({
        title: s ? statusName(s) : t("Total users", "Tổng người dùng"),
        count: s ? rows.filter((v) => v.status === s).length : rows.length,
        tone: ["primary", "success", "warning", "secondary"][i],
        icon: ["group", "user-check", "time-five", "user-x"][i],
        action: () => {
          reset();
          selectStatus(s);
        },
        pressed: !!s && status === s,
      }));
  return (
    <div className="directory">
      <div className="directory-stats">
        {metrics.map((m) => (
          <button
            key={m.title}
            className="card"
            onClick={m.action}
            aria-pressed={m.pressed}
          >
            <div>
              <span>{m.title}</span>
              <h2>{m.count}</h2>
              <small className="muted">
                {rolePage
                  ? t("View users", "Xem danh sách")
                  : m.title === metrics[0].title
                    ? t("All accounts", "Tất cả tài khoản")
                    : Math.round((m.count / Math.max(1, rows.length)) * 100) +
                      "% " +
                      t("of all users", "tổng người dùng")}
              </small>
            </div>
            <Tile icon={m.icon} tone={m.tone as Tone} />
          </button>
        ))}
      </div>
      <Card>
        <div className="directory-controls">
          <div className="row between wrap">
            <h2>{t("Filters", "Bộ lọc")}</h2>
            <div className="row wrap directory-actions">
              {(query || plan || role || status) && (
                <Button variant="text" onClick={reset}>
                  {t("Reset", "Đặt lại")}
                </Button>
              )}
              <Field
                label={t("Search users", "Tìm người dùng")}
                type="search"
                sx={{ maxWidth: 240 }}
                value={query}
                onChange={(e) => search(e.target.value)}
              />
              <Button onClick={() => open({ ...emptyUser })}>
                <Icon name="plus" size={18} />
                {t("Add user", "Thêm người dùng")}
              </Button>
            </div>
          </div>
          <div className="directory-filters">
            <SelectField
              label={t("Role", "Vai trò")}
              value={role}
              onChange={(e) => selectRole(e.target.value)}
              options={[all, ...roleOptions]}
            />
            <SelectField
              label={t("Plan", "Gói sử dụng")}
              value={plan}
              onChange={(e) => selectPlan(e.target.value)}
              options={[all, ...plans]}
            />
            <SelectField
              label={t("Status", "Trạng thái")}
              value={status}
              onChange={(e) => selectStatus(e.target.value)}
              options={[all, ...statusOptions]}
            />
          </div>
        </div>
        <DataGrid
          label={t("User list", "Danh sách người dùng")}
          rows={filtered}
          idOf={(v) => String(v.id)}
          columns={columns}
          emptyAction={
            <Button variant="text" onClick={reset}>
              {t("Reset filters", "Xóa bộ lọc")}
            </Button>
          }
          bulk={(selected, clear) => (
            <>
              <Button
                variant="tonal"
                onClick={() => {
                  save(
                    rows.map((v) =>
                      selected.includes(v) ? { ...v, status: "Active" } : v,
                    ),
                  );
                  clear();
                }}
              >
                {t("Activate", "Kích hoạt")}
              </Button>
              <IconButton
                label={t("Delete selected", "Xóa đã chọn")}
                name="trash"
                onClick={() => remove(selected)}
              />
            </>
          )}
          actions={(v) => (
            <>
              <IconButton
                size={18}
                name="show"
                label={t("View ", "Xem ") + v.name}
                onClick={() => open(v, true)}
              />
              <IconButton
                size={18}
                name="edit"
                label={t("Edit ", "Sửa ") + v.name}
                onClick={() => open(v)}
              />
              <IconButton
                size={18}
                name="trash"
                label={t("Delete ", "Xóa ") + v.name}
                onClick={() => remove([v])}
              />
            </>
          )}
        />
      </Card>
      <Modal
        drawer
        className="work-drawer"
        open={!!user}
        onOpenChange={() => edit(null)}
        title={
          readOnly
            ? t("User details", "Chi tiết người dùng")
            : user?.id === -1
              ? t("Add user", "Thêm người dùng")
              : t("Edit user", "Sửa người dùng")
        }
      >
        {user && (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (readOnly) return;
              const next = {
                ...user,
                name: user.name.trim(),
                job: user.job.trim(),
              };
              if (!next.name || !next.job) return;
              save(
                user.id === -1
                  ? [{ ...next, id: Date.now() }, ...rows]
                  : rows.map((v) => (v.id === user.id ? next : v)),
              );
              edit(null);
              reset();
              toast(t("User saved", "Đã lưu người dùng"));
            }}
            className="pad stack"
          >
            {user.id !== -1 && (
              <div className="row">
                {face(user)}
                <div>
                  <h2>{user.name}</h2>
                  <small>{user.job}</small>
                </div>
              </div>
            )}
            <Field
              required
              readOnly={readOnly}
              label={t("Name", "Tên")}
              value={user.name}
              onChange={(e) => edit({ ...user, name: e.target.value })}
            />
            <Field
              label="Email"
              type="email"
              readOnly={readOnly}
              value={user.email}
              onChange={(e) => edit({ ...user, email: e.target.value })}
            />
            <Field
              required
              label={t("Job title", "Chức danh")}
              readOnly={readOnly}
              value={user.job}
              onChange={(e) => edit({ ...user, job: e.target.value })}
            />
            <SelectField
              readOnly={readOnly}
              label={t("Role", "Vai trò")}
              value={user.role}
              options={roleOptions}
              onChange={(e) => edit({ ...user, role: e.target.value })}
            />
            <SelectField
              readOnly={readOnly}
              label={t("Plan", "Gói sử dụng")}
              value={user.plan}
              options={plans}
              onChange={(e) => edit({ ...user, plan: e.target.value })}
            />
            <SelectField
              readOnly={readOnly}
              label={t("Status", "Trạng thái")}
              value={user.status}
              options={statusOptions}
              onChange={(e) => edit({ ...user, status: e.target.value })}
            />
            <div className="row">
              {readOnly ? (
                <Button key="edit" onClick={() => preview(false)}>
                  {t("Edit", "Chỉnh sửa")}
                </Button>
              ) : (
                <Button key="save" type="submit">
                  {t("Save", "Lưu")}
                </Button>
              )}
              <Button
                variant="tonal"
                tone="secondary"
                onClick={() => edit(null)}
              >
                {t("Cancel", "Hủy")}
              </Button>
            </div>
          </form>
        )}
      </Modal>
      <Modal
        open={deleting.length > 0}
        onOpenChange={() => remove([])}
        title={t("Delete users?", "Xóa người dùng?")}
      >
        <div className="pad stack">
          <p>{deleting.map((v) => v.name).join(", ")}</p>
          <div className="row">
            <Button
              tone="danger"
              onClick={() => {
                save(rows.filter((v) => !deleting.includes(v)));
                remove([]);
              }}
            >
              {t("Delete", "Xóa")}
            </Button>
            <Button variant="tonal" tone="secondary" onClick={() => remove([])}>
              {t("Cancel", "Hủy")}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
