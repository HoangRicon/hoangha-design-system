"use client";
import { useLayoutEffect, useState } from "react";
import { useTheme } from "@/ui/theme";
import { blank, dayKey, type WorkItem, type Translate } from "@/ui/work/model";
import { demoWork } from "./fixtures";

export const workKey = "sneat.work.v2";
function read(t: Translate): WorkItem[] {
  const initial = demoWork(t);
  try {
    const saved = localStorage.getItem(workKey);
    if (saved !== null) {
      const data = JSON.parse(saved);
      if (Array.isArray(data)) return data;
    }
    // Người dùng phiên bản cũ có thể đã thêm hoặc xóa toàn bộ thẻ.
    const tasks = localStorage.getItem("sneat.tasks");
    const events = localStorage.getItem("sneat.events");
    const list =
      tasks === null
        ? initial.filter((v) => v.type === "task")
        : (JSON.parse(tasks) as { name: string; status: number }[]).map(
            (row, i) => ({
              ...blank(dayKey(new Date()), row.status === 2 ? 3 : row.status),
              id: "t" + i,
              title: row.name,
            }),
          );
    const meetings =
      events === null
        ? initial.filter((v) => v.type === "event")
        : Object.entries(
            JSON.parse(events) as Record<string, string[]>,
          ).flatMap(([day, titles]) =>
            titles.map((title, i): WorkItem => ({
              ...blank(day),
              title,
              id: day + "-" + i,
              type: "event",
              category: 4,
            })),
          );
    return [...list, ...meetings];
  } catch {
    return initial;
  }
}
export function useWork() {
  const { t, theme } = useTheme();
  const [items, set] = useState<WorkItem[] | null>(null);
  const [unavailable, warn] = useState(false);
  useLayoutEffect(() => {
    const load = () => set(read(t));
    load();
    const sync = (e: StorageEvent) => {
      if (e.key === workKey) load();
    };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [theme.lang]);
  function save(next: WorkItem[]) {
    set(next);
    try {
      localStorage.setItem(workKey, JSON.stringify(next));
      warn(false);
    } catch {
      warn(true);
    }
  }
  return { items, save, unavailable };
}
