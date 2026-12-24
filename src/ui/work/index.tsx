"use client";
import { useState, lazy, Suspense, type ReactNode } from "react";
import { WorkSettings, useWorkSettings, type WorkOptions } from "./settings";
import { PageSkeleton } from "../page-loading";
export { blank, views, dayKey, offsetDate, moveTo } from "./model";
export type { WorkItem, View } from "./model";
export type { WorkOptions, Member } from "./settings";
import { Button, Icon, Modal, IconButton, Popover, useToast } from "..";
import { useTheme } from "../theme";
import {
  blank,
  dayKey,
  views,
  type WorkItem,
  type View,
  type WorkActions,
} from "./model";

import { ItemEditor, People } from "./components";
import Board from "./views/board";
import { ColumnSettings } from "./column-settings";

const Calendar = lazy(() => import("./views/calendar"));
const Timeline = lazy(() => import("./views/timeline"));
const TaskList = lazy(() => import("./views/task-list"));
export type WorkManagerProps = {
  view: View;
  items: WorkItem[];
  onChange: (next: WorkItem[]) => void;
  options?: WorkOptions;
  enabledViews?: readonly View[];
  notice?: ReactNode;
  title?: ReactNode;
  actions?: ReactNode;
  onViewChange?: (view: View) => void;
  renderLink?: (view: View, content: ReactNode, active: boolean) => ReactNode;
};
export function WorkManager(props: WorkManagerProps) {
  return (
    <WorkSettings options={props.options ?? {}}>
      <Workspace {...props} />
    </WorkSettings>
  );
}
function Workspace({
  view,
  items,
  onChange: save,
  enabledViews,
  renderLink,
  onViewChange,
  notice,
  title: customTitle,
  actions,
}: WorkManagerProps) {
  const { t } = useTheme(),
    toast = useToast();
  const {
    team,
    categories,
    tones,
    completed,
    eventCategory,
    priorities,
    manageColumns,
  } = useWorkSettings();
  const [draft, edit] = useState<WorkItem | null>(null),
    [deleting, remove] = useState<string[]>([]);
  const [person, select] = useState(-1),
    [category, filter] = useState(-1);
  const calendar = view === "calendar";
  const [day, chooseDay] = useState(() => new Date());

  const rows = items.filter(
    (v) =>
      (calendar || v.type === "task") &&
      (person < 0 || v.assignees.includes(person)) &&
      (category < 0 || v.category === category),
  );
  function update(v: WorkItem) {
    save(items.map((row) => (row.id === v.id ? v : row)));
  }
  const create: WorkActions["create"] = (
    date = dayKey(calendar ? day : new Date()),
    status = 0,
    schedule,
  ) => {
    const task = blank(date, status, completed);
    edit({
      ...task,
      ...schedule,
      category: category >= 0 ? category : calendar ? eventCategory : 0,
      priority: Math.min(1, priorities.length - 1),
      assignees: team.length ? [person < 0 ? 0 : person] : [],
      type: calendar ? "event" : "task",
      hours: calendar ? 1 : 4,
    });
  };
  const data: WorkActions = {
    items: rows,
    create,
    edit,
    remove,
    update,
    save: (next) => {
      const visible = new Set(rows.map((v) => v.id));
      let index = 0;
      save(items.map((v) => (visible.has(v.id) ? next[index++] : v)));
    },
  };
  const title = views.find((row) => row[0] === view)!;
  return (
    <div className="work-suite">
      <header className="work-header">
        <div className="work-heading row">
          <h1>{customTitle ?? t(title[1], title[2])}</h1>
          <span className="work-count">{rows.length}</span>
        </div>
        {(renderLink || onViewChange) && (
          <nav
            aria-label={t("Project views", "Chế độ xem dự án")}
            className="work-views scroll-area"
          >
            {views
              .filter(([key]) => !enabledViews || enabledViews.includes(key))
              .map(([key, en, vi, icon]) => {
                const content = (
                  <>
                    <Icon name={icon} size={18} />
                    {t(en, vi)}
                  </>
                );
                return renderLink ? (
                  renderLink(key, content, key === view)
                ) : (
                  <button
                    type="button"
                    key={key}
                    aria-current={key === view ? "page" : undefined}
                    onClick={() => onViewChange?.(key)}
                  >
                    {content}
                  </button>
                );
              })}
          </nav>
        )}
        <div className="row work-buttons">
          {actions}
          {view === "kanban" && manageColumns && <ColumnSettings />}
          <Popover
            trigger={
              <button
                type="button"
                className="row people-filter"
                aria-label={t("Filter by assignee", "Lọc người phụ trách")}
              >
                <People
                  ids={person < 0 ? team.map((_, i) => i) : [person]}
                  limit={3}
                />
              </button>
            }
          >
            <div className="menu" data-close-on-select>
              <button className="option" onClick={() => select(-1)}>
                {t("All members", "Tất cả thành viên")}
              </button>
              {team.map((v, i) => (
                <button
                  className={"option " + (person === i ? "selected" : "")}
                  key={v.name}
                  onClick={() => select(i)}
                >
                  <People ids={[i]} />
                  {v.name}
                </button>
              ))}
            </div>
          </Popover>
          <Popover
            trigger={
              <IconButton
                className={category >= 0 ? "is-filtered" : ""}
                name="filter"
                label={t("Filter by category", "Lọc theo phân loại")}
              />
            }
          >
            <div className="menu" data-close-on-select>
              <button className="option" onClick={() => filter(-1)}>
                {t("All categories", "Mọi phân loại")}
              </button>
              {categories.map((v, i) => (
                <button
                  className={"option " + (category === i ? "selected" : "")}
                  key={i}
                  onClick={() => filter(i)}
                >
                  <i className="lane-dot" data-tone={tones[i]} />
                  {v}
                </button>
              ))}
            </div>
          </Popover>
          <Button
            aria-label={
              calendar
                ? t("Add event", "Thêm sự kiện")
                : t("Add task", "Thêm việc")
            }
            className={calendar ? "calendar-add-mobile" : ""}
            onClick={() => create()}
          >
            <Icon name="plus" size={18} />
            <span>
              {calendar
                ? t("Add event", "Thêm sự kiện")
                : t("Add task", "Thêm việc")}
            </span>
          </Button>
        </div>
      </header>
      {(category >= 0 || person >= 0) && (
        <div className="row wrap work-filters">
          {person >= 0 && (
            <button onClick={() => select(-1)}>
              {team[person].name}
              <Icon name="x" size={16} />
            </button>
          )}
          {category >= 0 && (
            <button onClick={() => filter(-1)}>
              {categories[category]}
              <Icon name="x" size={16} />
            </button>
          )}
        </div>
      )}
      {notice && <p role="alert">{notice}</p>}
      <Suspense
        fallback={
          <PageSkeleton
            variant={view === "tasks" || view === "workload" ? "table" : view}
          />
        }
      >
        {view === "kanban" ? (
          <Board {...data} />
        ) : calendar ? (
          <Calendar {...data} day={day} choose={chooseDay} />
        ) : view === "tasks" ? (
          <TaskList {...data} />
        ) : (
          <Timeline {...data} workload={view === "workload"} />
        )}
      </Suspense>
      <Modal
        open={!!draft}
        drawer
        className="work-drawer"
        title={
          draft?.id
            ? draft.type === "event"
              ? t("Edit event", "Sửa sự kiện")
              : t("Task details", "Chi tiết công việc")
            : draft?.type === "event"
              ? t("New event", "Sự kiện mới")
              : t("New task", "Việc mới")
        }
        onOpenChange={(open) => {
          if (!open) edit(null);
        }}
      >
        {draft && (
          <ItemEditor
            key={draft.id || "new"}
            item={draft}
            close={() => edit(null)}
            remove={() => remove([draft.id])}
            submit={(v) => {
              if (draft.id) update(v);
              else save([v, ...items]);
              edit(null);
              toast(t("Changes saved", "Đã lưu thay đổi"), { tone: "success" });
            }}
          />
        )}
      </Modal>
      <Modal
        open={!!deleting.length}
        title={t("Confirm deletion", "Xác nhận xóa")}
        onOpenChange={() => remove([])}
      >
        <div className="pad stack">
          <p>
            {t("Delete the selected items?", "Xóa các mục đã chọn?")} (
            {deleting.length})
          </p>
          <div className="row">
            <Button
              tone="danger"
              onClick={() => {
                save(items.filter((row) => !deleting.includes(row.id)));
                edit(null);
                remove([]);
                toast(t("Deleted", "Đã xóa"));
              }}
            >
              {t("Delete", "Xóa")}
            </Button>
            <Button tone="secondary" variant="tonal" onClick={() => remove([])}>
              {t("Cancel", "Hủy")}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
