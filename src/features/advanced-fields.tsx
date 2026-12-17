"use client";
import { brand } from "@/config";
import dynamic from "next/dynamic";
import { useState } from "react";
import {
  DatePicker,
  TimePicker,
  DateTimePicker,
  DateProvider,
  DateRange,
  QuarterPicker,
} from "@/ui/pickers";
import { useTheme } from "@/ui/theme";
import { Example } from "./library";
const RichEditor = dynamic(
  () => import("@/ui/editor").then((m) => m.RichEditor),
  { loading: () => <div className="editor editor-pending" aria-busy /> },
);
const FileUploader = dynamic(
  () => import("@/ui/uploader").then((m) => m.FileUploader),
  { loading: () => <div className="drop-target" aria-busy /> },
);
export default function AdvancedFields({ slug }: { slug: string }) {
  const { t } = useTheme(),
    [html, set] = useState(""),
    [range, showRange] = useState("");
  if (slug === "editor")
    return (
      <div className="examples">
        <Example wide title={t("Basic editor", "Trình soạn thảo cơ bản")}>
          <RichEditor
            advanced={false}
            initialContent={`<p>Public Sans · <strong>${brand.name}</strong></p>`}
          />
        </Example>
        <Example wide title={t("Rich text & HTML", "Định dạng và HTML")}>
          <RichEditor
            onChange={set}
            initialContent="<h2>Design system</h2><p>Chọn văn bản để chỉnh định dạng.</p><ul><li>Text Field</li><li>Autocomplete</li></ul>"
          />
          {html && <pre>{html}</pre>}
        </Example>
      </div>
    );
  if (slug === "file-uploader")
    return (
      <div className="examples">
        <Example wide title={t("Multiple files", "Nhiều tệp")}>
          <FileUploader />
        </Example>
        <Example title={t("Single file", "Một tệp")}>
          <FileUploader multiple={false} />
        </Example>
        <Example title={t("Restricted files", "Giới hạn định dạng")}>
          <FileUploader
            maxFiles={3}
            maxSize={2 * 1048576}
            accept={{ "image/jpeg": [".jpg", ".jpeg"], "image/png": [".png"] }}
          />
        </Example>
      </div>
    );
  return (
    <DateProvider>
      <div className="examples field-gallery">
        <Example title={t("Date & time", "Ngày và giờ")}>
          <DatePicker
            label={t("Date", "Ngày")}
            format="dd/MM/yyyy"
            slotProps={{ field: { clearable: true } }}
          />
          <TimePicker label={t("Time", "Giờ")} ampm={false} />
          <DateTimePicker label={t("Appointment", "Lịch hẹn")} ampm={false} />
        </Example>
        <Example title={t("Limits & exclusions", "Giới hạn ngày")}>
          <DatePicker label={t("Future dates", "Từ hôm nay")} disablePast />
          <DatePicker
            label={t("Weekdays only", "Ngày làm việc")}
            shouldDisableDate={(d) => [0, 6].includes(d.getDay())}
          />
          <DatePicker
            label="2026"
            minDate={new Date(2026, 0, 1)}
            maxDate={new Date(2026, 11, 31)}
          />
        </Example>
        <Example wide title={t("Date range", "Khoảng ngày")}>
          <DateRange />
        </Example>
        <Example title={t("Month & year", "Tháng và năm")}>
          <DatePicker views={["year", "month"]} label={t("Month", "Tháng")} />
          <DatePicker views={["year"]} label={t("Year", "Năm")} />
          <QuarterPicker
            year={2026}
            onChange={(start, end) =>
              showRange(
                start.toLocaleDateString("vi-VN") +
                  " – " +
                  end.toLocaleDateString("vi-VN"),
              )
            }
          />
          {range && <small role="status">{range}</small>}
        </Example>
        <Example title={t("Time formats", "Định dạng giờ")}>
          <TimePicker label="AM / PM" ampm />
          <TimePicker
            label="HH:mm:ss"
            views={["hours", "minutes", "seconds"]}
            ampm={false}
          />
        </Example>
      </div>
    </DateProvider>
  );
}
