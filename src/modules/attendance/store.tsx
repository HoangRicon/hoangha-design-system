"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  activeSession,
  emptyAttendance,
  isWorkDate,
  shiftWindow,
  updateClock,
  workDate,
  type Attendance,
  type ClockAction,
  type Registration,
  type ShiftId,
} from "./model";

const storageKey = "business.attendance.v1";

function read() {
  const value = localStorage.getItem(storageKey);
  if (!value) return emptyAttendance;
  const data = JSON.parse(value) as Attendance;
  if (!Array.isArray(data.sessions) || !Array.isArray(data.registrations))
    throw Error("Invalid attendance data");
  return data;
}

type Update = "ok" | "past" | "overlap" | "locked" | "storage";
type ContextValue = {
  data: Attendance;
  ready: boolean;
  now: number;
  clock: (action: ClockAction) => Update;
  register: (date: string, shift: ShiftId) => Update;
  cancel: (id: string) => Update;
};
const Context = createContext<ContextValue | null>(null);

export function AttendanceProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState(emptyAttendance);
  const [now, setNow] = useState(0);
  const [ready, setReady] = useState(false);
  const active = activeSession(data);
  useEffect(() => {
    function sync() {
      try {
        setData(read());
        setReady(true);
      } catch {
        setReady(false);
      }
      setNow(Date.now());
    }
    function onStorage(event: StorageEvent) {
      if (event.key === storageKey || event.key === null) sync();
    }
    sync();
    window.addEventListener("storage", onStorage);
    window.addEventListener("pageshow", sync);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  useEffect(() => {
    // Cập nhật ranh giới ca qua ngày mới và đồng hồ tính theo mốc thời gian thật.
    const timer = setInterval(() => setNow(Date.now()), active ? 1000 : 30_000);
    return () => clearInterval(timer);
  }, [active]);

  function mutate(
    apply: (current: Attendance, at: number) => Attendance | Update,
  ): Update {
    const at = Date.now();
    try {
      const next = apply(read(), at);
      if (typeof next === "string") return next;
      localStorage.setItem(storageKey, JSON.stringify(next));
      setData(next);
      setNow(at);
      return "ok";
    } catch {
      return "storage";
    }
  }

  return (
    <Context.Provider
      value={{
        data,
        now,
        ready,
        clock: (action) =>
          mutate((current, at) => updateClock(current, action, at)),
        register: (date, shift) =>
          mutate((current, at) => {
            const registration: Registration = {
              id: crypto.randomUUID(),
              date,
              shift,
            };
            if (!isWorkDate(date) || date < workDate(at)) return "past";
            const { from, until } = shiftWindow(registration);
            if (until <= at) return "past";
            if (
              current.registrations.some((row) => {
                const existing = shiftWindow(row);
                return from < existing.until && existing.from < until;
              })
            )
              return "overlap";
            return {
              ...current,
              registrations: [...current.registrations, registration],
            };
          }),
        cancel: (id) =>
          mutate((current, at) => {
            const row = current.registrations.find((item) => item.id === id);
            if (
              !row ||
              current.sessions.some((item) => item.registration?.id === id) ||
              shiftWindow(row).until <= at
            )
              return "locked";
            return {
              ...current,
              registrations: current.registrations.filter(
                (row) => row.id !== id,
              ),
            };
          }),
      }}
    >
      {children}
    </Context.Provider>
  );
}

export function useAttendance() {
  const value = useContext(Context);
  if (!value) throw Error("Attendance provider is missing");
  return value;
}
