"use client";
import { ThemeProvider } from "./theme";
import { MaterialProvider } from "./material";
import { ToastProvider } from "./feedback/toast";
import { DesignDefaults, type DefaultsProps } from "./foundation/defaults";
import type { ThemeOptions } from "./preferences";
export type DesignSystemProps = DefaultsProps & ThemeOptions;
export function DesignSystemProvider({
  children,
  overrides,
  preset,
  ...theme
}: DesignSystemProps) {
  return (
    <ThemeProvider {...theme}>
      <DesignDefaults preset={preset} overrides={overrides}>
        <MaterialProvider>
          <ToastProvider>{children}</ToastProvider>
        </MaterialProvider>
      </DesignDefaults>
    </ThemeProvider>
  );
}
export { useTheme } from "./theme";
export type { Theme, ThemeOptions } from "./preferences";
