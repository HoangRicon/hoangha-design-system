"use client";
import type { ReactNode } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import * as Accordion from "@radix-ui/react-accordion";
import { Icon } from "../actions";
export function TabGroup({
  items,
  variant = "solid",
  defaultValue,
  value,
  onValueChange,
  label,
}: {
  items: Record<string, ReactNode>;
  variant?: "solid" | "underline" | "tonal";
  defaultValue?: string;
  value?: string;
  onValueChange?: (value: string) => void;
  label?: string;
}) {
  return (
    <Tabs.Root
      defaultValue={defaultValue ?? Object.keys(items)[0]}
      value={value}
      onValueChange={onValueChange}
    >
      <Tabs.List aria-label={label} data-tabs={variant} className="row wrap">
        {Object.keys(items).map((k) => (
          <Tabs.Trigger className="tab" value={k} key={k}>
            {k}
          </Tabs.Trigger>
        ))}
      </Tabs.List>
      {Object.entries(items).map(([k, v]) => (
        <Tabs.Content className="tab-body" value={k} key={k}>
          {v}
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
export function Accordions({
  items,
  multiple = false,
  initial = Object.keys(items).slice(0, 1),
}: {
  items: Record<string, ReactNode>;
  multiple?: boolean;
  initial?: string[];
}) {
  return (
    <Accordion.Root
      {...(multiple
        ? { type: "multiple" as const, defaultValue: initial }
        : {
            type: "single" as const,
            collapsible: true,
            defaultValue: initial[0],
          })}
    >
      {Object.entries(items).map(([k, v]) => (
        <Accordion.Item key={k} value={k} className="accordion">
          <Accordion.Trigger>
            {k}
            <Icon name="chevron-down" />
          </Accordion.Trigger>
          <Accordion.Content>
            <div>{v}</div>
          </Accordion.Content>
        </Accordion.Item>
      ))}
    </Accordion.Root>
  );
}
