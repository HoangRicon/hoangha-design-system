"use client";
import { createContext, useContext } from "react";
import { useTheme } from "../theme";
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
};
export const Settings = createContext<WorkOptions>({});
export function useWorkSettings() {
  const { t } = useTheme(),
    config = useContext(Settings);
  const lanes =
    config.lanes && config.lanes.length >= 2
      ? [...config.lanes]
      : model.lanes(t);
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
    lanes[config.completedStatus] != null
      ? config.completedStatus
      : lanes.length - 1;
  const eventCategory =
    config.eventCategory !== undefined &&
    categories[config.eventCategory] != null
      ? config.eventCategory
      : categories.length - 1;
  return {
    team: config.team ?? [],
    lanes,
    categories,
    priorities,
    tones,
    completed,
    eventCategory,
    laneColors: config.laneColors,
    colorKey: config.colorKey ?? "kanban.colors",
    moveTo: (item: model.WorkItem, status: number) =>
      model.moveTo(item, status, completed),
    pct: (item: model.WorkItem) => model.pct(item, completed),
  };
}
