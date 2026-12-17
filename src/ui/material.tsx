"use client";
import { useMemo, type ReactNode } from "react";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import type {} from "@mui/x-date-pickers/themeAugmentation";
import useMediaQuery from "@mui/material/useMediaQuery";
import KeyboardArrowDownRounded from "@mui/icons-material/KeyboardArrowDownRounded";
import { comboModifiers } from "./overlays/position";
import { useTheme } from "./theme";

import { useDefaults } from "./foundation/defaults";
export function MaterialProvider({ children }: { children: ReactNode }) {
  const { fieldSize, fieldVariant } = useDefaults();
  const { theme, tokens } = useTheme();
  const systemDark = useMediaQuery("(prefers-color-scheme: dark)");
  const dark = theme.mode === "dark" || (theme.mode === "system" && systemDark);
  const mui = useMemo(
    () =>
      createTheme({
        direction: theme.direction,
        shape: { borderRadius: tokens.radius },
        typography: {
          fontFamily: tokens.font,
          fontSize: 14,
          body1: { fontSize: 15, lineHeight: 1.47 },
          body2: { fontSize: 13 },
          button: { fontSize: 15, textTransform: "none", fontWeight: 500 },
        },
        palette: {
          mode: dark ? "dark" : "light",
          primary: { main: theme.color, contrastText: "#fff" },
          secondary: { main: tokens.secondary },
          success: { main: tokens.success },
          error: { main: tokens.danger },
          warning: { main: tokens.warning },
          info: { main: tokens.info },
          background: {
            paper: dark ? "#2b2c40" : "#fff",
            default: dark ? "#232333" : "#f5f5f9",
          },
          text: {
            primary: dark ? "#d4d5e6" : "#384551",
            secondary: dark ? "#a8a9bf" : "#646e78",
          },
          divider: dark ? "#45465a" : "#e4e6e8",
        },
        transitions: {
          duration: {
            shortest: 180,
            shorter: 220,
            short: tokens.groupMs,
            standard: tokens.popupMs,
            complex: 360,
            enteringScreen: 300,
            leavingScreen: 240,
          },
        },
        components: {
          MuiPickersTextField: {
            defaultProps: { size: fieldSize, fullWidth: true },
          },
          MuiTextField: {
            defaultProps: {
              size: fieldSize,
              fullWidth: true,
              variant: fieldVariant,
            },
          },
          MuiInputBase: {
            styleOverrides: { root: { color: "var(--heading)", minWidth: 0 } },
          },
          MuiInputLabel: {
            styleOverrides: {
              root: {
                fontSize: 15,
                transition:
                  "color 220ms ease, transform 250ms cubic-bezier(.2,0,0,1), max-width 250ms ease",
                "&:not(.Mui-focused,.Mui-error,.Mui-disabled)": {
                  color: "var(--text)",
                },
              },
            },
          },
          MuiOutlinedInput: {
            styleOverrides: {
              root: {
                "& .MuiOutlinedInput-notchedOutline": {
                  borderColor: "var(--control-border)",
                  transition: "border-color 220ms ease",
                },
                "&.Mui-disabled": { backgroundColor: "var(--hover)" },
              },
            },
          },
          MuiFormHelperText: {
            styleOverrides: { root: { marginInline: 2, fontSize: 13 } },
          },
          MuiPaper: {
            styleOverrides: {
              root: {
                backgroundImage: "none",
                backgroundColor: "var(--surface)",
              },
            },
          },
          MuiSelect: {
            defaultProps: { IconComponent: KeyboardArrowDownRounded },
          },
          MuiMenu: {
            styleOverrides: {
              paper: { boxShadow: "var(--floating)" },
              list: { padding: 6 },
            },
          },
          MuiMenuItem: {
            styleOverrides: {
              root: { borderRadius: 5, minHeight: 36, fontSize: 15 },
            },
          },
          MuiAutocomplete: {
            defaultProps: {
              size: fieldSize,
              autoHighlight: true,
              openOnFocus: true,
              popupIcon: <KeyboardArrowDownRounded fontSize="small" />,
              slotProps: { popper: { modifiers: comboModifiers } },
            },
            styleOverrides: {
              paper: {
                boxShadow: "var(--floating)",
                border: "1px solid var(--border)",
                marginBlock: 0,
              },
              listbox: {
                padding: 6,
                "& .MuiAutocomplete-option": { borderRadius: 5, minHeight: 36 },
              },
              tag: { height: 24 },
            },
          },
          MuiChip: { styleOverrides: { root: { fontSize: 13 } } },
          MuiLinearProgress: {
            styleOverrides: { root: { borderRadius: 6, height: 6 } },
          },
          MuiTooltip: { styleOverrides: { tooltip: { fontSize: 13 } } },
        },
      }),
    [theme.color, theme.direction, dark, fieldSize, fieldVariant, tokens],
  );
  return <ThemeProvider theme={mui}>{children}</ThemeProvider>;
}
