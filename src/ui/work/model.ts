import { addDays, format, parseISO, differenceInCalendarDays } from "date-fns";
import type { Tone } from "../foundation/variants";
export type Translate = (en: string, vi: string) => string;
export const dayKey = (date: Date) => format(date, "yyyy-MM-dd");
export const offsetDate = (day: string, days: number) =>
  dayKey(addDays(parseISO(day), days));
export const duration = (item: WorkItem) =>
  differenceInCalendarDays(parseISO(item.end), parseISO(item.start)) + 1;
export const lanes = (t: Translate) => [
  t("To do", "Cần làm"),
  t("In progress", "Đang làm"),
  t("In review", "Chờ duyệt"),
  t("Done", "Hoàn thành"),
];
export const categories = (t: Translate) => [
  t("Design", "Thiết kế"),
  t("Development", "Lập trình"),
  t("Marketing", "Tiếp thị"),
  t("Operations", "Vận hành"),
  t("Meetings", "Họp nhóm"),
];
export const tones: Tone[] = [
  "primary",
  "info",
  "warning",
  "success",
  "danger",
];
export const priorities = (t: Translate) => [
  t("Low", "Thấp"),
  t("Medium", "Vừa"),
  t("High", "Cao"),
];
export type WorkItem = {
  id: string;
  title: string;
  description: string;
  type: "task" | "event";
  status: number;
  category: number;
  priority: number;
  assignees: number[];
  start: string;
  end: string;
  time: string;
  until: string;
  hours: number;
  progress: number;
  checklist: { label: string; done: boolean }[];
  comments: string[];
  cover?: string;
};
export const blank = (start: string, status = 0, completed = 3): WorkItem => ({
  id: "",
  title: "",
  description: "",
  type: "task",
  status,
  category: 0,
  priority: 1,
  assignees: [0],
  start,
  end: start,
  time: "",
  until: "",
  hours: 4,
  progress: status === completed ? 100 : 0,
  checklist: [],
  comments: [],
});
export function moveTo(
  task: WorkItem,
  status: number,
  completed = 3,
): WorkItem {
  return {
    ...task,
    status,
    progress:
      status === completed
        ? 100
        : task.status === completed
          ? 0
          : task.progress,
  };
}
export const pct = (task: WorkItem, completed = 3) =>
  task.status === completed ? 100 : task.progress;
export const choices = (options: string[]) =>
  options.map((label, i) => ({ value: String(i), label }));
export const views = [
  ["tasks", "Task list", "Danh sách việc", "list-ul"],
  ["kanban", "Kanban", "Kanban", "grid-alt"],
  ["calendar", "Calendar", "Lịch", "calendar"],
  ["gantt", "Gantt", "Gantt", "bar-chart-alt-2"],
  ["workload", "Workload", "Phân bổ", "group"],
] as const;
export type View = (typeof views)[number][0];
export type WorkActions = {
  items: WorkItem[];
  edit: (item: WorkItem) => void;
  create: (
    date?: string,
    status?: number,
    schedule?: Pick<WorkItem, "end" | "time" | "until">,
  ) => void;
  update: (item: WorkItem) => void;
  remove: (ids: string[]) => void;
  save: (items: WorkItem[]) => void;
};
