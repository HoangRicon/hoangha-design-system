"use client";
import { useId, useState } from "react";
import { useTheme } from "./theme";
import { Icon } from "./actions";
export function useMonths() {
  const { theme } = useTheme();
  return theme.lang === "en"
    ? ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"]
    : Array.from({ length: 8 }, (_, i) => "T" + (i + 1));
}
export function RatingChart({
  values = [14, 32, 21, 59, 37, 42, 26, 64],
  previous = [14, 48, 16, 34, 14, 19, 10, 16],
}: {
  values?: number[];
  previous?: number[];
}) {
  const months = useMonths().slice(0, 7),
    [active, set] = useState(-1);
  function path(data: number[]) {
    return data
      .map((v, i) => {
        const x = 3 + i * 46,
          y = 200 - v * 2.86;
        return i === 0
          ? "M3 " + y
          : "C" +
              (x - 29) +
              " " +
              (200 - data[i - 1] * 2.86) +
              " " +
              (x - 17) +
              " " +
              y +
              " " +
              x +
              " " +
              y;
      })
      .join(" ");
  }
  return (
    <div className="rating-chart" onMouseLeave={() => set(-1)}>
      <svg
        viewBox="0 0 359 190"
        preserveAspectRatio="none"
        aria-label="Customer ratings"
        role="img"
      >
        <path
          d={path(previous)}
          stroke="var(--border)"
          strokeWidth="3"
          strokeDasharray="8 8"
        />
        <path
          d={path(values)}
          stroke="var(--primary)"
          strokeWidth="5"
          style={{ filter: "drop-shadow(0 10px 5px rgb(34 48 62 / .14))" }}
        />
        {[3, 7, active + 1].map(
          (i, j) =>
            i > 0 && (
              <circle
                key={j}
                cx={3 + i * 46}
                cy={200 - values[i] * 2.86}
                r="6"
                fill="var(--surface)"
                stroke={j === 0 ? "currentColor" : "var(--primary)"}
                strokeWidth="5"
              />
            ),
        )}
      </svg>
      <div className="axis">
        {months.map((v, i) => (
          <span
            key={v}
            onMouseEnter={() => set(i)}
            onFocus={() => set(i)}
            onBlur={() => set(-1)}
            tabIndex={0}
          >
            {active === i && (
              <em>
                {v} · {values[i + 1]}
              </em>
            )}
            {v}
          </span>
        ))}
      </div>
    </div>
  );
}
export function SalesColumns({
  sales = [176, 112, 134, 152, 108, 193, 146],
  income = [42, 49, 58, 58, 65, 37, 53],
}: {
  sales?: number[];
  income?: number[];
}) {
  const months = useMonths(),
    { t } = useTheme();
  return (
    <div className="sales-columns">
      {sales.map((v, i) => (
        <div key={i} tabIndex={0} className="column">
          <div className="bar-stack">
            <div className="bar" style={{ height: income[i] }} />
            <div className="bar" style={{ height: v }} />
          </div>
          <span>{months[i]}</span>
          <em>
            {months[i]}
            <br />
            {t("Sales", "Doanh số")} {v}
            <br />
            {t("Income", "Thu nhập")} {income[i]}
          </em>
        </div>
      ))}
    </div>
  );
}
export function SessionsChart() {
  const id = useId();
  return (
    <svg
      className="sessions-line"
      viewBox="0 0 166 80"
      preserveAspectRatio="none"
      role="img"
      aria-label="Sessions 2845"
    >
      <defs>
        <linearGradient id={id} x1="0" x2="0" y1="0" y2="1">
          <stop stopColor="var(--warning)" stopOpacity=".42" />
          <stop offset="1" stopColor="var(--warning)" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M0 32H19L38 48H57L76 63H95L113 32H132L147 5V78H0Z"
        fill={"url(#" + id + ")"}
      />
      <path
        d="M0 32H19L38 48H57L76 63H95L113 32H132L147 5"
        stroke="var(--warning)"
        strokeWidth="1.7"
        fill="none"
      />
      <circle
        cx="147"
        cy="5"
        r="6"
        stroke="var(--warning)"
        strokeWidth="4"
        fill="var(--surface)"
      />
    </svg>
  );
}
export function Ring({
  value,
  large = false,
}: {
  value: number;
  large?: boolean;
}) {
  const { t } = useTheme();
  return (
    <div
      className={"ring " + (large ? "large" : "")}
      style={
        large
          ? {}
          : {
              background:
                "conic-gradient(#66c630 0 " +
                (value - 2) +
                "%, #e2f8d6 0 50%, #a9eb86 0 72%, #8de45d 0)",
            }
      }
    >
      {large && (
        <svg viewBox="0 0 264 264">
          <circle
            cx="132"
            cy="132"
            r="123"
            stroke="var(--hover)"
            strokeWidth="6"
            fill="none"
          />
          <circle
            cx="132"
            cy="132"
            r="123"
            stroke="var(--success)"
            strokeWidth="15.5"
            fill="none"
            pathLength="100"
            strokeDasharray={value + " 100"}
            strokeLinecap="round"
            transform="rotate(-90 132 132)"
          />
        </svg>
      )}
      <div>
        {large && <Icon name="trending-up" size={36} />}
        <strong>{value}%</strong>
        {large ? t("Sales", "Doanh số") : t("Average", "Trung bình")}
      </div>
    </div>
  );
}
export function WeekBars({
  values = [33, 100, 62, 42, 81, 48, 72],
}: {
  values?: number[];
}) {
  const { theme } = useTheme();
  return (
    <div className="week">
      {values.map((v, i) => (
        <div key={i} tabIndex={0}>
          <div style={{ height: v + "%" }} />
          <small>
            {theme.lang === "en"
              ? ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"][i]
              : ["T2", "T3", "T4", "T5", "T6", "T7", "CN"][i]}
          </small>
          <em>{v}k</em>
        </div>
      ))}
    </div>
  );
}
export function HeatMap({ year = 2022 }: { year?: number }) {
  const months = useMonths();
  return (
    <div className="heatmap">
      {Array.from({ length: 8 }, (_, i) => (
        <div className="heat-row" key={i}>
          <span>{8 - i}k</span>
          {months.map((month, j) => {
            const strength =
              year === 2022
                ? [
                    "00000000",
                    "01111130",
                    "01222310",
                    "01233210",
                    "01233210",
                    "01322210",
                    "03111110",
                    "00000000",
                  ][i][j]
                : Math.abs(Math.round(Math.sin((i + year) * (j + 1)) * 3));
            return (
              <div
                key={j}
                tabIndex={0}
                style={{
                  background:
                    "color-mix(in srgb, var(--primary) " +
                    [20, 40, 60, 100][+strength] +
                    "%, transparent)",
                }}
              >
                <em>
                  {month} · {8 - i}k · {+strength * 25 + 10}%
                </em>
              </div>
            );
          })}
        </div>
      ))}
      <div className="heat-row">
        <span />
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>
    </div>
  );
}
