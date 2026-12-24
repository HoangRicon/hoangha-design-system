"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardHeader,
  Field,
  Icon,
  Modal,
  SelectField,
  useToast,
} from "@/ui";
import { useTheme } from "@/ui/theme";
import { ClockControls } from "./header";
import {
  activeSession,
  availableShifts,
  displayDuration,
  shiftById,
  shifts,
  shiftWindow,
  statuses,
  timeZone,
  timeZoneLabel,
  workDate,
  workingMs,
  workStatus,
  type Registration,
  type ShiftId,
} from "./model";
import { useAttendance } from "./store";

export default function AttendancePage() {
  const { data, ready, now, register, cancel } = useAttendance();
  const { t, theme } = useTheme();
  const toast = useToast();
  const active = activeSession(data);
  const status = statuses[workStatus(active)];
  const today = now ? workDate(now) : "";
  const [registrationOpen, showRegistration] = useState(false);
  const [date, setDate] = useState("");
  const [shift, setShift] = useState<ShiftId>("morning");
  const [error, setError] = useState("");
  const [pendingCancel, confirmCancel] = useState<Registration>();
  const [history, showHistory] = useState(false);
  const upcoming = availableShifts(data)
    .filter((row) => shiftWindow(row).until > now)
    .sort((a, b) => shiftWindow(a).from - shiftWindow(b).from);
  const latest = data.sessions.slice(0, history ? undefined : 10);
  const next = upcoming[0];
  const completedToday = data.sessions.filter(
    (row) => workDate(row.start) === today,
  );
  const todayDuration = completedToday.reduce(
    (total, row) => total + workingMs(row, now),
    0,
  );
  const format = new Intl.DateTimeFormat(
    theme.lang === "vi" ? "vi-VN" : "en-GB",
    { timeZone, dateStyle: "medium" },
  );
  const formatTime = new Intl.DateTimeFormat(theme.lang, {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const showDate = (value: string) =>
    format.format(Date.parse(value + "T12:00:00+07:00"));
  const name = (row: Registration) => {
    const entry = shiftById(row.shift);
    return t(entry.en, entry.vi);
  };

  return (
    <section className="attendance-page stack">
      <div className="attendance-page-head row between wrap">
        <div>
          <h1>{t("Shift management", "Quản lý ca làm")}</h1>
          <p className="muted">
            {t(
              "Register shifts and review your attendance.",
              "Đăng ký ca và theo dõi lịch sử chấm công.",
            )}
          </p>
        </div>
        <Button
          disabled={!ready}
          onClick={() => {
            setDate(today);
            setError("");
            showRegistration(true);
          }}
        >
          <Icon name="plus" size={19} />
          {t("Register shift", "Đăng ký ca")}
        </Button>
      </div>
      <div className="attendance-summary">
        <Card className="attendance-current pad stack">
          <h2>{t("Current status", "Trạng thái hiện tại")}</h2>
          <div>
            <Badge tone={status.tone} variant="dot">
              {ready ? t(status.en, status.vi) : t("Loading", "Đang tải")}
            </Badge>
          </div>
          <ClockControls />
        </Card>
        <Card className="pad stack">
          <h2>{t("Time worked today", "Thời gian làm hôm nay")}</h2>
          <strong className="attendance-value">
            {displayDuration(todayDuration)}
          </strong>
          <small className="muted">
            {t("Excluding breaks", "Đã trừ thời gian nghỉ")} · {timeZoneLabel}
          </small>
        </Card>
        <Card className="pad stack">
          <h2>{t("Next registered shift", "Ca đăng ký tiếp theo")}</h2>
          <strong className="attendance-value">
            {next ? name(next) : "—"}
          </strong>
          <small className="muted">
            {next
              ? showDate(next.date) + " · " + shiftById(next.shift).start
              : t("No upcoming shift", "Chưa có ca sắp tới")}
          </small>
        </Card>
      </div>
      <Card>
        <CardHeader title={t("Registered shifts", "Ca đã đăng ký")} />
        {data.registrations.length ? (
          <div className="table-wrap">
            <table aria-label={t("Registered shifts", "Ca đã đăng ký")}>
              <thead>
                <tr>
                  <th>{t("Date", "Ngày")}</th>
                  <th>{t("Shift", "Ca làm")}</th>
                  <th>{t("Schedule", "Giờ làm")}</th>
                  <th>{t("Status", "Trạng thái")}</th>
                  <th>{t("Actions", "Thao tác")}</th>
                </tr>
              </thead>
              <tbody>
                {[...data.registrations]
                  .sort((a, b) => shiftWindow(b).from - shiftWindow(a).from)
                  .map((row) => {
                    const entry = shiftById(row.shift);
                    const session = data.sessions.find(
                      (item) => item.registration?.id === row.id,
                    );
                    const elapsed = shiftWindow(row).until <= now;
                    return (
                      <tr key={row.id}>
                        <td>{showDate(row.date)}</td>
                        <td>{name(row)}</td>
                        <td>
                          {entry.start} – {entry.end}
                          {entry.end < entry.start && (
                            <small className="muted"> (+1)</small>
                          )}
                        </td>
                        <td>
                          <Badge
                            tone={
                              session
                                ? "success"
                                : elapsed
                                  ? "secondary"
                                  : "info"
                            }
                          >
                            {session
                              ? session.end === undefined
                                ? t("In progress", "Đang trong ca")
                                : t("Completed", "Hoàn thành")
                              : elapsed
                                ? t("Expired", "Đã qua lịch")
                                : t("Registered", "Đã đăng ký")}
                          </Badge>
                        </td>
                        <td>
                          {!session && !elapsed && (
                            <Button
                              size="sm"
                              variant="text"
                              tone="danger"
                              onClick={() => confirmCancel(row)}
                            >
                              {t("Cancel shift", "Hủy ca")}
                            </Button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="attendance-empty muted">
            {t("No registered shifts yet.", "Bạn chưa đăng ký ca nào.")}
          </p>
        )}
      </Card>
      <Card>
        <CardHeader title={t("Attendance history", "Lịch sử chấm công")} />
        {latest.length ? (
          <div className="table-wrap">
            <table aria-label={t("Attendance history", "Lịch sử chấm công")}>
              <thead>
                <tr>
                  <th>{t("Date", "Ngày")}</th>
                  <th>{t("Shift", "Ca làm")}</th>
                  <th>{t("Clock in", "Vào ca")}</th>
                  <th>{t("Clock out", "Ra ca")}</th>
                  <th>{t("Worked", "Giờ công")}</th>
                </tr>
              </thead>
              <tbody>
                {latest.map((row) => (
                  <tr key={row.id}>
                    <td>{format.format(row.start)}</td>
                    <td>
                      {row.registration
                        ? name(row.registration)
                        : t("Unscheduled", "Ngoài lịch")}
                    </td>
                    <td>{formatTime.format(row.start)}</td>
                    <td>
                      {row.end === undefined
                        ? "—"
                        : formatTime.format(row.end) +
                          (workDate(row.start) === workDate(row.end)
                            ? ""
                            : " · " + format.format(row.end))}
                    </td>
                    <td>{displayDuration(workingMs(row, now))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="attendance-empty muted">
            {t("No attendance entries yet.", "Chưa có lượt chấm công.")}
          </p>
        )}
        {data.sessions.length > 10 && (
          <div className="pad">
            <Button variant="text" onClick={() => showHistory(!history)}>
              {history
                ? t("Show fewer", "Thu gọn")
                : t("Show all", "Xem tất cả")}
            </Button>
          </div>
        )}
      </Card>
      <small className="muted">
        {t(
          "Demo data is stored in this browser.",
          "Dữ liệu mẫu được lưu trong trình duyệt này.",
        )}
      </small>
      <Modal
        open={registrationOpen}
        title={t("Register shift", "Đăng ký ca")}
        onOpenChange={showRegistration}
        className="attendance-dialog"
        drawer
      >
        <form
          className="pad stack"
          onSubmit={(event) => {
            event.preventDefault();
            const result = register(date, shift);
            if (result === "ok") {
              showRegistration(false);
              return;
            }
            setError(
              result === "overlap"
                ? t(
                    "This time overlaps a registered shift.",
                    "Khung giờ này trùng với ca đã đăng ký.",
                  )
                : result === "past"
                  ? t(
                      "Select a shift that has not ended.",
                      "Hãy chọn ca chưa kết thúc.",
                    )
                  : t("Could not save the shift.", "Không thể lưu ca làm."),
            );
          }}
        >
          <Field
            type="date"
            label={t("Work date", "Ngày làm việc")}
            value={date}
            min={today}
            required
            onChange={(event) => {
              setDate(event.target.value);
              setError("");
            }}
          />
          <SelectField
            label={t("Shift", "Ca làm")}
            value={shift}
            onChange={(event) => {
              setShift(event.target.value as ShiftId);
              setError("");
            }}
            options={shifts.map((item) => ({
              value: item.id,
              label:
                t(item.en, item.vi) +
                " · " +
                item.start +
                " – " +
                item.end +
                (item.end < item.start ? " (+1)" : ""),
            }))}
          />
          {error && (
            <p className="danger" role="alert">
              {error}
            </p>
          )}
          <div className="row wrap">
            <Button type="submit">
              {t("Confirm registration", "Xác nhận đăng ký")}
            </Button>
            <Button variant="text" onClick={() => showRegistration(false)}>
              {t("Close", "Đóng")}
            </Button>
          </div>
        </form>
      </Modal>
      <Modal
        open={!!pendingCancel}
        title={t("Cancel this shift?", "Hủy ca này?")}
        onOpenChange={(open) => {
          if (!open) confirmCancel(undefined);
        }}
      >
        <div className="pad stack">
          {pendingCancel && (
            <p>
              {name(pendingCancel)} · {showDate(pendingCancel.date)}
            </p>
          )}
          <div className="row wrap">
            <Button
              tone="danger"
              onClick={() => {
                if (!pendingCancel) return;
                const result = cancel(pendingCancel.id);
                if (result !== "ok")
                  toast(
                    t(
                      "This shift could not be cancelled.",
                      "Không thể hủy ca này.",
                    ),
                    { tone: "danger" },
                  );
                confirmCancel(undefined);
              }}
            >
              {t("Confirm cancellation", "Xác nhận hủy")}
            </Button>
            <Button variant="text" onClick={() => confirmCancel(undefined)}>
              {t("Keep shift", "Giữ ca")}
            </Button>
          </div>
        </div>
      </Modal>
    </section>
  );
}
