"use client";
import { useState, useEffect, useRef, type ReactNode } from "react";
import CircularProgress from "@mui/material/CircularProgress";
import Skeleton from "@mui/material/Skeleton";
import { useDefaults } from "./foundation/defaults";
import { useTheme } from "./theme";
export { CircularProgress, Skeleton };
export { PageSkeleton, type LoadingLayout } from "./page-loading";
export { default as LinearProgress } from "@mui/material/LinearProgress";

// Bỏ qua tác vụ ngắn và giữ chỉ báo đủ lâu để tránh nhấp nháy.
export function useDelayedBusy(
  busy: boolean,
  delay?: number,
  minimum?: number,
) {
  const defaults = useDefaults();
  delay ??= defaults.loadingDelay;
  minimum ??= defaults.loadingMinimum;
  const [visible, set] = useState(false),
    since = useRef(0);
  useEffect(() => {
    if (busy === visible) return;
    const id = setTimeout(
      () => {
        if (busy) since.current = Date.now();
        set(busy);
      },
      busy ? delay : Math.max(0, minimum - (Date.now() - since.current)),
    );
    return () => clearTimeout(id);
  }, [busy, delay, minimum, visible]);
  return visible;
}
export function LoadingOverlay({
  busy,
  children,
  label,
}: {
  busy: boolean;
  children: ReactNode;
  label?: string;
}) {
  const show = useDelayedBusy(busy),
    { t } = useTheme();
  return (
    <div className="busy-area" aria-busy={busy || show}>
      <div inert={busy || show}>{children}</div>
      <div className="busy-cover" data-visible={show} aria-hidden={!show}>
        {show && (
          <div role="status" className="row">
            <CircularProgress size={22} />
            {label ?? t("Loading…", "Đang tải…")}
          </div>
        )}
      </div>
    </div>
  );
}
export function SkeletonList({
  rows = 3,
  wave = true,
}: {
  rows?: number;
  wave?: boolean;
}) {
  const animation = wave ? "wave" : "pulse";
  return (
    <div className="stack" role="status" aria-label="Loading">
      {Array.from({ length: rows }, (_, i) => (
        <div className="row" key={i}>
          <Skeleton
            variant="circular"
            width={40}
            height={40}
            animation={animation}
          />
          <div className="grow">
            <Skeleton
              width={i % 2 ? "48%" : "62%"}
              height={22}
              animation={animation}
            />
            <Skeleton width="35%" animation={animation} />
          </div>
          <Skeleton
            variant="rounded"
            width="18%"
            height={24}
            animation={animation}
          />
        </div>
      ))}
    </div>
  );
}
