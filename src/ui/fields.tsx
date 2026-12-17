"use client";
import { useState, type ReactNode } from "react";
import Autocomplete, {
  type AutocompleteProps,
} from "@mui/material/Autocomplete";
import TextField, { type TextFieldProps } from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import InputAdornment from "@mui/material/InputAdornment";
import CircularProgress from "@mui/material/CircularProgress";
import { useTheme } from "./theme";

import { useAnchoredMenu } from "./overlays/position";
import { useInteractive } from "./use-interactive";

import type { FieldVariant as Variant } from "./foundation/variants";
import { useDefaults } from "./foundation/defaults";
type NativeLimits = Pick<
  React.InputHTMLAttributes<HTMLInputElement>,
  | "min"
  | "max"
  | "minLength"
  | "maxLength"
  | "pattern"
  | "step"
  | "inputMode"
  | "accept"
>;
export type FieldProps = Omit<
  TextFieldProps,
  "error" | "variant" | "slotProps"
> &
  NativeLimits & {
    label: string;
    error?: string | boolean;
    variant?: Variant;
    readOnly?: boolean;
    start?: ReactNode;
    end?: ReactNode;
  };
export function Field({
  label,
  helperText,
  error,
  variant,
  size,
  min,
  max,
  step,
  minLength,
  maxLength,
  pattern,
  inputMode,
  accept,
  readOnly,
  start,
  end,
  ...props
}: FieldProps) {
  const defaults = useDefaults();
  variant ??= defaults.fieldVariant;
  size ??= defaults.fieldSize;
  const interactive = useInteractive();
  // MUI mặc định nâng nhãn khi có startAdornment, kể cả ô tìm kiếm trống.
  const searchIcon = props.type === "search" && start != null;
  const [focused, setFocused] = useState(false);
  const [filled, setFilled] = useState(() => Boolean(props.defaultValue));
  const hasText = props.value === undefined ? filled : Boolean(props.value);
  const nativeLabel = [
    "date",
    "datetime-local",
    "week",
    "month",
    "time",
    "file",
    "color",
  ].includes(props.type ?? "");
  return (
    <TextField
      fullWidth
      {...props}
      {...(searchIcon && {
        onFocus: (
          event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
        ) => {
          setFocused(true);
          props.onFocus?.(event);
        },
        onBlur: (
          event: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
        ) => {
          setFocused(false);
          setFilled(Boolean(event.target.value));
          props.onBlur?.(event);
        },
      })}
      variant={variant}
      size={size}
      label={label}
      error={!!error}
      helperText={typeof error === "string" ? error : helperText}
      slotProps={{
        htmlInput: {
          min,
          max,
          step,
          minLength,
          maxLength,
          pattern,
          inputMode,
          accept,
        },
        inputLabel: searchIcon
          ? { shrink: focused || hasText, className: "search-floating-label" }
          : nativeLabel
            ? { shrink: true }
            : undefined,
        input: {
          readOnly: readOnly || (!interactive && props.value !== undefined),
          startAdornment:
            start != null ? (
              <InputAdornment
                position="start"
                className={searchIcon ? "search-icon" : undefined}
              >
                {start}
              </InputAdornment>
            ) : undefined,
          endAdornment:
            end != null ? (
              <InputAdornment position="end">{end}</InputAdornment>
            ) : undefined,
        },
      }}
    />
  );
}
export function PasswordField(props: Omit<FieldProps, "end" | "type">) {
  const [show, set] = useState(false);
  const { t } = useTheme();
  return (
    <Field
      autoComplete="current-password"
      {...props}
      type={show ? "text" : "password"}
      end={
        <button
          type="button"
          className="field-eye"
          aria-label={
            show
              ? t("Hide password", "Ẩn mật khẩu")
              : t("Show password", "Hiện mật khẩu")
          }
          aria-pressed={show}
          disabled={props.disabled}
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => set((v) => !v)}
        >
          <i aria-hidden className={"bx bx-" + (show ? "hide" : "show")} />
        </button>
      }
    />
  );
}

type Option = string | { value: string; label: string; disabled?: boolean };
export type SelectFieldProps = Omit<
  TextFieldProps,
  "variant" | "error" | "slotProps" | "select"
> & {
  label: string;
  options?: readonly Option[];
  error?: string | boolean;
  variant?: Variant;
  multiple?: boolean;
  native?: boolean;
  readOnly?: boolean;
  renderValue?: (value: unknown) => ReactNode;
};
export function SelectField({
  label,
  error,
  helperText,
  variant,
  size,
  native,
  multiple,
  options,
  readOnly,
  renderValue,
  children,
  value,
  defaultValue,
  ...props
}: SelectFieldProps) {
  const defaults = useDefaults();
  variant ??= defaults.fieldVariant;
  size ??= defaults.fieldSize;
  const interactive = useInteractive();
  const { field, menu } = useAnchoredMenu();
  const fallback = multiple ? [] : "";
  return (
    <TextField
      {...props}
      ref={field}
      select
      fullWidth
      label={label}
      size={size}
      variant={variant}
      error={!!error}
      helperText={typeof error === "string" ? error : helperText}
      value={value}
      defaultValue={
        value === undefined ? (defaultValue ?? fallback) : undefined
      }
      slotProps={{
        select: {
          multiple,
          native,
          readOnly,
          renderValue,
          SelectDisplayProps:
            !native && !interactive ? { "aria-disabled": true } : undefined,
          MenuProps: native ? undefined : menu,
        },
      }}
    >
      {native && <option aria-label="None" value="" />}
      {children ??
        options?.map((item) => {
          const o =
            typeof item === "string" ? { value: item, label: item } : item;
          return native ? (
            <option key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          ) : (
            <MenuItem key={o.value} value={o.value} disabled={o.disabled}>
              {o.label}
            </MenuItem>
          );
        })}
    </TextField>
  );
}
export const foldText = (s: string) =>
  s
    .toLocaleLowerCase("vi")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replaceAll("đ", "d")
    .trim();
export type ComboBoxProps<
  T = string,
  M extends boolean = false,
  F extends boolean = false,
  D extends boolean = false,
> = Omit<AutocompleteProps<T, M, D, F>, "renderInput"> & {
  label: string;
  name?: string;
  variant?: Variant;
  helperText?: ReactNode;
  error?: string | boolean;
  required?: boolean;
  placeholder?: string;
};
export function ComboBox<
  T = string,
  M extends boolean = false,
  F extends boolean = false,
  D extends boolean = false,
>({
  label,
  name,
  required,
  placeholder,
  helperText,
  error,
  variant,
  size,
  ...props
}: ComboBoxProps<T, M, F, D>) {
  const { t } = useTheme();
  const defaults = useDefaults();
  variant ??= defaults.fieldVariant;
  size ??= defaults.fieldSize;
  const interactive = useInteractive();
  return (
    <Autocomplete<T, M, D, F>
      fullWidth
      size={size}
      clearText={t("Clear", "Xóa")}
      closeText={t("Close", "Đóng")}
      openText={t("Open", "Mở")}
      loadingText={t("Loading…", "Đang tải…")}
      noOptionsText={t("No matches", "Không có kết quả")}
      filterOptions={(options, { inputValue, getOptionLabel }) => {
        const term = foldText(inputValue);
        return options.filter((item) =>
          foldText(getOptionLabel(item)).includes(term),
        );
      }}
      {...props}
      renderInput={({ slotProps, ...rest }) => (
        <TextField
          {...rest}
          name={name}
          size={size}
          label={label}
          variant={variant}
          required={required}
          placeholder={placeholder}
          helperText={typeof error === "string" ? error : helperText}
          error={!!error}
          slotProps={{
            ...slotProps,
            htmlInput: {
              ...slotProps.htmlInput,
              readOnly: !interactive || !!props.readOnly,
              "aria-busy": !interactive || props.loading || undefined,
            },
            input: {
              ...slotProps.input,
              endAdornment: (
                <>
                  {props.loading && (
                    <CircularProgress size={17} color="inherit" />
                  )}
                  {slotProps.input.endAdornment}
                </>
              ),
            },
          }}
        />
      )}
    />
  );
}
