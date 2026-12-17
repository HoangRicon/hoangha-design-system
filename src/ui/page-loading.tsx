"use client";
import { useTheme } from "./theme";

export const layouts = {
  dashboard: ["Dashboard", "Tổng quan"],
  chart: ["Charts", "Biểu đồ"],
  table: ["Table", "Bảng dữ liệu"],
  kanban: ["Kanban", "Kanban"],
  calendar: ["Calendar", "Lịch"],
  gantt: ["Gantt", "Gantt"],
  page: ["Page", "Trang cơ bản"],
} as const;
export type LoadingLayout = keyof typeof layouts;
const items = (n: number) => Array.from({ length: n }, (_, i) => i);
function Lines() {
  return (
    <>
      <i style={{ width: "68%" }} />
      <i style={{ width: "42%" }} />
    </>
  );
}
function Chart() {
  return (
    <div className="sk-chart">
      {[31, 54, 43, 68, 46, 76, 62, 84, 58, 72, 93, 79].map((height, i) => (
        <i key={i} style={{ height: height + "%" }} />
      ))}
    </div>
  );
}
export type PageSkeletonProps = {
  variant?: LoadingLayout;
  rows?: number;
  columns?: number;
  header?: boolean;
  animated?: boolean;
};
export function PageSkeleton({
  variant = "page",
  rows,
  columns = 3,
  header = true,
  animated = true,
}: PageSkeletonProps) {
  const { t } = useTheme();
  return (
    <div
      className="page-sk"
      data-variant={variant}
      data-static={!animated || undefined}
      role="status"
      aria-label={
        t("Loading", "Đang tải") +
        " · " +
        t(layouts[variant][0], layouts[variant][1])
      }
    >
      {header && (
        <div className="sk-head">
          <i />
          <i />
        </div>
      )}
      {variant === "kanban" ? (
        <div
          className="sk-columns"
          style={{ "--sk-columns": columns } as React.CSSProperties}
        >
          {items(columns).map((col) => (
            <div key={col}>
              <i />
              {items(rows ?? (col % 2 ? 2 : 3)).map((i) => (
                <div key={i} className="card sk-box">
                  <Lines />
                  <i className="sk-pill" />
                  <div className="sk-person">
                    <i />
                    <i />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
      ) : variant === "calendar" ? (
        <div className="card sk-calendar">
          <aside>
            <Lines />
            {items(5).map((i) => (
              <div key={i} className="sk-person">
                <i />
                <i />
              </div>
            ))}
          </aside>
          <div className="sk-month">
            {items(42).map((i) => (
              <div key={i}>
                <i />
                {i > 6 && i % 3 === 1 && <i />}
              </div>
            ))}
          </div>
        </div>
      ) : variant === "table" || variant === "gantt" ? (
        <div className="card sk-table">
          {items(rows ?? 10).map((i) => (
            <div key={i}>
              <div className="sk-person">
                <i />
                <i />
              </div>
              {variant === "table" ? (
                <>
                  <i />
                  <i />
                  <i className="sk-pill" />
                </>
              ) : (
                <div className="sk-track">
                  <i style={{ marginInlineStart: ((i * 13) % 66) + "%" }} />
                </div>
              )}
            </div>
          ))}
        </div>
      ) : (
        <>
          {variant === "dashboard" && (
            <div className="sk-stats">
              {items(4).map((i) => (
                <div className="card sk-box" key={i}>
                  <div className="sk-person">
                    <i />
                    <i />
                  </div>
                  <Lines />
                </div>
              ))}
            </div>
          )}
          <div className="sk-panels">
            {items(variant === "dashboard" ? 2 : 4).map((i) => (
              <div className="card sk-box" key={i}>
                <Lines />
                {variant === "page" ? (
                  <>
                    <i className="sk-field" />
                    <i className="sk-field" />
                    <i className="sk-pill" />
                  </>
                ) : (
                  <Chart />
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
