"use client";
import { useEffect, useState, useRef } from "react";
import {
  LinearProgress,
  CircularProgress,
  Skeleton,
  SkeletonList,
  LoadingOverlay,
} from "@/ui/loading";
import { Button, Icon, Avatar, Badge, Tile } from "@/ui";
import { useTheme } from "@/ui/theme";
import { Example } from "./library";
import { avatar, members } from "./data";
import NoSsr from "@mui/material/NoSsr";
import Slider from "@mui/material/Slider";
import { layouts, PageSkeleton, type LoadingLayout } from "@/ui/page-loading";
import Link from "next/link";
const colors = [
  "primary",
  "secondary",
  "success",
  "warning",
  "info",
  "error",
] as const;
function SaveButton({ index }: { index: number }) {
  const { t } = useTheme(),
    [state, set] = useState<"idle" | "busy" | "done">("idle");
  useEffect(() => {
    if (state === "idle") return;
    const id = setTimeout(
      () => set(state === "busy" ? "done" : "idle"),
      state === "busy" ? 1550 : 1800,
    );
    return () => clearTimeout(id);
  }, [state]);
  return (
    <Button
      loading={state === "busy"}
      variant={index === 0 ? "solid" : index === 1 ? "tonal" : "outline"}
      tone={state === "done" ? "success" : "primary"}
      onClick={() => set("busy")}
    >
      <Icon
        name={
          state === "done"
            ? "check"
            : ["save", "cloud-upload", "refresh"][index]
        }
        size={18}
      />
      {state === "done"
        ? t("Done", "Đã xong")
        : [t("Save", "Lưu"), t("Upload", "Tải tệp"), t("Refresh", "Làm mới")][
            index
          ]}
    </Button>
  );
}
function PendingExample() {
  const { t } = useTheme(),
    [busy, set] = useState(false),
    [status, choose] = useState("content"),
    timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  function load(ms: number, target = "content") {
    clearTimeout(timer.current);
    set(true);
    timer.current = setTimeout(() => {
      choose(target);
      set(false);
    }, ms);
  }
  return (
    <Example
      title={t("Loading, empty & retry", "Đang tải, trống và thử lại")}
      wide
    >
      <div className="row wrap">
        <Button disabled={busy} onClick={() => load(1600)}>
          {t("Reload", "Tải lại")}
        </Button>
        <Button disabled={busy} variant="tonal" onClick={() => load(80)}>
          80 ms
        </Button>
        <Button
          disabled={busy}
          variant="tonal"
          tone="secondary"
          onClick={() => load(650, "empty")}
        >
          {t("Empty", "Trống")}
        </Button>
        <Button
          disabled={busy}
          variant="tonal"
          tone="danger"
          onClick={() => load(650, "error")}
        >
          {t("Simulate error", "Thử lỗi")}
        </Button>
      </div>
      <LoadingOverlay busy={busy}>
        <div className="loading-preview">
          {status === "content" ? (
            members.slice(0, 3).map(([name, job], i) => (
              <div className="row" key={name}>
                <Avatar src={avatar(i)} />
                <div className="grow">
                  <h3>{name}</h3>
                  <small className="muted">{job}</small>
                </div>
                <Badge tone={i === 1 ? "warning" : "success"}>
                  {i === 1 ? t("Away", "Vắng") : t("Active", "Hoạt động")}
                </Badge>
              </div>
            ))
          ) : (
            <div className="stack empty-preview" role="status">
              <Tile
                tone={status === "error" ? "danger" : "secondary"}
                icon={status === "error" ? "cloud-lightning" : "folder-open"}
              />
              <h3>
                {status === "error"
                  ? t("Unable to load members", "Không tải được thành viên")
                  : t("No members", "Chưa có thành viên")}
              </h3>
              <Button variant="tonal" onClick={() => load(1100)}>
                {status === "error"
                  ? t("Retry", "Thử lại")
                  : t("Reset", "Đặt lại")}
              </Button>
            </div>
          )}
        </div>
      </LoadingOverlay>
    </Example>
  );
}
function ProgressExamples() {
  const { t } = useTheme(),
    [v, set] = useState(65);
  return (
    <>
      <Example title={t("Circular progress", "Tiến độ dạng vòng")}>
        <div className="row wrap">
          {colors.map((c) => (
            <CircularProgress key={c} size={34} color={c} />
          ))}
        </div>
        <div className="row wrap">
          {[20, 32, 42, 54].map((n) => (
            <CircularProgress
              key={n}
              size={n}
              thickness={n === 54 ? 2 : 4}
              disableShrink
            />
          ))}
        </div>
      </Example>
      <Example title={t("Linear progress", "Thanh tiến độ")}>
        {colors.map((c, i) => (
          <LinearProgress
            color={c}
            key={c}
            variant={i < 2 ? "indeterminate" : "determinate"}
            value={15 + i * 14}
          />
        ))}
      </Example>
      <Example title={t("With label & buffer", "Phần trăm và bộ đệm")} wide>
        <div className="row">
          <div className="progress-dial">
            <CircularProgress size={66} variant="determinate" value={v} />
            <b>{v}%</b>
          </div>
          <div className="grow stack">
            <div className="row">
              <LinearProgress
                className="grow"
                variant="determinate"
                value={v}
              />
              <small>{v}%</small>
            </div>
            <LinearProgress
              variant="buffer"
              value={v}
              valueBuffer={Math.min(v + 18, 100)}
              color="info"
            />
          </div>
        </div>
        <div className="slider-pad">
          <NoSsr fallback={<div style={{ height: 38 }} />}>
            <Slider
              aria-label="Progress"
              value={v}
              onChange={(_, n) => set(Number(n))}
              valueLabelDisplay="auto"
            />
          </NoSsr>
        </div>
      </Example>
    </>
  );
}
function PagePreview() {
  const { t } = useTheme();
  const [variant, select] = useState<LoadingLayout>("dashboard");
  const [running, run] = useState(false);
  useEffect(() => {
    if (!running) return;
    const timer = setTimeout(() => run(false), 2000);
    return () => clearTimeout(timer);
  }, [running]);
  return (
    <Example wide title={t("Page loading", "Tải trang")}>
      <div className="row wrap">
        {(Object.keys(layouts) as LoadingLayout[]).map((key) => (
          <Button
            key={key}
            aria-pressed={variant === key}
            variant={variant === key ? "solid" : "tonal"}
            onClick={() => select(key)}
          >
            {t(layouts[key][0], layouts[key][1])}
          </Button>
        ))}
      </div>
      <div className="row wrap">
        <Button variant="outline" disabled={running} onClick={() => run(true)}>
          {t("Preview progress bar", "Xem thử thanh tiến trình")}
        </Button>
        <small className="muted">
          {t(
            "Navigation shows a placeholder after 180 ms.",
            "Khi chuyển trang, khung chờ xuất hiện sau 180 ms.",
          )}
        </small>
      </div>
      <div className={running ? "sk-demo-active" : undefined}>
        <PageSkeleton variant={variant} />
      </div>
    </Example>
  );
}
export default function LoadingGallery({ slug }: { slug: string }) {
  const { t } = useTheme();
  return (
    <div className="examples">
      {slug === "progress" && <ProgressExamples />}
      <Example title={t("Loading buttons", "Nút đang xử lý")}>
        <div className="row wrap">
          {[0, 1, 2].map((i) => (
            <SaveButton index={i} key={i} />
          ))}
        </div>
        <small className="muted">
          {t(
            "Click a button to preview the pending state.",
            "Bấm thử để xem trạng thái chờ và khóa gửi lặp.",
          )}
        </small>
      </Example>
      <Example title={t("Spinners & dots", "Vòng xoay và dấu chấm")}>
        <div className="row wrap">
          {[18, 24, 34].map((n) => (
            <CircularProgress key={n} size={n} />
          ))}
          <span className="loading-dots" role="status" aria-label="Loading">
            <i />
            <i />
            <i />
          </span>
          <span className="spinner" />
        </div>
        <LinearProgress />
      </Example>
      {slug === "loading" && <PagePreview />}
      {slug !== "spinners" && (
        <>
          <Example title={t("List skeleton", "Khung chờ danh sách")}>
            <SkeletonList />
          </Example>
          <Example title={t("Card skeleton", "Khung chờ thẻ")}>
            <Skeleton variant="rounded" height={96} animation="wave" />
            <div>
              <Skeleton width="80%" height={26} />
              <Skeleton width="50%" />
            </div>
          </Example>
          <PendingExample />
        </>
      )}
      {slug !== "progress" && <ProgressExamples />}
      <Link href="/design-system">
        ← {t("Design System", "Hệ thống thiết kế")}
      </Link>
    </div>
  );
}
