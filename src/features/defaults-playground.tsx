"use client";
import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  Icon,
  DesignDefaults,
  FormFields,
  Modal,
  SelectField,
  useToast,
  fieldVariants,
  buttonVariants,
  tones,
  shapes,
  sizes,
  cardVariants,
  badgeVariants,
  presets,
  baseDefaults,
  type Preset,
  type ComponentDefaults,
} from "@/ui";
import { useTheme } from "@/ui/theme";
const presetNames: Record<Preset, [string, string]> = {
  standard: ["Standard", "Tiêu chuẩn"],
  compact: ["Compact", "Gọn"],
  soft: ["Soft", "Mềm"],
  minimal: ["Minimal", "Tối giản"],
};
const controls = [
  ["buttonVariant", "Button", "Kiểu nút", buttonVariants],
  ["buttonSize", "Button size", "Cỡ nút", sizes],
  ["shape", "Corners", "Bo góc", shapes],
  ["tone", "Tone", "Màu", tones],
  ["fieldVariant", "Field", "Ô nhập", fieldVariants],
  ["fieldSize", "Field size", "Cỡ ô nhập", ["small", "medium"]],
  ["cardVariant", "Card", "Thẻ", cardVariants],
  ["badgeVariant", "Badge", "Nhãn", badgeVariants],
  ["gridDensity", "Table density", "Mật độ bảng", ["standard", "compact"]],
] as const;
const labels: Record<string, string> = {
  solid: "Đặc",
  outline: "Viền",
  tonal: "Nền nhạt",
  text: "Chữ",
  sm: "Nhỏ",
  md: "Vừa",
  lg: "Lớn",
  default: "Mặc định",
  rounded: "Bo tròn",
  pill: "Viên thuốc",
  primary: "Chính",
  secondary: "Phụ",
  warning: "Cảnh báo",
  success: "Thành công",
  info: "Thông tin",
  danger: "Nguy hiểm",
  outlined: "Viền",
  filled: "Nền",
  standard: "Tiêu chuẩn",
  small: "Nhỏ",
  medium: "Vừa",
  elevated: "Đổ bóng",
  flat: "Phẳng",
  dot: "Dấu chấm",
  compact: "Gọn",
};
export function DefaultsPlayground() {
  const { t } = useTheme(),
    toast = useToast();
  const [open, setOpen] = useState(false),
    [preset, setPreset] = useState<Preset>("standard"),
    [overrides, setOverrides] = useState<Partial<ComponentDefaults>>({});
  const settings = { ...baseDefaults, ...presets[preset], ...overrides };
  const config = JSON.stringify(
    { preset, ...(Object.keys(overrides).length ? { overrides } : {}) },
    null,
    2,
  );
  const code = [
    'import { DesignSystemProvider } from "@hoangha/ui/provider"',
    'import "@hoangha/ui/fonts.css"',
    'import "@hoangha/ui/styles.css"',
    "",
    "const config = " + config + " as const",
    "",
    "export function Providers({ children }: { children: React.ReactNode }) {",
    "  return <DesignSystemProvider {...config}>{children}</DesignSystemProvider>",
    "}",
  ].join("\n");
  const [saved, save] = useState(false);
  const [contact, setContact] = useState("Minh Anh");
  const [department, setDepartment] = useState<string | null>(null);
  const reset = (key: Preset) => {
    setPreset(key);
    setOverrides({});
  };
  return (
    <>
      <Button variant="text" onClick={() => setOpen(true)}>
        <Icon name="slider-alt" size={18} />
        {t("UI presets", "Bộ biến thể")}
      </Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        title={t("UI presets", "Bộ biến thể")}
        size="xl"
        className="preset-editor"
      >
        <div className="pad stack">
          <div className="row between wrap">
            <div
              className="segmented"
              role="group"
              aria-label={t("Presets", "Mẫu có sẵn")}
            >
              {(Object.keys(presets) as Preset[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  aria-pressed={preset === key}
                  onClick={() => reset(key)}
                >
                  {t(...presetNames[key])}
                </button>
              ))}
            </div>
            <Button
              variant="text"
              tone="secondary"
              onClick={() => reset("standard")}
            >
              <Icon name="reset" size={17} />
              {t("Reset", "Đặt lại")}
            </Button>
          </div>
          <div className="preset-body">
            <div className="preset-fields">
              {controls.map(([key, en, vi, options]) => (
                <SelectField
                  key={key}
                  label={t(en, vi)}
                  value={settings[key]}
                  options={options.map((value) => ({
                    value,
                    label: t(
                      value[0].toUpperCase() + value.slice(1),
                      labels[value],
                    ),
                  }))}
                  onChange={(event) =>
                    setOverrides((prev) => ({
                      ...prev,
                      [key]: event.target.value,
                    }))
                  }
                />
              ))}
            </div>
            <div className="preset-stage">
              <DesignDefaults preset={preset} overrides={overrides}>
                <Card padding="md" className="stack">
                  <div className="row between wrap">
                    <h2>{t("New contact", "Liên hệ mới")}</h2>
                    <Badge>
                      {saved ? t("Saved", "Đã lưu") : t("Draft", "Bản nháp")}
                    </Badge>
                  </div>
                  <FormFields
                    fields={[
                      {
                        name: "contact",
                        label: t("Contact name", "Tên liên hệ"),
                        value: contact,
                        onChange: (event) => {
                          setContact(event.target.value);
                          save(false);
                        },
                      },
                      {
                        kind: "combo",
                        name: "department",
                        label: t("Department", "Phòng ban"),
                        options: [
                          t("Sales", "Kinh doanh"),
                          t("Support", "Hỗ trợ"),
                        ],
                        value: department,
                        onChange: (_, value) => {
                          setDepartment(value);
                          save(false);
                        },
                      },
                    ]}
                  />
                  <div className="row wrap">
                    <Button onClick={() => save(true)}>
                      <Icon name={saved ? "check" : "save"} size={18} />
                      {t("Save", "Lưu")}
                    </Button>
                    <Button
                      variant="text"
                      tone="secondary"
                      onClick={() => save(false)}
                    >
                      {t("Edit", "Chỉnh sửa")}
                    </Button>
                  </div>
                </Card>
              </DesignDefaults>
            </div>
          </div>
          <div className="row between wrap">
            <small className="muted">
              {t(
                "Local preview · apply the configuration in your app provider.",
                "Xem thử tại đây. Dùng cấu hình trong provider của ứng dụng.",
              )}
            </small>
            <Button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(code);
                  toast(t("Copied", "Đã sao chép"));
                } catch {
                  toast(
                    t(
                      "Select the code below to copy",
                      "Chọn đoạn mã bên dưới để sao chép",
                    ),
                  );
                }
              }}
            >
              <Icon name="copy" size={17} />
              {t("Copy configuration", "Sao chép cấu hình")}
            </Button>
          </div>
          <details>
            <summary>React · TypeScript</summary>
            <pre dir="ltr">{code}</pre>
          </details>
        </div>
      </Modal>
    </>
  );
}
