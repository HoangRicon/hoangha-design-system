"use client";
import { useWorkSettings } from "../settings";
import { useState } from "react";
import {
  addDays,
  differenceInCalendarDays,
  format,
  isToday,
  isWeekend,
  parseISO,
  startOfWeek,
} from "date-fns";
import { enUS, vi } from "date-fns/locale";
import { Card, Icon, IconButton, Button } from "../..";
import { useTheme } from "../../theme";
import { People } from "../components";
import {
  dayKey,
  duration,
  offsetDate,
  type WorkActions,
  type WorkItem,
} from "../model";

export default function Timeline({
  items,
  edit,
  update,
  workload,
}: WorkActions & { workload: boolean }) {
  const { categories, tones, team, pct } = useWorkSettings();
  const { theme, t } = useTheme(),
    locale = theme.lang === "vi" ? vi : enUS;
  const [page, move] = useState(0),
    [weeks, zoom] = useState(2);
  const count = 7 * weeks,
    first = addDays(
      startOfWeek(new Date(), { weekStartsOn: 1 }),
      7 * page - (weeks > 2 ? 7 : 0),
    );
  const days = Array.from({ length: count }, (_, i) => addDays(first, i));
  const start = dayKey(first),
    end = dayKey(days[count - 1]);
  const rows = items
    .filter((v) => v.end >= start && v.start <= end)
    .sort((a, b) => a.start.localeCompare(b.start));
  const label = (v: Date) =>
    format(v, theme.lang === "vi" ? "dd/MM" : "MMM d", { locale });
  const bar = (v: WorkItem) => {
    const left = Math.max(
        0,
        differenceInCalendarDays(parseISO(v.start), first),
      ),
      right = Math.min(
        count,
        differenceInCalendarDays(parseISO(v.end), first) + 1,
      );
    return (
      <button
        key={v.id}
        className="gantt-bar"
        data-tone={tones[v.category]}
        style={{
          insetInlineStart: "calc(" + (100 * left) / count + "% + 2px)",
          width: "calc(" + (100 * (right - left)) / count + "% - 4px)",
        }}
        title={v.title + " · " + v.start + " – " + v.end}
        onClick={() => edit(v)}
        draggable
        onDragStart={(e) => {
          e.dataTransfer.setData("text/plain", v.id);
          e.dataTransfer.effectAllowed = "move";
        }}
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const task = items.find(
            (x) => x.id === e.dataTransfer.getData("text/plain"),
          );
          const rect = e.currentTarget.parentElement!.getBoundingClientRect();
          const day = Math.floor(
            ((theme.direction === "rtl"
              ? rect.right - e.clientX
              : e.clientX - rect.left) /
              rect.width) *
              count,
          );
          if (task) {
            const date = dayKey(addDays(first, day));
            update({
              ...task,
              start: date,
              end: offsetDate(date, duration(task) - 1),
            });
          }
        }}
      >
        <i style={{ width: pct(v) + "%" }} />
        <span>{pct(v)}%</span>
      </button>
    );
  };
  const background = (v?: WorkItem) => (
    <div className="time-days">
      {days.map((day) => (
        <span
          key={dayKey(day)}
          className={
            isToday(day) ? "is-today" : isWeekend(day) ? "is-weekend" : ""
          }
          data-date={dayKey(day)}
          onDragOver={(e) => {
            if (v) {
              e.preventDefault();
              e.currentTarget.dataset.hover = "true";
            }
          }}
          onDragLeave={(e) => delete e.currentTarget.dataset.hover}
          onDrop={(e) => {
            e.preventDefault();
            delete e.currentTarget.dataset.hover;
            const row = items.find(
              (item) => item.id === e.dataTransfer.getData("text/plain"),
            );
            if (row)
              update({
                ...row,
                start: dayKey(day),
                end: offsetDate(dayKey(day), duration(row) - 1),
              });
          }}
        />
      ))}
    </div>
  );
  return (
    <Card className="timeline-card">
      <header className="pad row between wrap">
        <div className="row plan-prev">
          <IconButton
            label={t("Previous week", "Tuần trước")}
            name="chevron-left"
            onClick={() => move(page - 1)}
          />
          <IconButton
            label={t("Next week", "Tuần sau")}
            name="chevron-right"
            onClick={() => move(page + 1)}
          />
          <h2>
            {label(first)} – {label(days[count - 1])},{" "}
            {format(days[count - 1], "yyyy")}
          </h2>
        </div>
        <div className="row wrap">
          <Button variant="text" onClick={() => move(0)}>
            {t("Today", "Hôm nay")}
          </Button>
          <div className="plan-modes">
            {[1, 2, 4].map((n) => (
              <button
                key={n}
                aria-pressed={weeks === n}
                onClick={() => zoom(n)}
              >
                {n} {t(n === 1 ? "week" : "weeks", "tuần")}
              </button>
            ))}
          </div>
        </div>
      </header>
      <div className="time-scroll scroll-area">
        <div
          className="time-canvas"
          style={
            {
              "--days": count,
              "--min": count * 40 + 270 + "px",
            } as React.CSSProperties
          }
        >
          <div className="time-line time-head">
            <div className="time-info">
              <strong>
                {workload
                  ? t("Team member", "Thành viên")
                  : t("Task", "Công việc")}
              </strong>
              <small>
                {workload ? t("Hours", "Số giờ") : t("Days", "Số ngày")}
              </small>
            </div>
            <div className="time-days">
              {days.map((day) => (
                <span
                  className={
                    isToday(day)
                      ? "is-today"
                      : isWeekend(day)
                        ? "is-weekend"
                        : ""
                  }
                  key={dayKey(day)}
                >
                  <small>{format(day, "EEEEEE", { locale })}</small>
                  <b>{format(day, "d")}</b>
                </span>
              ))}
            </div>
          </div>
          {workload
            ? team.map((p, i) => {
                const work = rows.filter((v) => v.assignees.includes(i));
                const effort = (v: WorkItem) =>
                  v.hours / duration(v) / v.assignees.length;
                const load = days.map((day) => {
                  const date = dayKey(day);
                  const list = work.filter(
                    (v) => v.start <= date && v.end >= date,
                  );
                  return {
                    date,
                    list,
                    hours: list.reduce((sum, v) => sum + effort(v), 0),
                  };
                });
                const total = load.reduce((n, c) => n + c.hours, 0);
                return (
                  <div key={i} className="resource-group">
                    <div className="time-line">
                      <div className="time-info">
                        <div className="row">
                          <People ids={[i]} />
                          <div>
                            <strong>{p.name}</strong>
                            <div className="muted small">{p.role}</div>
                          </div>
                        </div>
                        <strong>{+total.toFixed(1)}h</strong>
                      </div>
                      <div className="time-days">
                        {load.map(({ date, hours, list }) => (
                          <span
                            key={date}
                            className={
                              "resource-cell " +
                              (hours > 8
                                ? "over"
                                : hours > 4
                                  ? "busy"
                                  : hours > 0
                                    ? "light"
                                    : "")
                            }
                            title={list.map((v) => v.title).join(", ")}
                          >
                            {hours ? +hours.toFixed(1) + "h" : "·"}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="work-assigned">
                      {work.map((v) => (
                        <button
                          data-tone={tones[v.category]}
                          key={v.id}
                          onClick={() => edit(v)}
                        >
                          {v.title}
                        </button>
                      ))}
                      {!work.length && (
                        <small className="muted">
                          {t("Available", "Còn trống")}
                        </small>
                      )}
                    </div>
                  </div>
                );
              })
            : rows.map((v) => (
                <div className="time-line" key={v.id}>
                  <div className="time-info">
                    <button className="row grow" onClick={() => edit(v)}>
                      <People ids={v.assignees} limit={1} />
                      <span className="truncate">{v.title}</span>
                    </button>
                    <small>{duration(v)}d</small>
                  </div>
                  <div className="time-track">
                    {background(v)}
                    {bar(v)}
                  </div>
                </div>
              ))}
        </div>
      </div>
      {!workload && !rows.length && (
        <div className="grid-empty stack">
          <Icon name="calendar-x" size={32} />
          {t("No tasks in this period", "Không có việc trong giai đoạn này")}
        </div>
      )}
      <div className="time-legend row wrap">
        {workload ? (
          <>
            {[
              t("Up to 4h", "Đến 4 giờ"),
              t("4–8h", "4–8 giờ"),
              t("Over 8h", "Trên 8 giờ"),
            ].map((s, i) => (
              <span key={s}>
                <i data-tone={["success", "primary", "danger"][i]} />
                {s}
              </span>
            ))}
          </>
        ) : (
          <>
            {categories.map((n, i) => (
              <span key={i}>
                <i data-tone={tones[i]} />
                {n}
              </span>
            ))}
            <span className="muted">
              {t("Drag a bar to reschedule", "Kéo thanh để đổi ngày")}
            </span>
          </>
        )}
      </div>
    </Card>
  );
}
