export const tones = [
  "primary",
  "secondary",
  "success",
  "danger",
  "warning",
  "info",
] as const;
export type Tone = (typeof tones)[number];

export const buttonVariants = ["solid", "tonal", "outline", "text"] as const;
export const fieldVariants = ["outlined", "filled", "standard"] as const;
export const sizes = ["sm", "md", "lg"] as const;
export const shapes = ["default", "rounded", "pill"] as const;
export const cardVariants = ["default", "outline", "elevated", "flat"] as const;
export const badgeVariants = ["tonal", "solid", "outline", "dot"] as const;
export type ButtonVariant = (typeof buttonVariants)[number];
export type FieldVariant = (typeof fieldVariants)[number];
export type Size = (typeof sizes)[number];
export type Shape = (typeof shapes)[number];
export type CardVariant = (typeof cardVariants)[number];
export type BadgeVariant = (typeof badgeVariants)[number];
export interface ComponentDefaults {
  buttonVariant: ButtonVariant;
  buttonSize: Size;
  shape: Shape;
  tone: Tone;
  badgeVariant: BadgeVariant;
  cardVariant: CardVariant;
  fieldVariant: FieldVariant;
  fieldSize: "small" | "medium";
  gridDensity: "compact" | "standard";
  pageSize: number;
  pageSizes: readonly number[];
  toastDuration: number;
  loadingDelay: number;
  loadingMinimum: number;
}
export const baseDefaults: ComponentDefaults = {
  buttonVariant: "solid",
  buttonSize: "md",
  shape: "default",
  tone: "primary",
  badgeVariant: "tonal",
  cardVariant: "default",
  fieldVariant: "outlined",
  fieldSize: "small",
  gridDensity: "standard",
  pageSize: 10,
  pageSizes: [10, 20, 50],
  toastDuration: 3000,
  loadingDelay: 180,
  loadingMinimum: 320,
};
export const presets = {
  standard: {},
  compact: {
    buttonSize: "sm",
    buttonVariant: "tonal",
    gridDensity: "compact",
    pageSize: 20,
    cardVariant: "outline",
  },
  soft: {
    buttonVariant: "tonal",
    shape: "rounded",
    fieldVariant: "filled",
    fieldSize: "medium",
    cardVariant: "elevated",
  },
  minimal: {
    buttonVariant: "outline",
    badgeVariant: "dot",
    fieldVariant: "standard",
    cardVariant: "flat",
  },
} as const satisfies Record<string, Partial<ComponentDefaults>>;
export type Preset = keyof typeof presets;
