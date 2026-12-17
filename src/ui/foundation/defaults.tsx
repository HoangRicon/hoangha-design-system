"use client";
import { createContext, useContext, useMemo, type ReactNode } from "react";
import {
  baseDefaults,
  presets,
  type Preset,
  type ComponentDefaults,
} from "./variants";

const Context = createContext<ComponentDefaults>(baseDefaults);
export const useDefaults = () => useContext(Context);
export type DefaultsProps = {
  preset?: Preset;
  overrides?: Partial<ComponentDefaults>;
  children: ReactNode;
};
// Một nhóm trường có thể đổi mặc định cục bộ, kể cả khi menu render qua portal.
export function DesignDefaults({ preset, overrides, children }: DefaultsProps) {
  const parent = useDefaults();
  const value = useMemo(
    () => ({ ...parent, ...(preset ? presets[preset] : {}), ...overrides }),
    [parent, preset, overrides],
  );
  return <Context.Provider value={value}>{children}</Context.Provider>;
}
