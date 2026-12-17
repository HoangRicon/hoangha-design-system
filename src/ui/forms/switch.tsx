"use client";
import type { ComponentProps } from "react";
import * as Toggle from "@radix-ui/react-switch";
export function Switch({
  label,
  ...props
}: ComponentProps<typeof Toggle.Root> & { label: string }) {
  return (
    <Toggle.Root className="switch" aria-label={label} {...props}>
      <Toggle.Thumb />
    </Toggle.Root>
  );
}
