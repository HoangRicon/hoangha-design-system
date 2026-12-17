"use client";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { vi, enUS } from "date-fns/locale";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { DateTimePicker } from "@mui/x-date-pickers/DateTimePicker";
import { SelectField } from "./fields";
import { useTheme } from "./theme";
import { useState, type ReactNode } from "react";
export { DatePicker, TimePicker, DateTimePicker };
export function DateProvider({ children }: { children: ReactNode }) {
  const { theme } = useTheme();
  return (
    <LocalizationProvider
      dateAdapter={AdapterDateFns}
      adapterLocale={theme.lang === "vi" ? vi : enUS}
    >
      {children}
    </LocalizationProvider>
  );
}
export function DateRange({
  onChange,
}: {
  onChange?: (values: [Date | null, Date | null]) => void;
}) {
  const { t } = useTheme(),
    [dates, set] = useState<[Date | null, Date | null]>([null, null]);
  function update(next: [Date | null, Date | null]) {
    set(next);
    onChange?.(next);
  }
  return (
    <div className="control-grid">
      <DatePicker
        label={t("Start date", "Từ ngày")}
        value={dates[0]}
        maxDate={dates[1] ?? undefined}
        onChange={(v) => update([v, dates[1]])}
        slotProps={{ field: { clearable: true } }}
      />
      <DatePicker
        label={t("End date", "Đến ngày")}
        value={dates[1]}
        minDate={dates[0] ?? undefined}
        onChange={(v) => update([dates[0], v])}
        slotProps={{ field: { clearable: true } }}
      />
    </div>
  );
}

export function QuarterPicker({
  year,
  label,
  onChange,
}: {
  year: number;
  label?: string;
  onChange?: (start: Date, end: Date) => void;
}) {
  const { t } = useTheme();
  return (
    <SelectField
      label={label ?? t("Quarter", "Quý")}
      options={[1, 2, 3, 4].map((q) => ({
        label: t("Q", "Quý ") + q + " · " + year,
        value: String(q),
      }))}
      onChange={(e) => {
        const q = Number(e.target.value);
        onChange?.(new Date(year, (q - 1) * 3, 1), new Date(year, q * 3, 0));
      }}
    />
  );
}
