"use client";
import { useWorkSettings } from "../settings";
import { useState } from "react";
import {
  Button,
  Card,
  Field,
  Icon,
  IconButton,
  Menu,
  SelectField,
  foldText,
} from "../..";
import { DataGrid, type GridColumn } from "../../data-grid";
import { useTheme } from "../../theme";
import { People, Priority, Status } from "../components";
import { type WorkActions, type WorkItem } from "../model";
export default function TaskList({
  items,
  edit,
  update,
  remove,
  save,
}: WorkActions) {
  const {
    categories,
    lanes,
    columns: statusColumns,
    statusOptions,
    priorities,
    team,
    pct,
    moveTo,
  } = useWorkSettings();
  const { t } = useTheme();
  const [status, filter] = useState(""),
    [query, search] = useState("");
  const list = items.filter(
    (v) =>
      (status === "" || v.status === Number(status)) &&
      foldText(
        [
          v.title,
          v.description,
          ...v.assignees.map((id) => team[id]?.name ?? "—"),
        ].join(" "),
      ).includes(foldText(query)),
  );
  const columns: GridColumn<WorkItem>[] = [
    {
      id: "title",
      title: t("Task", "Công việc"),
      value: (v) => v.title,
      exportFields: [
        { title: t("Task", "Công việc"), value: (v) => v.title },
        {
          title: t("Category", "Phân loại"),
          value: (v) => categories[v.category],
        },
        { title: t("Effort (hours)", "Dự kiến (giờ)"), value: (v) => v.hours },
        { title: t("Start date", "Bắt đầu"), value: (v) => v.start },
      ],
      render: (v) => (
        <div>
          <button className="grid-title" onClick={() => edit(v)}>
            {v.title}
          </button>
          <small className="muted">
            {categories[v.category]} · {v.hours}h
          </small>
        </div>
      ),
    },
    {
      id: "status",
      title: t("Status", "Trạng thái"),
      value: (v) => lanes[v.status],
      render: (v) => <Status item={v} update={update} />,
    },
    {
      id: "people",
      title: t("Assignees", "Người phụ trách"),
      value: (v) => v.assignees.map((i) => team[i]?.name ?? "—").join(", "),
      render: (v) => <People ids={v.assignees} />,
    },
    {
      id: "priority",
      title: t("Priority", "Ưu tiên"),
      value: (v) => v.priority,
      exportFields: [
        {
          title: t("Priority", "Ưu tiên"),
          value: (v) => priorities[v.priority],
        },
      ],
      render: (v) => <Priority value={v.priority} />,
    },
    { id: "end", title: t("Due date", "Hạn chót"), value: (v) => v.end },
    {
      id: "progress",
      title: t("Progress", "Tiến độ"),
      value: pct,
      render: (v) => (
        <div className="row grid-progress">
          <div className="work-track">
            <i style={{ width: pct(v) + "%" }} />
          </div>
          {pct(v)}%
        </div>
      ),
    },
  ];
  return (
    <Card>
      <div className="row wrap pad between">
        <Field
          label={t("Search tasks", "Tìm công việc")}
          type="search"
          start={<Icon name="search" size={18} />}
          sx={{ maxWidth: 330 }}
          value={query}
          onChange={(e) => search(e.target.value)}
        />
        <SelectField
          sx={{ maxWidth: 200 }}
          label={t("Status", "Trạng thái")}
          options={[
            { label: t("All statuses", "Tất cả"), value: "" },
            ...statusOptions,
          ]}
          value={status}
          onChange={(e) => filter(e.target.value)}
        />
      </div>
      <DataGrid
        label={t("Tasks", "Công việc")}
        columns={columns}
        rows={list}
        idOf={(v) => v.id}
        emptyAction={
          <Button
            variant="text"
            onClick={() => {
              search("");
              filter("");
            }}
          >
            {t("Clear search", "Xóa tìm kiếm")}
          </Button>
        }
        bulk={(selected, clear) => (
          <>
            <Menu
              trigger={
                <Button variant="tonal">
                  {t("Move to", "Chuyển đến")}
                  <Icon name="chevron-down" size={16} />
                </Button>
              }
              items={statusColumns.map(({ label, id: status }) => ({
                label,
                action: () => {
                  save(
                    items.map((v) =>
                      selected.includes(v) ? moveTo(v, status) : v,
                    ),
                  );
                  clear();
                },
              }))}
            />
            <IconButton
              name="trash"
              label={t("Delete selected", "Xóa đã chọn")}
              onClick={() => remove(selected.map((v) => v.id))}
            />
          </>
        )}
        actions={(v) => (
          <>
            <IconButton
              name="edit"
              label={t("Edit ", "Chỉnh sửa ") + v.title}
              size={18}
              onClick={() => edit(v)}
            />
            <IconButton
              name="trash"
              size={18}
              label={t("Delete ", "Xóa ") + v.title}
              onClick={() => remove([v.id])}
            />
          </>
        )}
      />
    </Card>
  );
}
