"use client";
import { palette, useWorkSettings } from "../settings";
import {
  Fragment,
  useRef,
  useState,
  type CSSProperties,
  type DragEvent,
} from "react";
import * as Dropdown from "@radix-ui/react-dropdown-menu";
import { format, parseISO } from "date-fns";
import { vi, enUS } from "date-fns/locale";
import { Button, Card, Badge, Icon, IconButton, Menu } from "../..";
import { useTheme } from "../../theme";
import { dayKey, type WorkActions, type WorkItem } from "../model";
import { People } from "../components";

type DropTarget = { status: number; before: string | null };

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
    columns,
    priorities,
    tones,
    moveTo,
    completed,
    setColumnColor,
  } = useWorkSettings();
  const { t, theme } = useTheme();
  const [dropTarget, setDropTarget] = useState<DropTarget | null>(null),
    [dragging, setDragging] = useState<{ id: string; height: number } | null>(
      null,
    ),
    [collapsed, fold] = useState<number[]>([]);
  const pointer = useRef<{ status: number; contentY: number } | null>(null);
  function endDrag() {
    pointer.current = null;
    setDropTarget(null);
    setDragging(null);
  }
  function preview(e: DragEvent<HTMLElement>, status: number) {
    if (!dragging) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
    const body = e.currentTarget.querySelector<HTMLElement>(
      ":scope > .lane-cards",
    );
    const target = e.target instanceof Element ? e.target : null;
    const y = e.clientY;
    const overCards = body && body.contains(target);
    const contentY = overCards
      ? y - body.getBoundingClientRect().top + body.scrollTop
      : Infinity;
    if (
      pointer.current?.status === status &&
      pointer.current.contentY === contentY
    )
      return;
    pointer.current = { status, contentY };

    const openSlot = body?.querySelector(':scope > [data-open="true"]');
    const bounds = openSlot?.getBoundingClientRect();
    // Khi khe mở rộng dưới con trỏ, nó vẫn trỏ đến thẻ đứng sau khe.
    if (
      dropTarget?.status === status &&
      overCards &&
      bounds &&
      y >= bounds.top &&
      y < bounds.bottom
    )
      return;
    const card = overCards
      ? [...body.querySelectorAll<HTMLElement>(":scope > .work-card")].find(
          (card) => {
            const rect = card.getBoundingClientRect();
            return y < rect.top + rect.height / 2;
          },
        )
      : undefined;
    const before = card?.dataset.workId ?? null;
    setDropTarget((previous) =>
      previous?.status === status && previous.before === before
        ? previous
        : { status, before },
    );
  }
  function drop(e: DragEvent<HTMLElement>, status: number) {
    if (!dragging) return;
    e.preventDefault();
    const target =
      dropTarget?.status === status ? dropTarget : { status, before: null };
    const task = items.find((v) => v.id === dragging.id);
    endDrag();
    if (!task || target.before === task.id) return;
    const next = items.filter((v) => v.id !== task.id);
    const index =
      target.before === null
        ? next.findLastIndex((v) => v.status === status)
        : next.findIndex((v) => v.id === target.before && v.status === status);
    next.splice(
      index < 0 ? next.length : index + Number(target.before === null),
      0,
      moveTo(task, status),
    );
    save(next);
  }
  function card(task: WorkItem) {
    const { id, category, priority, checklist, comments } = task;
    const count = checklist.filter((x) => x.done).length;
    return (
      <Card
        draggable
        data-work-id={id}
        className={"work-card" + (dragging?.id === id ? " is-dragging" : "")}
        onDragStart={(e) => {
          e.dataTransfer.clearData();
          e.dataTransfer.setData("text/plain", id);
          e.dataTransfer.effectAllowed = "move";
          setDragging({ id, height: e.currentTarget.offsetHeight });
        }}
        onDragEnd={endDrag}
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
              ...columns.map(({ label, id: status }) => ({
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
  function dropSlot(status: number, before: string | null) {
    return (
      <div
        className="work-drop-slot"
        data-open={
          dropTarget?.status === status && dropTarget.before === before
        }
        aria-hidden="true"
      >
        <span>{t("Drop here", "Thả vào đây")}</span>
      </div>
    );
  }
  return (
    <div
      className="work-board scroll-area"
      data-dragging={!!dragging}
      style={
        {
          "--lane-count": columns.length,
          "--drop-height": `${dragging?.height ?? 0}px`,
        } as CSSProperties
      }
      onDragLeave={(e) => {
        const next =
          e.relatedTarget ?? document.elementFromPoint(e.clientX, e.clientY);
        if (next instanceof Node && e.currentTarget.contains(next)) return;
        pointer.current = null;
        setDropTarget(null);
      }}
    >
      {columns.map(({ label: name, id: status, color, defaultColor }) => {
        const list = items.filter((v) => v.status === status);
        const hidden = collapsed.includes(status);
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
            data-collapsed={hidden}
            style={{ "--lane-color": color } as CSSProperties}
            data-drop={dropTarget?.status === status}
            onDragOver={(e) => preview(e, status)}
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
                  onValueChange={(value) => setColumnColor(status, value)}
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
                {color !== defaultColor && (
                  <Dropdown.Item
                    className="option"
                    onSelect={() => setColumnColor(status, defaultColor)}
                  >
                    <Icon name="reset" size={18} />
                    {t("Reset color", "Đặt lại màu")}
                  </Dropdown.Item>
                )}
              </Menu>
            </header>
            {!hidden && (
              <>
                <div
                  className="lane-cards"
                  role="region"
                  aria-label={t("Cards in ", "Thẻ trong cột ") + name}
                  tabIndex={0}
                >
                  {list.length ? (
                    list.map((task) => (
                      <Fragment key={task.id}>
                        {dropSlot(status, task.id)}
                        {card(task)}
                      </Fragment>
                    ))
                  ) : (
                    <div className="lane-empty">
                      {t("No tasks", "Không có công việc")}
                    </div>
                  )}
                  {dropSlot(status, null)}
                </div>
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
