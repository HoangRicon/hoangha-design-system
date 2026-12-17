"use client";
import { useTheme } from "./theme";
import { useState } from "react";
import useMediaQuery from "@mui/material/useMediaQuery";
import {
  ResponsiveContainer,
  CartesianGrid,
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  ScatterChart,
  Scatter,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PieChart,
  Pie,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";
export type ChartSeries = { name: string; color: string };
export type ChartDatum = Record<string, number | string>;
export type ReportChartProps = {
  kind: "line" | "area" | "bar" | "scatter" | "radar" | "donut";
  data: ChartDatum[];
  series: ChartSeries[];
  height?: number;
  label?: string;
  domain?: [number, number];
};
export function ReportChart({
  kind,
  data,
  series,
  height = 350,
  label,
  domain,
}: ReportChartProps) {
  const { tokens } = useTheme();
  const [hidden, set] = useState<string[]>([]),
    reduced = useMediaQuery("(prefers-reduced-motion: reduce)");
  const common = {
    isAnimationActive: !reduced,
    animationDuration: tokens.chartMs,
    animationBegin: 0,
  };
  const tooltip = (
    <Tooltip
      animationDuration={200}
      isAnimationActive={!reduced}
      contentStyle={{
        background: "var(--surface)",
        border: "none",
        borderRadius: 6,
        boxShadow: "var(--floating)",
        fontSize: 13,
        color: "var(--heading)",
      }}
      itemStyle={{ color: "var(--text)" }}
      cursor={{ stroke: "var(--control-border)", fill: "var(--hover)" }}
    />
  );
  const axis = {
    tick: { fontSize: 13, fill: "var(--muted)" },
    axisLine: { stroke: "var(--border)" },
    tickLine: false,
  };
  const guides = (
    <>
      <CartesianGrid stroke="var(--border)" vertical={kind !== "bar"} />
      <XAxis
        {...axis}
        dataKey="name"
        minTickGap={16}
        type={kind === "scatter" ? "number" : "category"}
      />
      <YAxis
        {...axis}
        width={38}
        domain={domain}
        tickCount={5}
        dataKey={kind === "scatter" ? "value" : undefined}
      />
      {tooltip}
    </>
  );
  const visible = series.filter((s) => !hidden.includes(s.name));
  const legend = (
    <div className="chart-legend row wrap">
      {series.map(({ name, color }) => (
        <button
          type="button"
          key={name}
          aria-pressed={!hidden.includes(name)}
          onClick={() =>
            set((h) =>
              h.includes(name)
                ? h.filter((n) => n !== name)
                : visible.length > 1
                  ? [...h, name]
                  : h,
            )
          }
        >
          <i style={{ background: color }} />
          {name}
        </button>
      ))}
    </div>
  );
  const chart =
    kind === "line" ? (
      <LineChart data={data}>
        {guides}
        {visible.map((s) => (
          <Line
            {...common}
            key={s.name}
            dataKey={s.name}
            stroke={s.color}
            strokeWidth={3}
            type="linear"
            dot={{ fill: "var(--surface)", strokeWidth: 3, r: 5 }}
            activeDot={{ r: 7 }}
          />
        ))}
      </LineChart>
    ) : kind === "area" ? (
      <AreaChart data={data}>
        {guides}
        {visible.map((s) => (
          <Area
            {...common}
            key={s.name}
            dataKey={s.name}
            type="monotone"
            stackId="1"
            fill={s.color}
            fillOpacity={0.9}
            stroke={s.color}
            strokeWidth={2}
          />
        ))}
      </AreaChart>
    ) : kind === "bar" ? (
      <BarChart data={data} barSize={18}>
        {guides}
        {visible.map((s, i) => (
          <Bar
            {...common}
            key={s.name}
            dataKey={s.name}
            stackId="1"
            fill={s.color}
            radius={i === visible.length - 1 ? [5, 5, 0, 0] : 0}
          />
        ))}
      </BarChart>
    ) : kind === "scatter" ? (
      <ScatterChart>
        {guides}
        {visible.map((s) => (
          <Scatter
            {...common}
            key={s.name}
            name={s.name}
            data={data.filter((d) => d.series === s.name)}
            fill={s.color}
          />
        ))}
      </ScatterChart>
    ) : kind === "radar" ? (
      <RadarChart data={data} outerRadius="69%">
        <PolarGrid stroke="var(--control-border)" />
        <PolarAngleAxis dataKey="name" tick={axis.tick} />
        {tooltip}
        {visible.map((s) => (
          <Radar
            {...common}
            key={s.name}
            dataKey={s.name}
            fill={s.color}
            fillOpacity={0.35}
            stroke={s.color}
            strokeWidth={2}
          />
        ))}
      </RadarChart>
    ) : (
      <PieChart>
        {tooltip}
        <Pie
          {...common}
          nameKey="name"
          dataKey="value"
          data={visible.map((s) => ({
            name: s.name,
            value: data.find((d) => d.name === s.name)?.value,
            fill: s.color,
          }))}
          stroke="var(--surface)"
          strokeWidth={3}
          innerRadius="54%"
          outerRadius="86%"
          startAngle={90}
          endAngle={-270}
          labelLine={false}
          label={(p) => Math.round((p.percent ?? 0) * 100) + "%"}
        />
      </PieChart>
    );
  return (
    <div className="report-plot" role="group" aria-label={label}>
      {kind !== "line" && legend}
      <div style={{ height, minWidth: 0 }}>
        <ResponsiveContainer
          width="100%"
          height="100%"
          minWidth={0}
          initialDimension={{ width: 700, height }}
        >
          {chart}
        </ResponsiveContainer>
      </div>
    </div>
  );
}
