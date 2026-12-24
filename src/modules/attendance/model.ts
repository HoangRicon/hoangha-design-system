import type { Tone } from "@/ui";

export const attendancePath = "/shifts";
export const timeZone = "Asia/Ho_Chi_Minh";
export const timeZoneLabel = "UTC+7";

export const shifts = [
  { id: "morning", en: "Morning", vi: "Ca sáng", start: "08:00", end: "12:00" },
  {
    id: "afternoon",
    en: "Afternoon",
    vi: "Ca chiều",
    start: "13:00",
    end: "17:00",
  },
  { id: "evening", en: "Evening", vi: "Ca tối", start: "18:00", end: "22:00" },
  { id: "night", en: "Night", vi: "Ca đêm", start: "22:00", end: "06:00" },
] as const;

export const statuses = {
  off: { en: "Off shift", vi: "Ngoài ca", tone: "secondary" },
  working: { en: "Working", vi: "Đang làm việc", tone: "success" },
  break: { en: "On break", vi: "Đang nghỉ", tone: "warning" },
} as const satisfies Record<string, { en: string; vi: string; tone: Tone }>;

export type ShiftId = (typeof shifts)[number]["id"];
export type Registration = { id: string; date: string; shift: ShiftId };
export type Session = {
  id: string;
  registration?: Registration;
  start: number;
  end?: number;
  breakStart?: number;
  breakMs: number;
};
export type Attendance = { registrations: Registration[]; sessions: Session[] };
export const emptyAttendance: Attendance = { registrations: [], sessions: [] };

const dateFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone,
  dateStyle: "short",
});
export const workDate = (at: number) => dateFormat.format(at);
export const shiftById = (id: ShiftId) =>
  shifts.find((shift) => shift.id === id)!;

export function shiftWindow({ date, shift }: Registration) {
  const { start, end } = shiftById(shift);
  const from = Date.parse(date + "T" + start + ":00+07:00");
  const until =
    Date.parse(date + "T" + end + ":00+07:00") +
    (end <= start ? 86_400_000 : 0);
  return { from, until };
}

export function isWorkDate(date: string) {
  const instant = Date.parse(date + "T00:00:00+07:00");
  return (
    /^\d{4}-\d{2}-\d{2}$/.test(date) &&
    Number.isFinite(instant) &&
    workDate(instant) === date
  );
}

export const activeSession = (data: Attendance) =>
  data.sessions.find((row) => row.end === undefined);
export const workStatus = (session?: Session) =>
  !session ? "off" : session.breakStart !== undefined ? "break" : "working";

export function workingMs(row: Session, now: number) {
  const through = row.end ?? row.breakStart ?? now;
  return Math.max(0, through - row.start - row.breakMs);
}

export function displayDuration(ms: number) {
  const minutes = Math.floor(ms / 60_000);
  return (
    String(Math.floor(minutes / 60)).padStart(2, "0") +
    ":" +
    String(minutes % 60).padStart(2, "0")
  );
}

export function availableShifts(data: Attendance) {
  const used = new Set(data.sessions.map((row) => row.registration?.id));
  return data.registrations.filter((row) => !used.has(row.id));
}

export function currentShift(data: Attendance, now: number) {
  return availableShifts(data).find((row) => {
    const { from, until } = shiftWindow(row);
    return from <= now && now < until;
  });
}

export type ClockAction = "in" | "out" | "pause" | "resume";

export function updateClock(
  data: Attendance,
  action: ClockAction,
  now: number,
): Attendance {
  const active = activeSession(data);
  if (action === "in") {
    if (active) return data;
    const row: Session = {
      id: crypto.randomUUID(),
      start: now,
      breakMs: 0,
      registration: currentShift(data, now),
    };
    return { ...data, sessions: [row, ...data.sessions] };
  }
  if (!active) return data;
  const onBreak = active.breakStart !== undefined;
  const breakMs =
    active.breakMs + (onBreak ? Math.max(0, now - active.breakStart!) : 0);
  let next: Session;
  if (action === "out")
    next = {
      ...active,
      end: Math.max(now, active.start),
      breakStart: undefined,
      breakMs,
    };
  else if (action === "pause" && !onBreak)
    next = { ...active, breakStart: now };
  else if (action === "resume" && onBreak)
    next = { ...active, breakStart: undefined, breakMs };
  else return data;
  return {
    ...data,
    sessions: data.sessions.map((row) => (row.id === active.id ? next : row)),
  };
}
