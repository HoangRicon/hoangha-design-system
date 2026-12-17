export const defaultTokens = {
  radius: 6,
  unit: 4,
  font: '"Public Sans", Arial, sans-serif',
  secondary: "#8592a3",
  success: "#71dd37",
  danger: "#ff3e1d",
  warning: "#ffab00",
  info: "#03c3ec",
  hoverMs: 160,
  groupMs: 250,
  popupMs: 300,
  drawerMs: 500,
  routeMs: 320,
  chartMs: 750,
};
export type DesignTokens = typeof defaultTokens;
export function tokenStyles(input: Partial<DesignTokens> = {}) {
  const t = { ...defaultTokens, ...input };
  return {
    "--r": t.radius + "px",
    "--unit": t.unit + "px",
    "--font": t.font,
    "--slate": t.secondary,
    "--green": t.success,
    "--coral": t.danger,
    "--orange": t.warning,
    "--cyan": t.info,
    "--motion-hover": t.hoverMs + "ms",
    "--motion-group": t.groupMs + "ms",
    "--motion-popup": t.popupMs + "ms",
    "--motion-drawer": t.drawerMs + "ms",
    "--motion-route": t.routeMs + "ms",
    "--motion-chart": t.chartMs + "ms",
  };
}
