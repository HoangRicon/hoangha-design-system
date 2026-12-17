"use client";
import { useDefaults } from "../foundation/defaults";
import type { Tone } from "../foundation/variants";
export function Progress({
  value,
  tone,
  label,
}: {
  value: number;
  tone?: Tone;
  label?: string;
}) {
  const defaults = useDefaults();
  value = Number.isFinite(value) ? Math.max(0, Math.min(value, 100)) : 0;
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
      className="progress"
      data-tone={tone ?? defaults.tone}
    >
      <div style={{ width: value + "%" }} />
    </div>
  );
}
