"use client";
import { useWorkSettings } from "../settings";
import { useRef, useState } from "react";
import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import timeGridPlugin from "@fullcalendar/timegrid";
import listPlugin from "@fullcalendar/list";
import interactionPlugin from "@fullcalendar/interaction";
import viLocale from "@fullcalendar/core/locales/vi";
import type { EventApi } from "@fullcalendar/core";
import {
  format,
  addDays,
  addHours,
  addMonths,
  startOfWeek,
  startOfMonth,
  isSameMonth,
  isToday,
} from "date-fns";
import { enUS, vi } from "date-fns/locale";
import { Button, Icon, IconButton, Card } from "../..";
import { useTheme } from "../../theme";
import { dayKey, offsetDate, type WorkActions, type WorkItem } from "../model";
const plugins = [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin];
const modes = ["dayGridMonth", "timeGridWeek", "timeGridDay", "listMonth"];
function calendarEvent(v: WorkItem, tones: string[]) {
  return {
    id: v.id,
    title: v.title,
    start: v.time ? v.start + "T" + v.time : v.start,
    end: v.time ? v.end + "T" + v.until : offsetDate(v.end, 1),
    allDay: !v.time,
    classNames: ["event-" + tones[v.category]],
    extendedProps: { task: v.type === "task" },
  };
}
export default function Calendar({
  items,
  edit,
  update,
  create,
  day,
  choose,
}: WorkActions & { day: Date; choose: (date: Date) => void }) {
  const { categories, tones } = useWorkSettings();
  const { t, theme } = useTheme(),
    locale = theme.lang === "vi" ? vi : enUS;
  const calendar = useRef<FullCalendar>(null);
  const [heading, label] = useState(""),
    [mode, setMode] = useState(0),
    [filters, show] = useState(false),
    [hidden, hide] = useState<number[]>([]),
    [tasks, include] = useState(true);
  const all = categories;
  const first = startOfWeek(startOfMonth(day), { weekStartsOn: 1 });
  const active = items.filter(
    (v) => !hidden.includes(v.category) && (tasks || v.type === "event"),
  );
  const api = () => calendar.current?.getApi();
  const change = (event: EventApi) => {
    const current = items.find((v) => v.id === event.id);
    if (!current || !event.start) return;
    const start = dayKey(event.start);
    const finish =
      event.end ??
      (event.allDay ? addDays(event.start, 1) : addHours(event.start, 1));
    const end = event.allDay ? offsetDate(dayKey(finish), -1) : dayKey(finish);
    update({
      ...current,
      start,
      end,
      time: event.allDay ? "" : format(event.start, "HH:mm"),
      until: event.allDay ? "" : format(finish, "HH:mm"),
    });
  };
  const jump = (date: Date) => {
    choose(date);
    api()?.gotoDate(date);
  };
  const switchView = (index: number) => {
    api()?.changeView(modes[index]);
    setMode(index);
  };
  return (
    <Card className="planner calendar">
      <aside data-open={filters}>
        <div className="plan-add">
          <Button onClick={() => create(dayKey(day))}>
            <Icon name="plus" size={19} />
            {t("Add event", "Thêm sự kiện")}
          </Button>
        </div>
        <div className="plan-mini">
          <header className="row between">
            <IconButton
              label={t("Previous month", "Tháng trước")}
              name="chevron-left"
              onClick={() => jump(addMonths(day, -1))}
            />
            <strong>{format(day, "MMMM yyyy", { locale })}</strong>
            <IconButton
              label={t("Next month", "Tháng sau")}
              name="chevron-right"
              onClick={() => jump(addMonths(day, 1))}
            />
          </header>
          <div className="mini-days">
            {Array.from({ length: 7 }, (_, i) => (
              <strong key={i}>
                {format(addDays(first, i), "EEEEEE", { locale })}
              </strong>
            ))}
            {Array.from({ length: 42 }, (_, i) => {
              const date = addDays(first, i);
              return (
                <button
                  key={i}
                  aria-label={dayKey(date)}
                  className={!isSameMonth(date, day) ? "subtle" : ""}
                  aria-current={isToday(date) ? "date" : undefined}
                  aria-pressed={dayKey(date) === dayKey(day)}
                  onClick={() => jump(date)}
                >
                  {date.getDate()}
                </button>
              );
            })}
          </div>
        </div>
        <div className="plan-filter">
          <h2>{t("Event filters", "Bộ lọc sự kiện")}</h2>
          <label>
            <input
              className="native-choice"
              type="checkbox"
              checked={!hidden.length}
              ref={(el) => {
                if (el)
                  el.indeterminate =
                    !!hidden.length && hidden.length < all.length;
              }}
              onChange={(e) =>
                hide(e.target.checked ? [] : all.map((_, i) => i))
              }
            />
            {t("View all", "Tất cả")}
          </label>
          {all.map((name, i) => (
            <label data-tone={tones[i]} key={i}>
              <input
                className="native-choice"
                type="checkbox"
                checked={!hidden.includes(i)}
                onChange={(e) =>
                  hide(
                    e.target.checked
                      ? hidden.filter((k) => k !== i)
                      : [...hidden, i],
                  )
                }
              />
              {name}
            </label>
          ))}
          <hr />
          <label>
            <input
              className="native-choice"
              type="checkbox"
              checked={tasks}
              onChange={(e) => include(e.target.checked)}
            />
            {t("Show tasks", "Hiện công việc")}
          </label>
        </div>
      </aside>
      <div className="plan-main">
        <header className="row between wrap">
          <div className="row plan-prev">
            <IconButton
              className="plan-mobile"
              label={t("Calendar filters", "Bộ lọc lịch")}
              name="filter"
              onClick={() => show(!filters)}
            />
            <IconButton
              label={t("Previous", "Trước")}
              name="chevron-left"
              onClick={() => api()?.prev()}
            />
            <IconButton
              label={t("Next", "Sau")}
              name="chevron-right"
              onClick={() => api()?.next()}
            />
            <h2>{heading}</h2>
          </div>
          <div className="row">
            <Button
              variant="text"
              className="plan-today"
              onClick={() => jump(new Date())}
            >
              {t("Today", "Hôm nay")}
            </Button>
            <div className="plan-modes">
              {[
                t("Month", "Tháng"),
                t("Week", "Tuần"),
                t("Day", "Ngày"),
                t("List", "Danh sách"),
              ].map((text, i) => (
                <button
                  key={i}
                  aria-pressed={mode === i}
                  onClick={() => switchView(i)}
                >
                  {text}
                </button>
              ))}
            </div>
          </div>
        </header>
        <FullCalendar
          ref={calendar}
          plugins={plugins}
          headerToolbar={false}
          initialView="dayGridMonth"
          locale={theme.lang === "vi" ? viLocale : "en"}
          direction={theme.direction}
          firstDay={1}
          height={mode === 1 || mode === 2 ? 670 : "auto"}
          eventTimeFormat={{
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }}
          displayEventEnd={false}
          dayMaxEvents={3}
          editable
          selectable
          eventResizableFromStart
          nowIndicator
          navLinks
          slotMinTime="00:00:00"
          slotMaxTime="24:00:00"
          scrollTime="07:00:00"
          buttonText={{ today: t("Today", "Hôm nay") }}
          moreLinkClick="day"
          moreLinkContent={(v) => "+" + v.num + " " + t("more", "khác")}
          events={active.map((item) => calendarEvent(item, tones))}
          datesSet={(info) => {
            label(info.view.title);
            setMode(modes.indexOf(info.view.type));
            choose(info.view.calendar.getDate());
          }}
          eventDidMount={(info) => {
            info.el.title = info.event.title;
          }}
          eventClick={(info) => {
            const v = items.find((x) => x.id === info.event.id);
            if (v) edit(v);
          }}
          eventDrop={(info) => change(info.event)}
          eventResize={(info) => change(info.event)}
          select={(info) => {
            create(dayKey(info.start), 0, {
              end: info.allDay
                ? offsetDate(dayKey(info.end), -1)
                : dayKey(info.end),
              time: info.allDay ? "" : format(info.start, "HH:mm"),
              until: info.allDay ? "" : format(info.end, "HH:mm"),
            });
            api()?.unselect();
          }}
        />
      </div>
    </Card>
  );
}
