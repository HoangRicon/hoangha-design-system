"use client";
import type { ComponentProps } from "react";
import { useDefaults } from "../foundation/defaults";
import type { Tone, ButtonVariant, Size, Shape } from "../foundation/variants";
export function Icon({ name, size = 22 }: { name: string; size?: number }) {
  return (
    <i
      aria-hidden
      className={
        "bx " +
        (name.startsWith("bxs-") || name.startsWith("bxl-")
          ? name
          : "bx-" + name)
      }
      style={{ fontSize: size }}
    />
  );
}
export function IconButton({
  label,
  name,
  size,
  className = "",
  ...props
}: ComponentProps<"button"> & { label: string; name: string; size?: number }) {
  return (
    <button
      type="button"
      className={"icon-btn " + className}
      aria-label={label}
      title={label}
      {...props}
    >
      <Icon name={name} size={size} />
    </button>
  );
}
export type ButtonProps = ComponentProps<"button"> & {
  loading?: boolean;
  tone?: Tone;
  variant?: ButtonVariant;
  size?: Size;
  shape?: Shape;
  fullWidth?: boolean;
};
export function Button({
  loading = false,
  children,
  disabled,
  tone,
  variant,
  size,
  shape,
  fullWidth,
  className = "",
  ...props
}: ButtonProps) {
  const defaults = useDefaults();
  return (
    <button
      type="button"
      data-tone={tone ?? defaults.tone}
      data-size={size ?? defaults.buttonSize}
      data-shape={shape ?? defaults.shape}
      data-block={fullWidth || undefined}
      className={"btn " + (variant ?? defaults.buttonVariant) + " " + className}
      {...props}
      disabled={loading || disabled}
      aria-busy={loading || undefined}
    >
      {children}
      {loading && (
        <span aria-hidden className="button-indicator">
          <span className="spinner" />
        </span>
      )}
    </button>
  );
}
