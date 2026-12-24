"use client";
import { useWorkSettings } from "./settings";
import {
  Avatar,
  Icon,
  Menu,
  IconButton,
  Button,
  Field,
  SelectField,
  ComboBox,
  Badge,
} from "..";
import { useTheme } from "../theme";
import { useState, type CSSProperties } from "react";
import { choices, type WorkItem } from "./model";
export function People({ ids, limit = 3 }: { ids: number[]; limit?: number }) {
  const { team } = useWorkSettings();
  const { t } = useTheme();
  return (
    <span
      className="work-people"
      title={ids.map((id) => team[id]?.name ?? "—").join(", ")}
    >
      {ids.slice(0, limit).map((i) =>
        team[i]?.photo ? (
          <Avatar key={i} src={team[i].photo} alt={team[i].name} size={29} />
        ) : (
          <span key={i}>
            {team[i]?.name
              .split(" ")
              .map((n) => n[0])
              .slice(0, 2)
              .join("") ?? "?"}
          </span>
        ),
      )}
      {ids.length > limit && <span>+{ids.length - limit}</span>}
      {!ids.length && <small>{t("Unassigned", "Chưa giao")}</small>}
    </span>
  );
}
export function Priority({ value }: { value: number }) {
  const { priorities } = useWorkSettings();
  return (
    <span
      className="work-priority"
      title={priorities[value]}
      data-tone={value === 2 ? "danger" : value === 1 ? "warning" : "secondary"}
    >
      <Icon name="flag" size={17} />
      {priorities[value]}
    </span>
  );
}
export function Status({
  item,
  update,
}: {
  item: WorkItem;
  update: (v: WorkItem) => void;
}) {
  const { lanes, columns, preferences, moveTo, completed } = useWorkSettings();
  const columnColor = preferences.syncColors
    ? columns.find(({ id }) => id === item.status)?.color
    : undefined;
  return (
    <Menu
      trigger={
        <button type="button" className="work-status">
          <Badge
            className={columnColor ? "work-status-synced" : undefined}
            style={
              columnColor
                ? ({ "--tone": columnColor } as CSSProperties)
                : undefined
            }
            tone={
              item.status === completed
                ? "success"
                : item.status === 2
                  ? "warning"
                  : item.status === 1
                    ? "primary"
                    : "secondary"
            }
          >
            {lanes[item.status]} <Icon name="chevron-down" size={15} />
          </Badge>
        </button>
      }
      items={columns.map(({ label, id: status }) => ({
        label,
        active: status === item.status,
        action: () => update(moveTo(item, status)),
      }))}
    />
  );
}
export function ItemEditor({
  item,
  submit,
  remove,
  close,
}: {
  item: WorkItem;
  submit: (v: WorkItem) => void;
  remove: () => void;
  close: () => void;
}) {
  const { t } = useTheme();
  const { statusOptions, moveTo, completed, team, priorities, categories } =
    useWorkSettings();
  const [draft, set] = useState(item),
    [allDay, setAllDay] = useState(!item.time),
    [line, add] = useState(""),
    [comment, write] = useState("");
  const patch = (data: Partial<WorkItem>) => set((v) => ({ ...v, ...data }));
  const event = draft.type === "event",
    invalidDates = draft.end < draft.start,
    invalidTime =
      !allDay &&
      (!draft.time ||
        !draft.until ||
        (draft.start === draft.end && draft.until <= draft.time));
  const addLine = () => {
    if (line.trim()) {
      patch({
        checklist: [...draft.checklist, { label: line.trim(), done: false }],
      });
      add("");
    }
  };
  const addComment = () => {
    if (comment.trim()) {
      patch({ comments: [...draft.comments, comment.trim()] });
      write("");
    }
  };
  return (
    <form
      className="work-form"
      onSubmit={(e) => {
        e.preventDefault();
        if (!draft.title.trim() || invalidDates || invalidTime) return;
        submit({
          ...draft,
          id: draft.id || crypto.randomUUID(),
          title: draft.title.trim(),
          comments: comment.trim()
            ? [...draft.comments, comment.trim()]
            : draft.comments,
          checklist: line.trim()
            ? [...draft.checklist, { label: line.trim(), done: false }]
            : draft.checklist,
        });
      }}
    >
      <div className="work-edit-fields">
        <Field
          autoFocus
          label={t("Title", "Tiêu đề")}
          name="title"
          value={draft.title}
          required
          onChange={(e) => patch({ title: e.target.value })}
        />
        <div className="work-pair">
          <SelectField
            label={t("Type", "Loại")}
            value={draft.type}
            options={[
              { value: "task", label: t("Task", "Công việc") },
              { value: "event", label: t("Event", "Sự kiện") },
            ]}
            onChange={(e) =>
              patch({ type: e.target.value as WorkItem["type"] })
            }
          />
          <SelectField
            label={t("Category", "Phân loại")}
            options={choices(categories)}
            value={String(draft.category)}
            onChange={(e) => patch({ category: +e.target.value })}
          />
        </div>
        <div className="work-pair">
          <SelectField
            label={t("Status", "Trạng thái")}
            options={statusOptions}
            value={String(draft.status)}
            onChange={(e) => set(moveTo(draft, +e.target.value))}
          />
          <SelectField
            label={t("Priority", "Ưu tiên")}
            options={choices(priorities)}
            value={String(draft.priority)}
            onChange={(e) => patch({ priority: +e.target.value })}
          />
        </div>
        <ComboBox<number, true>
          multiple
          label={t("Assignees", "Người thực hiện")}
          options={team.map((_, i) => i)}
          getOptionLabel={(id) => team[id]?.name ?? "—"}
          value={draft.assignees}
          onChange={(_, v) => patch({ assignees: v })}
          disableCloseOnSelect
        />
        <div className="work-pair">
          <Field
            type="date"
            label={t("Start date", "Bắt đầu")}
            value={draft.start}
            required
            onChange={(e) =>
              patch({
                start: e.target.value,
                end: draft.end < e.target.value ? e.target.value : draft.end,
              })
            }
          />
          <Field
            type="date"
            label={t("End date", "Kết thúc")}
            value={draft.end}
            min={draft.start}
            required
            onChange={(e) => patch({ end: e.target.value })}
            error={invalidDates && t("Check dates", "Kiểm tra ngày")}
          />
        </div>
        <label className="row">
          <input
            className="native-choice"
            type="checkbox"
            checked={allDay}
            onChange={(e) => {
              setAllDay(e.target.checked);
              patch(
                e.target.checked
                  ? { time: "", until: "" }
                  : { time: "09:00", until: "10:00" },
              );
            }}
          />
          {t("All day", "Cả ngày")}
        </label>
        {!allDay && (
          <div className="work-pair">
            <Field
              type="time"
              label={t("From", "Từ giờ")}
              required
              value={draft.time}
              onChange={(e) => patch({ time: e.target.value })}
            />
            <Field
              type="time"
              label={t("Until", "Đến giờ")}
              value={draft.until}
              required
              error={invalidTime && t("Check time", "Kiểm tra giờ")}
              onChange={(e) => patch({ until: e.target.value })}
            />
          </div>
        )}
        {!event && (
          <div className="work-pair">
            <Field
              type="number"
              label={t("Effort (hours)", "Dự kiến (giờ)")}
              value={draft.hours}
              min={0}
              max={9999}
              onChange={(e) => patch({ hours: +e.target.value })}
            />
            <Field
              type="number"
              label={t("Progress (%)", "Tiến độ (%)")}
              value={draft.progress}
              min={0}
              max={100}
              onChange={(e) =>
                patch({
                  progress: +e.target.value,
                  status:
                    +e.target.value === 100
                      ? completed
                      : draft.status === completed
                        ? completed === 1
                          ? 0
                          : 1
                        : draft.status,
                })
              }
            />
          </div>
        )}
        <Field
          multiline
          minRows={2}
          label={t("Description", "Mô tả")}
          value={draft.description}
          onChange={(e) => patch({ description: e.target.value })}
        />
        {!event && (
          <div className="stack work-notes">
            <h3>
              {t("Checklist", "Các bước")} ·{" "}
              {draft.checklist.filter((v) => v.done).length}/
              {draft.checklist.length}
            </h3>
            {draft.checklist.map((v, i) => (
              <div className="row" key={i}>
                <label className="row grow">
                  <input
                    type="checkbox"
                    className="native-choice"
                    checked={v.done}
                    onChange={() =>
                      patch({
                        checklist: draft.checklist.map((x, j) =>
                          j === i ? { ...v, done: !v.done } : x,
                        ),
                      })
                    }
                  />
                  {v.done ? <s>{v.label}</s> : v.label}
                </label>
                <IconButton
                  name="x"
                  label={t("Remove step", "Bỏ bước")}
                  onClick={() =>
                    patch({
                      checklist: draft.checklist.filter((_, j) => j !== i),
                    })
                  }
                />
              </div>
            ))}
            <div className="row">
              <Field
                label={t("New step", "Bước mới")}
                value={line}
                onChange={(e) => add(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    addLine();
                  }
                }}
              />
              <IconButton
                name="plus"
                label={t("Add step", "Thêm bước")}
                onClick={addLine}
              />
            </div>
          </div>
        )}
        <div className="stack work-notes">
          <h3>
            {t("Comments", "Bình luận")} · {draft.comments.length}
          </h3>
          {draft.comments.map((text, i) => (
            <p className="work-comment" key={i}>
              {text}
            </p>
          ))}
          <div className="row">
            <Field
              label={t("Write a comment", "Viết bình luận")}
              value={comment}
              onChange={(e) => write(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addComment();
                }
              }}
            />
            <IconButton
              label={t("Add comment", "Thêm bình luận")}
              name="send"
              onClick={addComment}
            />
          </div>
        </div>
      </div>
      <div className="row work-form-actions">
        <Button type="submit">{t("Save", "Lưu")}</Button>
        <Button variant="tonal" tone="secondary" onClick={close}>
          {t("Cancel", "Hủy")}
        </Button>
        <span className="grow" />
        {item.id && (
          <IconButton
            label={t("Delete", "Xóa")}
            name="trash"
            onClick={remove}
          />
        )}
      </div>
    </form>
  );
}
