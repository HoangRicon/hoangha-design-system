"use client";

import Link from "next/link";
import { Button, Icon, Popover, useToast } from "@/ui";
import { useTheme } from "@/ui/theme";
import {
  activeSession,
  attendancePath,
  displayDuration,
  shiftById,
  statuses,
  timeZone,
  workingMs,
  workStatus,
} from "./model";
import { useAttendance } from "./store";

export function ClockControls() {
  const { ready, data, clock } = useAttendance();
  const { t } = useTheme();
  const toast = useToast();
  const active = activeSession(data);
  const pause = active?.breakStart !== undefined;
  function act(action: Parameters<typeof clock>[0]) {
    if (clock(action) === "storage")
      toast(t("Could not save attendance.", "Không thể lưu chấm công."), {
        tone: "danger",
      });
  }

  if (!active)
    return (
      <Button disabled={!ready} onClick={() => act("in")}>
        <Icon name="log-in" size={18} />
        {t("Clock in", "Vào ca")}
      </Button>
    );

  return (
    <div className="row wrap attendance-actions">
      <Button
        variant="tonal"
        tone="secondary"
        disabled={!ready}
        onClick={() => act(pause ? "resume" : "pause")}
      >
        <Icon name={pause ? "play" : "pause"} size={18} />
        {pause ? t("Resume", "Tiếp tục") : t("Take a break", "Tạm nghỉ")}
      </Button>
      <Button
        variant="outline"
        tone="danger"
        disabled={!ready}
        onClick={() => act("out")}
      >
        <Icon name="log-out" size={18} />
        {t("Clock out", "Ra ca")}
      </Button>
    </div>
  );
}

export function ShiftHeaderLink() {
  const { t } = useTheme();
  return (
    <Link
      href={attendancePath}
      className="shift-trigger"
      aria-label={t("Manage shifts", "Quản lý ca làm")}
      title={t("Manage shifts", "Quản lý ca làm")}
    >
      <Icon name="calendar-event" size={18} />
      <span>{t("Shifts", "Ca làm")}</span>
    </Link>
  );
}

export function WorkStatus() {
  const { data, now, ready } = useAttendance();
  const { t, theme } = useTheme();
  const active = activeSession(data);
  const status = statuses[workStatus(active)];
  const label = ready ? t(status.en, status.vi) : t("Attendance", "Chấm công");
  const schedule = active?.registration && shiftById(active.registration.shift);
  return (
    <Popover
      trigger={
        <button
          type="button"
          className="attendance-trigger"
          data-tone={status.tone}
          aria-label={t("Work status", "Trạng thái làm việc") + " · " + label}
          title={t("Update work status", "Cập nhật trạng thái làm việc")}
        >
          <Icon name="time-five" size={19} />
          <span className="attendance-trigger-label">{label}</span>
          <span className="attendance-dot" aria-hidden="true" />
        </button>
      }
    >
      <div className="attendance-pop pad stack">
        <div className="row between">
          <h2>{t("Attendance", "Chấm công")}</h2>
          <span
            className="attendance-status"
            data-tone={status.tone}
            role="status"
          >
            {label}
          </span>
        </div>
        {active && (
          <div className="attendance-pop-time">
            <strong>{displayDuration(workingMs(active, now))}</strong>
            <small>
              {schedule ? t(schedule.en, schedule.vi) + " · " : ""}
              {t("Since", "Từ")}{" "}
              {new Intl.DateTimeFormat(theme.lang, {
                timeZone,
                hour: "2-digit",
                minute: "2-digit",
                hourCycle: "h23",
              }).format(active.start)}
            </small>
          </div>
        )}
        <ClockControls />
        <Link href={attendancePath} className="row">
          <Icon name="calendar" size={18} />
          {t("Manage and register shifts", "Quản lý và đăng ký ca")}
        </Link>
      </div>
    </Popover>
  );
}
