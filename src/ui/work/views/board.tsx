"use client";
import { useWorkSettings } from "../settings";
import { useState, type CSSProperties } from "react";
import * as Dropdown from "@radix-ui/react-dropdown-menu";
import { format, parseISO } from "date-fns";
import { vi, enUS } from "date-fns/locale";
import { Button, Card, Badge, Icon, IconButton, Menu } from "../..";
import { useStored, useTheme } from "../../theme";
import { dayKey, type WorkActions, type WorkItem } from "../model";
import { People } from "../components";

const palette = [
  ["#f15b50", "Coral", "San hô"],
  ["#7946f5", "Violet", "Tím"],
  ["#e6a615", "Amber", "Vàng"],
  ["#2bb978", "Green", "Xanh lá"],
  ["#1675d1", "Blue", "Xanh dương"],
  ["#0c9fa5", "Teal", "Xanh ngọc"],
  ["#dc518d", "Pink", "Hồng"],
  ["#627593", "Slate", "Xám xanh"],
] as const;

export default function Board({
  items,
  edit,
  update,
  remove,
  create,
  save,
}: WorkActions) {
  const {
    categories,
    lanes,
    priorities,
    tones,
    moveTo,
    completed,
    laneColors,
    colorKey,
  } = useWorkSettings();
  const { t, theme } = useTheme();
  const [hover, setHover] = useState<number | null>(null),
    [collapsed, fold] = useState<number[]>([]);
  const names = lanes;
  const defaultColors = lanes.map(
    (_, i) => laneColors?.[i] ?? palette[i % palette.length][0],
  );
  const [colors, setColors] = useStored<Record<number, string>>(colorKey, {});
  function drop(e: React.DragEvent, status: number, before?: string) {
    e.preventDefault();
    e.stopPropagation();
    setHover(null);
    const id = e.dataTransfer.getData("text/plain"),
      task = items.find((v) => v.id === id);
    if (!task || before === id) return;
    const next = items.filter((v) => v.id !== id);
    const index = before ? next.findIndex((v) => v.id === before) : next.length;
    next.splice(index, 0, moveTo(task, status));
    save(next);
  }
  function card(task: WorkItem) {
    const { id, category, priority, checklist, comments } = task;
    const count = checklist.filter((x) => x.done).length;
    return (
      <Card
        key={id}
        draggable
        className="work-card"
        onDragStart={(e) => {
          e.dataTransfer.clearData();
          e.dataTransfer.setData("text/plain", id);
          e.dataTransfer.effectAllowed = "move";
        }}
        onDragEnd={() => setHover(null)}
        onDrop={(e) => drop(e, task.status, id)}
      >
        <div className="row between">
          <Badge tone={tones[category]}>{categories[category]}</Badge>
          <Menu
            trigger={
              <IconButton
                size={20}
                name="dots-horizontal-rounded"
                label={task.title}
              />
            }
            items={[
              {
                label: t("Edit details", "Chỉnh sửa"),
                icon: "edit",
                action: () => edit(task),
              },
              ...names.map((label, status) => ({
                label,
                active: status === task.status,
                action: () => update(moveTo(task, status)),
              })),
              {
                label: t("Delete", "Xóa"),
                icon: "trash",
                action: () => remove([id]),
              },
            ]}
          />
        </div>
        {task.cover && (
          <img
            src={task.cover}
            alt=""
            className="work-cover"
            draggable={false}
          />
        )}
        <button
          className="work-card-title"
          aria-label={t("Edit task details", "Chỉnh sửa chi tiết")}
          title={task.title}
          onClick={() => edit(task)}
        >
          {task.title}
        </button>
        {task.description && (
          <p className="work-description">{task.description}</p>
        )}
        {!!checklist.length && (
          <div className="work-check">
            <div className="row between">
              <span>
                <Icon name="list-check" size={18} />
                {t("Checklist", "Các bước")}
              </span>
              <small>
                {count}/{checklist.length}
              </small>
            </div>
            <div className="work-track">
              <i style={{ width: (100 * count) / checklist.length + "%" }} />
            </div>
          </div>
        )}
        <div className="work-meta">
          <span
            className={
              task.end < dayKey(new Date()) && task.status !== completed
                ? "danger"
                : ""
            }
          >
            <Icon name="calendar" size={15} />
            {format(
              parseISO(task.end),
              theme.lang === "vi" ? "dd/MM" : "MMM d",
              { locale: theme.lang === "vi" ? vi : enUS },
            )}
          </span>
          <span
            data-tone={
              priority === 2
                ? "danger"
                : priority === 1
                  ? "warning"
                  : "secondary"
            }
            title={priorities[priority]}
          >
            <Icon name="flag" size={16} />
          </span>
          {comments.length > 0 && (
            <span>
              <Icon name="comment-detail" size={16} />
              {comments.length}
            </span>
          )}
          <People ids={task.assignees} limit={2} />
        </div>
      </Card>
    );
  }
  return (
    <div
      className="work-board scroll-area"
      style={{ "--lane-count": names.length } as CSSProperties}
    >
      {names.map((name, status) => {
        const list = items.filter((v) => v.status === status);
        const hidden = collapsed.includes(status);
        const color =
          palette.find(([hex]) => hex === colors[status])?.[0] ??
          defaultColors[status];
        const toggle = () =>
          fold(
            hidden
              ? collapsed.filter((n) => n !== status)
              : [...collapsed, status],
          );
        return (
          <section
            key={status}
            className="lane"
            style={{ "--lane-color": color } as CSSProperties}
            data-drop={hover === status}
            onDragOver={(e) => {
              e.preventDefault();
              setHover(status);
            }}
            onDragLeave={(e) => {
              if (
                !(e.relatedTarget instanceof Node) ||
                !e.currentTarget.contains(e.relatedTarget)
              )
                setHover(null);
            }}
            onDrop={(e) => drop(e, status)}
          >
            <header className="row">
              <button
                aria-expanded={!hidden}
                className="row grow"
                onClick={toggle}
              >
                {name} <span>{list.length}</span>
              </button>
              <Menu
                trigger={
                  <IconButton
                    name="dots-vertical-rounded"
                    label={t("Column actions", "Tác vụ cột") + " " + name}
                    size={20}
                  />
                }
                items={[
                  {
                    label: t("Add task", "Thêm việc"),
                    icon: "plus",
                    action: () => create(undefined, status),
                  },
                  {
                    label: hidden
                      ? t("Expand", "Mở cột")
                      : t("Collapse", "Thu cột"),
                    icon: hidden ? "expand" : "collapse",
                    action: toggle,
                  },
                  {
                    label: t("Sort by due date", "Xếp theo hạn"),
                    icon: "sort",
                    action: () =>
                      save([
                        ...items.filter((v) => v.status !== status),
                        ...list.sort((a, b) => a.end.localeCompare(b.end)),
                      ]),
                  },
                ]}
              >
                <Dropdown.Separator className="lane-menu-line" />
                <Dropdown.Label className="lane-color-title">
                  {t("Column color", "Màu cột")}
                </Dropdown.Label>
                <Dropdown.RadioGroup
                  className="lane-colors"
                  aria-label={t("Column color", "Màu cột")}
                  value={color}
                  onValueChange={(value) =>
                    setColors({ ...colors, [status]: value })
                  }
                >
                  {palette.map(([hex, en, vi]) => (
                    <Dropdown.RadioItem
                      key={hex}
                      value={hex}
                      aria-label={t(en, vi)}
                      title={t(en, vi)}
                      textValue={t(en, vi)}
                      style={{ "--lane-color": hex } as CSSProperties}
                    >
                      <Dropdown.ItemIndicator>
                        <Icon name="check" size={19} />
                      </Dropdown.ItemIndicator>
                    </Dropdown.RadioItem>
                  ))}
                </Dropdown.RadioGroup>
                {color !== defaultColors[status] && (
                  <Dropdown.Item
                    className="option"
                    onSelect={() =>
                      setColors({ ...colors, [status]: defaultColors[status] })
                    }
                  >
                    <Icon name="reset" size={18} />
                    {t("Reset color", "Đặt lại màu")}
                  </Dropdown.Item>
                )}
              </Menu>
            </header>
            {!hidden && (
              <>
                {list.length ? (
                  list.map(card)
                ) : (
                  <div className="lane-empty">
                    {t("No tasks", "Không có công việc")}
                  </div>
                )}
                <Button
                  variant="text"
                  className="lane-add"
                  onClick={() => create(undefined, status)}
                >
                  <Icon name="plus" size={18} />
                  {t("Add task", "Thêm việc")}
                </Button>
              </>
            )}
          </section>
        );
      })}
    </div>
  );
}
