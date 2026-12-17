"use client";
import type { ReactNode, ComponentProps } from "react";
import { Icon } from "../actions";
import { useDefaults } from "../foundation/defaults";
import type {
  Tone,
  BadgeVariant,
  CardVariant,
  Shape,
  Size,
} from "../foundation/variants";
export type BadgeProps = ComponentProps<"span"> & {
  tone?: Tone;
  variant?: BadgeVariant;
  shape?: Shape;
  size?: Size;
};
export function Badge({
  tone,
  variant,
  shape,
  size = "md",
  className = "",
  ...props
}: BadgeProps) {
  const defaults = useDefaults();
  return (
    <span
      className={"badge " + className}
      data-tone={tone ?? defaults.tone}
      data-variant={variant ?? defaults.badgeVariant}
      data-size={size}
      data-shape={shape ?? defaults.shape}
      {...props}
    />
  );
}
export function Avatar({
  src,
  alt = "",
  shape = "circle",
  size = 38,
}: {
  src: string;
  shape?: "circle" | "rounded" | "square";
  alt?: string;
  size?: number;
}) {
  return (
    <img
      className="avatar"
      data-shape={shape}
      src={src}
      alt={alt}
      width={size}
      height={size}
    />
  );
}
export function Tile({
  tone = "primary",
  icon,
  size = 40,
}: {
  tone?: Tone;
  icon: string;
  size?: number;
}) {
  return (
    <span
      className="tile"
      data-tone={tone}
      style={{ width: size, height: size }}
    >
      <Icon name={icon} size={size * 0.6} />
    </span>
  );
}
export type CardProps = ComponentProps<"section"> & {
  variant?: CardVariant;
  padding?: "none" | "sm" | "md" | "lg";
};
export function Card({
  variant,
  padding,
  className = "",
  ...props
}: CardProps) {
  const defaults = useDefaults();
  return (
    <section
      className={"card " + className}
      data-variant={variant ?? defaults.cardVariant}
      data-padding={padding}
      {...props}
    />
  );
}
export function CardHeader({
  title,
  subtitle,
  action,
}: {
  title: ReactNode;
  subtitle?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <header className="card-head">
      <div className="grow truncate">
        <h2 className="truncate">{title}</h2>
        {subtitle && <div className="muted truncate">{subtitle}</div>}
      </div>
      {action}
    </header>
  );
}
