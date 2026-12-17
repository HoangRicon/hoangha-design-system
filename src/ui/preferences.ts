import { tokenStyles, type DesignTokens } from "./foundation/tokens";
export { defaultTokens, type DesignTokens } from "./foundation/tokens";
export const defaultColors = [
  "#696cff",
  "#0d9394",
  "#ffab00",
  "#ff4c51",
  "#16b1ff",
];
export interface Theme {
  mode: "light" | "dark" | "system";
  skin: "default" | "bordered";
  layout: "vertical" | "collapsed" | "horizontal";
  content: "compact" | "wide";
  direction: "ltr" | "rtl";
  semiDark: boolean;
  contrast: boolean;
  color: string;
  lang: "en" | "vi";
}
export const defaults: Theme = {
  mode: "light",
  skin: "default",
  layout: "vertical",
  content: "compact",
  direction: "ltr",
  semiDark: false,
  contrast: false,
  color: defaultColors[0],
  lang: "en",
};
export type ThemeOptions = {
  namespace?: string;
  initialTheme?: Partial<Theme>;
  tokens?: Partial<DesignTokens>;
};
export function themeOptions({
  namespace = "business",
  initialTheme,
}: ThemeOptions = {}) {
  return {
    namespace,
    key: namespace + ".theme.v1",
    initial: { ...defaults, ...initialTheme },
  };
}
// Chạy trước khi trình duyệt vẽ khung đầu tiên, kể cả khi JS của React chưa tải.
export function createThemeScript(options: ThemeOptions = {}) {
  const { initial, key } = themeOptions(options);
  return `(() => {
  const root = document.documentElement;
  let theme = ${JSON.stringify(initial).replaceAll("<", "\\u003c")};
  try {
    Object.assign(theme, JSON.parse(localStorage.getItem(${JSON.stringify(key).replaceAll("<", "\\u003c")}) || "{}"));
  } catch {}
  root.dataset.mode = theme.mode === "system"
    ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    : theme.mode;
  root.dataset.semi = theme.semiDark;
  for (const k of ["skin", "layout", "content", "contrast"]) root.dataset[k] = theme[k];
  root.dir = theme.direction;
  root.lang = theme.lang;
  root.style.setProperty("--primary",theme.color);
  for (const [name,value] of Object.entries(${JSON.stringify(options.tokens ? tokenStyles(options.tokens) : {}).replaceAll("<", "\\u003c")})) root.style.setProperty(name,value);
})();`;
}
export const themeInit = createThemeScript();
