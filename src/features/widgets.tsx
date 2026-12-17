"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Collapse } from "@mui/material";
import {
  Button,
  Card,
  CardHeader,
  Avatar,
  IconButton,
  Tile,
  Progress,
  tones,
  Badge,
} from "@/ui";
import { LoadingOverlay } from "@/ui/loading";
import { ReportChart } from "@/ui/report-chart";
import { useTheme } from "@/ui/theme";
import {
  Ratings,
  Overview,
  Earnings,
  Stats,
  Metrics,
  SalesAnalytics,
} from "./dashboard";
import { members, avatar, invoices } from "./data";
function ActionCard({ i }: { i: number }) {
  const [open, toggle] = useState(true),
    [hidden, hide] = useState(false),
    [busy, wait] = useState(false),
    [version, refresh] = useState(0),
    { t } = useTheme();
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => {
      refresh((n) => n + 1);
      wait(false);
    }, 1200);
    return () => clearTimeout(id);
  }, [busy]);
  const title = [
    "Collapsible",
    "Refresh content",
    "Remove card",
    "All actions",
  ][i];
  if (hidden)
    return (
      <Card className="pad row between wrap">
        <span>{title}</span>
        <Button variant="tonal" onClick={() => hide(false)}>
          {t("Restore", "Khôi phục")}
        </Button>
      </Card>
    );
  return (
    <Card>
      <CardHeader
        title={title}
        action={
          <div className="row">
            {(i === 0 || i === 3) && (
              <IconButton
                aria-expanded={open}
                name={open ? "chevron-up" : "chevron-down"}
                label="Collapse"
                onClick={() => toggle(!open)}
              />
            )}
            {(i === 1 || i === 3) && (
              <IconButton
                label="Refresh"
                disabled={busy}
                name="refresh"
                onClick={() => {
                  toggle(true);
                  wait(true);
                }}
              />
            )}
            {i >= 2 && (
              <IconButton label="Remove" name="x" onClick={() => hide(true)} />
            )}
          </div>
        }
      />
      <Collapse in={open}>
        <LoadingOverlay busy={busy}>
          <div className="example stack">
            {members.slice(0, 3).map(([name, job], j) => (
              <div className="row" key={name}>
                <Avatar src={avatar(j)} />
                <div className="grow">
                  <h3>{name}</h3>
                  <small className="muted">{job}</small>
                </div>
                <Progress value={20 + ((j * 16 + version * 11 + i * 7) % 80)} />
              </div>
            ))}
          </div>
        </LoadingOverlay>
      </Collapse>
    </Card>
  );
}
export default function Widgets({ slug }: { slug: string }) {
  const { t, theme } = useTheme();
  if (slug === "card-actions")
    return (
      <div className="examples">
        {[0, 1, 2, 3].map((i) => (
          <ActionCard i={i} key={i} />
        ))}
      </div>
    );
  if (slug === "chart-cards")
    return (
      <div className="dashboard">
        <Ratings />
        <Overview />
        <Metrics />
        <SalesAnalytics />
        <Stats />
        <Earnings />
      </div>
    );
  if (slug === "analytics-charts")
    return (
      <div className="examples">
        {(["line", "bar", "area", "radar", "donut", "scatter"] as const).map(
          (kind, i) => {
            const series = ["Desktop", "Mobile", "Tablet"].map((name, j) => ({
              name,
              color: [theme.color, "#03c3ec", "#ffab00"][j],
            }));
            const data = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
              (name, k) => ({
                name,
                Desktop: 35 + ((k * 47) % 69),
                Mobile: 27 + ((k * 31) % 84),
                Tablet: 15 + ((k * 62) % 37),
              }),
            );
            return (
              <Card key={kind}>
                <CardHeader
                  title={
                    [
                      "Visits",
                      "Sales",
                      "New users",
                      "Engagement",
                      "Traffic sources",
                      "Usage",
                    ][i]
                  }
                  subtitle={t("Last 7 days", "7 ngày qua")}
                />
                <ReportChart
                  height={280}
                  kind={kind}
                  data={
                    kind === "donut"
                      ? series.map(({ name }, j) => ({
                          name,
                          value: [51, 32, 17][j],
                        }))
                      : kind === "scatter"
                        ? series.flatMap(({ name }, j) =>
                            data.map((r, k) => ({
                              name: 10 + k * 7 + j * 10,
                              value: r.Mobile + j * 15,
                              series: name,
                            })),
                          )
                        : data
                  }
                  series={series}
                />
              </Card>
            );
          },
        )}
      </div>
    );
  if (slug === "gamification")
    return (
      <div className="examples">
        {["Katie", "John", "Anna", "Alex"].map((name, i) => (
          <Card className="award-card" key={name}>
            <div className="stack grow">
              <h2>
                {t("Congratulations", "Chúc mừng")} {name}!
              </h2>
              <p>
                {
                  [
                    "Best seller of the month",
                    "Weekly target reached",
                    "Top course score",
                    "All tasks completed",
                  ][i]
                }
              </p>
              <h1 className="primary">
                {["$42.8K", "120%", "98/100", "24/24"][i]}
              </h1>
              <Link href={["/orders", "/analytics", "/courses", "/kanban"][i]}>
                {t("View details", "Xem chi tiết")} →
              </Link>
            </div>
            {i % 2 ? (
              <img alt="" src="/images/illustrations/man-with-laptop.png" />
            ) : (
              <Tile
                size={75}
                icon={i ? "medal" : "trophy"}
                tone={i ? "primary" : "warning"}
              />
            )}
          </Card>
        ))}
      </div>
    );
  return (
    <div className="examples">
      <Card className="pad stack">
        <h2>{t("Employee list", "Nhân viên")}</h2>
        {members.map(([name, job, project], i) => (
          <div key={name} className="row">
            <Avatar src={avatar(i)} />
            <div className="grow">
              <h3>{name}</h3>
              <small>{job}</small>
            </div>
            <Badge tone={tones[i]}>{project}</Badge>
          </div>
        ))}
      </Card>
      <Card className="pad stack">
        <h2>{t("Transactions", "Giao dịch")}</h2>
        {invoices.slice(0, 5).map((v, i) => (
          <div className="row" key={v.id}>
            <Tile icon="wallet" tone={tones[i]} />
            <div className="grow">
              <h3>{v.name}</h3>
              <small>#{v.id}</small>
            </div>
            <b>${v.amount}</b>
          </div>
        ))}
      </Card>
      <Card className="pad stack">
        <h2>{t("Learning progress", "Tiến độ học tập")}</h2>
        <Progress value={76} />
        <div className="row between">
          <span>76%</span>
          <Link href="/courses">{t("Continue", "Tiếp tục")} →</Link>
        </div>
      </Card>
      <Card className="pad stack">
        <h2>{t("Team plan", "Gói nhóm")}</h2>
        <div className="row between">
          <h1>$99</h1>
          <Link href="/pricing">{t("Upgrade", "Nâng cấp")} →</Link>
        </div>
      </Card>
    </div>
  );
}
