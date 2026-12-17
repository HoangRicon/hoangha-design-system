"use client";
import { Card, CardHeader } from "@/ui";
import { ReportChart, type ReportChartProps } from "@/ui/report-chart";
import { useTheme } from "@/ui/theme";
const points = [
  280, 200, 220, 180, 270, 250, 70, 90, 200, 150, 160, 100, 150, 100, 50,
];
const table = points.map((v, i) => ({
  name: i + 7 + "/12",
  Balance: v,
  Click: Math.round(v * 0.6),
  Sales: 40 + ((i * 67) % 83),
  Visits: 25 + ((i * 27) % 62),
  Apple: v,
  Samsung: 90 + ((i * 41) % 73),
  OnePlus: 30 + ((i * 23) % 61),
  Motorola: 40 + ((i * 37) % 81),
}));
const devices = [
  "Battery",
  "Camera",
  "Memory",
  "Storage",
  "Display",
  "CPU",
].map((name, i) => ({
  name,
  OnePlus: [82, 68, 85, 50, 77, 63][i],
  Samsung: [50, 83, 60, 89, 48, 81][i],
}));
const framework = ["React", "Vue", "Angular"].flatMap((series, j) =>
  Array.from({ length: 34 }, (_, i) => ({
    name: 20 + j * 32 + ((i * 43) % 69),
    value: 18 + 20 * j + ((i * 31) % 53),
    series,
  })),
);
const costs = ["Travel", "Food", "Bills", "Other"].map((name, i) => ({
  name,
  value: [25, 42, 8, 25][i],
}));
const series = (names: string[], colors: string[]) =>
  names.map((name, i) => ({ name, color: colors[i] }));
export default function RechartsGallery() {
  const { theme, t } = useTheme(),
    primary = theme.color;
  const colors = [primary, "#03c3ec", "#ffab00", "#71dd37"];
  const charts: (ReportChartProps & { title: string; subtitle?: string })[] = [
    {
      title: t("Balance", "Số dư"),
      subtitle: t(
        "Commercial networks & enterprises",
        "Mạng lưới thương mại và doanh nghiệp",
      ),
      kind: "line",
      data: table,
      series: series(["Balance"], ["#ff9f43"]),
      domain: [0, 280],
    },
    {
      title: t("Website Data", "Dữ liệu website"),
      kind: "area",
      data: table,
      series: series(
        ["Click", "Sales", "Visits"],
        [primary, primary + "99", primary + "45"],
      ),
      domain: [0, 380],
    },
    {
      title: t("Framework Usage", "Mức sử dụng framework"),
      kind: "scatter",
      data: framework,
      series: series(
        ["React", "Vue", "Angular"],
        [primary, "#71dd37", "#ff3e1d"],
      ),
    },
    {
      title: t("Brand Turnover", "Doanh thu theo thương hiệu"),
      kind: "bar",
      data: table,
      series: series(["Apple", "Samsung", "OnePlus", "Motorola"], colors),
    },
    {
      title: t("Mobile Comparison", "So sánh điện thoại"),
      kind: "radar",
      data: devices,
      series: series(["OnePlus", "Samsung"], colors),
    },
    {
      title: t("Expense Ratio", "Tỷ lệ chi phí"),
      kind: "donut",
      data: costs,
      series: series(
        costs.map((c) => c.name),
        colors,
      ),
    },
  ];
  return (
    <div className="examples">
      <div className="wide chart-caption">
        {t(
          "Select a series in the legend to toggle it.",
          "Bấm tên chuỗi dữ liệu để ẩn hoặc hiện.",
        )}
      </div>
      {charts.map(({ title, subtitle, ...props }, i) => (
        <Card className={i < 4 ? "wide" : ""} key={props.kind}>
          <CardHeader title={title} subtitle={subtitle} />
          <ReportChart {...props} label={title} />
        </Card>
      ))}
    </div>
  );
}
