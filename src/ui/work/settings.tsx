"use client";
import { createContext, useContext, type ReactNode } from "react";
import { useStored, useTheme } from "../theme";
import type { Tone } from "../foundation/variants";
import * as model from "./model";
export type Member = { name: string; role?: string; photo?: string };
export type WorkOptions = {
  team?: readonly Member[];
  lanes?: readonly string[];
  laneColors?: readonly string[];
  categories?: readonly string[];
  categoryTones?: readonly Tone[];
  priorities?: readonly string[];
  completedStatus?: number;
  eventCategory?: number;
  colorKey?: string;
  manageColumns?: boolean;
};
export const palette = [
  ["#f15b50", "Coral", "San hô"],
  ["#7946f5", "Violet", "Tím"],
  ["#e6a615", "Amber", "Vàng"],
  ["#2bb978", "Green", "Xanh lá"],
  ["#1675d1", "Blue", "Xanh dương"],
  ["#0c9fa5", "Teal", "Xanh ngọc"],
  ["#dc518d", "Pink", "Hồng"],
  ["#627593", "Slate", "Xám xanh"],
] as const;
export type ColumnPreferences = {
  order?: number[];
  names?: Record<number, string>;
  syncColors?: boolean;
};

function useSettings(config: WorkOptions) {
  const { t } = useTheme();
  const defaults =
    config.lanes && config.lanes.length >= 2 ? config.lanes : model.lanes(t);
  const colorKey = config.colorKey ?? "kanban.colors";
  const [colors, setColors] = useStored<Record<number, string>>(colorKey, {});
  const [stored, saveColumns] = useStored<ColumnPreferences>(
    colorKey + ".columns",
    {},
  );
  const preferences = config.manageColumns ? stored : {};
  const names = preferences.names ?? {};
  const ids = [
    ...new Set([
      ...(preferences.order ?? []),
      ...defaults.map((_, id) => id),
      ...Object.keys(names).map(Number),
    ]),
  ];
  const lanes: Record<number, string> = {};
  const columns = ids.map((id) => {
    const label = names[id] ?? defaults[id];
    const defaultColor =
      config.laneColors?.[id] ?? palette[id % palette.length][0];
    lanes[id] = label;
    return {
      id,
      label,
      color: palette.find(([hex]) => hex === colors?.[id])?.[0] ?? defaultColor,
      defaultColor,
    };
  });
  const statusOptions = columns.map(({ id, label }) => ({
    value: String(id),
    label,
  }));
  const categories = config.categories?.length
    ? [...config.categories]
    : model.categories(t);
  const priorities = config.priorities?.length
    ? [...config.priorities]
    : model.priorities(t);
  const tones = categories.map(
    (_, i) => config.categoryTones?.[i] ?? model.tones[i % model.tones.length],
  );
  const completed =
    config.completedStatus !== undefined &&
    defaults[config.completedStatus] != null
      ? config.completedStatus
      : defaults.length - 1;
  const eventCategory =
    config.eventCategory !== undefined &&
    categories[config.eventCategory] != null
      ? config.eventCategory
      : categories.length - 1;
  return {
    team: config.team ?? [],
    lanes,
    columns,
    statusOptions,
    categories,
    priorities,
    tones,
    completed,
    eventCategory,
    setColumnColor: (id: number, color: string) =>
      setColors({ ...colors, [id]: color }),
    manageColumns: config.manageColumns,
    preferences,
    saveColumns,
    moveTo: (item: model.WorkItem, status: number) =>
      model.moveTo(item, status, completed),
    pct: (item: model.WorkItem) => model.pct(item, completed),
  };
}

const Settings = createContext<ReturnType<typeof useSettings> | null>(null);
export function WorkSettings({
  options,
  children,
}: {
  options: WorkOptions;
  children: ReactNode;
}) {
  const settings = useSettings(options);
  return <Settings.Provider value={settings}>{children}</Settings.Provider>;
}
export function useWorkSettings() {
  return useContext(Settings)!;
}
