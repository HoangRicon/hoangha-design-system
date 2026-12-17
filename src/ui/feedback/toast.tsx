"use client";
import {
  useState,
  useContext,
  createContext,
  useRef,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import { Icon, IconButton } from "../actions";
import type { Tone } from "../foundation/variants";
import { useDefaults } from "../foundation/defaults";
export type ToastOptions = {
  tone?: Tone;
  duration?: number;
  position?: "top" | "bottom" | "top-right" | "bottom-right";
  effect?: "fade" | "flip";
  busy?: boolean;
};
type ToastHandler = (text: string, options?: ToastOptions) => void;
const ToastContext = createContext<ToastHandler>(() => {});
export const useToast = () => useContext(ToastContext);
export function ToastProvider({ children }: { children: ReactNode }) {
  const { toastDuration } = useDefaults();
  const [notice, set] = useState<(ToastOptions & { text: string }) | null>(
    null,
  );
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const show = useCallback<ToastHandler>(
    (text, options = {}) => {
      clearTimeout(timer.current);
      set(text ? { text, ...options } : null);
      const duration = options.duration ?? toastDuration;
      if (text && duration > 0)
        timer.current = setTimeout(() => set(null), duration);
    },
    [toastDuration],
  );
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <ToastContext.Provider value={show}>
      {children}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="toast"
          data-position={notice.position}
          data-tone={notice.tone}
          data-effect={notice.effect}
        >
          {notice.busy ? (
            <span className="spinner" />
          ) : (
            notice.tone && (
              <Icon
                name={
                  notice.tone === "danger"
                    ? "error-circle"
                    : notice.tone === "success"
                      ? "check-circle"
                      : "info-circle"
                }
              />
            )
          )}
          <span>{notice.text}</span>
          <IconButton label="Close" name="x" onClick={() => show("")} />
        </div>
      )}
    </ToastContext.Provider>
  );
}
