"use client";
import {
  createContext,
  useContext,
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  ReactNode,
} from "react";
import { tokenStyles, defaultTokens } from "./foundation/tokens";
import { useMemo } from "react";
import { flushSync } from "react-dom";
import {
  defaults,
  themeOptions,
  type ThemeOptions,
  type Theme,
} from "./preferences";
export { defaults, type Theme } from "./preferences";
const Context = createContext({
  theme: defaults,
  tokens: defaultTokens,
  namespace: "business",
  change: (_v: Partial<Theme>) => {},
  t: (en: string, _vi: string) => en,
});
export const useTheme = () => useContext(Context);
export function ThemeProvider({
  children,
  ...options
}: ThemeOptions & { children: ReactNode }) {
  const { namespace, key, initial } = themeOptions(options);
  const [theme, set] = useState(initial);
  const tokens = useMemo(
    () => ({ ...defaultTokens, ...options.tokens }),
    [options.tokens],
  );
  useLayoutEffect(() => {
    if (!options.tokens) return;
    const style = document.documentElement.style;
    const entries = Object.entries(tokenStyles(options.tokens));
    for (const [key, value] of entries) style.setProperty(key, value);
    return () => {
      for (const [key] of entries) style.removeProperty(key);
    };
  }, [options.tokens]);
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      document.documentElement.dataset.motion = "ready";
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useLayoutEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(key) || "null");
      set({ ...initial, ...saved });
    } catch {}
  }, [key]);
  useLayoutEffect(() => {
    const root = document.documentElement,
      m = matchMedia("(prefers-color-scheme: dark)");
    function apply() {
      root.dataset.mode =
        theme.mode === "system" ? (m.matches ? "dark" : "light") : theme.mode;
    }
    apply();
    m.addEventListener("change", apply);
    root.dataset.skin = theme.skin;
    root.dataset.layout = theme.layout;
    root.dataset.content = theme.content;
    root.dataset.semi = String(theme.semiDark);
    root.dataset.contrast = String(theme.contrast);
    root.dir = theme.direction;
    root.lang = theme.lang;
    root.style.setProperty("--primary", theme.color);
    return () => m.removeEventListener("change", apply);
  }, [theme]);
  const changing = useRef<ViewTransition | null>(null);
  const change = (v: Partial<Theme>) => {
    const next = { ...theme, ...v };
    const root = document.documentElement;
    const mode =
      next.mode === "system"
        ? matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light"
        : next.mode;
    if (
      v.mode &&
      mode !== root.dataset.mode &&
      document.startViewTransition &&
      !matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      changing.current?.skipTransition();
      root.dataset.themeSwitching = "true";
      const transition = document.startViewTransition(() => {
        flushSync(() => set(next));
      });
      changing.current = transition;
      void transition.ready.catch(() => {});
      const finish = () => {
        if (changing.current === transition) {
          delete root.dataset.themeSwitching;
          changing.current = null;
        }
      };
      void transition.finished.then(finish, finish);
    } else {
      set(next);
    }
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {}
  };
  return (
    <Context.Provider
      value={{
        namespace,
        tokens,
        theme,
        change,
        t: (en, vi) => (theme.lang === "vi" ? vi : en),
      }}
    >
      {children}
    </Context.Provider>
  );
}
export function useStored<T>(key: string, initial: T) {
  const { namespace } = useTheme();
  const storageKey = namespace + "." + key;
  const signal = namespace + "-update-" + key;
  const [data, set] = useState(initial);
  useLayoutEffect(() => {
    const read = () => {
      try {
        const value = localStorage.getItem(storageKey);
        set(value === null ? initial : JSON.parse(value));
      } catch {}
    };
    read();
    const name = signal;
    window.addEventListener(name, read);
    return () => window.removeEventListener(name, read);
  }, [storageKey, signal]);
  function save(next: T) {
    set(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      window.dispatchEvent(new Event(signal));
    } catch {}
  }
  return [data, save] as const;
}
