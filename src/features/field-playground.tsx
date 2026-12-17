"use client";
import { useState } from "react";
import Link from "next/link";
import { DefaultsPlayground } from "./defaults-playground";
import { CodeDialog } from "./code-dialog";
import { Button, Card, FormFields, Icon } from "@/ui";
import { useTheme } from "@/ui/theme";
export const cities = [
  "Hà Nội",
  "Đà Nẵng",
  "TP. Hồ Chí Minh",
  "Cần Thơ",
  "Hải Phòng",
  "Đà Lạt",
  "Huế",
  "Nha Trang",
  "Vũng Tàu",
  "Hạ Long",
];
import { fieldVariants as variants } from "@/ui";
export { variants };
export function FieldPlayground() {
  const { t } = useTheme();
  const [variant, pick] = useState<(typeof variants)[number]>("outlined"),
    [large, resize] = useState(false),
    [open, set] = useState(false);
  const [fullName, rename] = useState(""),
    [city, setCity] = useState<string | null>(null),
    [role, setRole] = useState(-1);
  const props = {
    variant,
    size: large ? ("medium" as const) : ("small" as const),
  };
  const fields = [
    t("Full name", "Họ và tên"),
    t("City", "Thành phố"),
    t("Role", "Vai trò"),
  ];
  const roles = [
    t("Admin", "Quản trị viên"),
    t("Editor", "Biên tập viên"),
    t("Viewer", "Người xem"),
  ];
  const args = 'variant="' + variant + '" size="' + props.size + '"';
  const code = [
    '"use client"',
    'import { Field, ComboBox, SelectField } from "@/ui"',
    "",
    "export function ContactFields() {",
    '  return <div className="stack">',
    '    <Field label="' + fields[0] + '" ' + args + " />",
    '    <ComboBox label="' +
      fields[1] +
      '" options={' +
      JSON.stringify(cities) +
      "} " +
      args +
      " />",
    '    <SelectField label="' +
      fields[2] +
      '" options={' +
      JSON.stringify(roles) +
      "} " +
      args +
      " />",
    "  </div>",
    "}",
  ].join("\n");
  return (
    <Card className="field-play">
      <div className="row between wrap">
        <h2>{t("Form controls", "Trường nhập và lựa chọn")}</h2>
        <div className="row wrap">
          <div
            className="segmented"
            role="group"
            aria-label={t("Variant", "Kiểu hiển thị")}
          >
            {variants.map((v, i) => (
              <button
                key={v}
                type="button"
                onClick={() => pick(v)}
                aria-pressed={variant === v}
              >
                {t(
                  ["Outlined", "Filled", "Standard"][i],
                  ["Viền", "Nền", "Gạch chân"][i],
                )}
              </button>
            ))}
          </div>
          <button
            className="row size-mode"
            onClick={() => resize(!large)}
            aria-pressed={large}
          >
            <Icon
              name={large ? "collapse-vertical" : "expand-vertical"}
              size={17}
            />
            {large ? t("Medium", "Vừa") : t("Small", "Gọn")}
          </button>
        </div>
      </div>
      <FormFields
        columns={3}
        className="play-fields"
        fields={[
          {
            name: "name",
            label: fields[0],
            value: fullName,
            onChange: (e) => rename(e.target.value),
            ...props,
          },
          {
            kind: "combo",
            name: "city",
            label: fields[1],
            options: cities,
            value: city,
            onChange: (_, v) => setCity(v),
            ...props,
          },
          {
            kind: "select",
            name: "role",
            label: fields[2],
            options: roles,
            value: roles[role] ?? "",
            onChange: (e) => setRole(roles.indexOf(e.target.value)),
            ...props,
          },
        ]}
      />
      <div className="row wrap between">
        <div className="demo-links">
          {[
            ["inputs", "Text Field"],
            ["autocomplete", "Autocomplete"],
            ["select", "Select"],
            ["loading", "Loading"],
          ].map(([s, n]) => (
            <Link href={"/" + s} key={s}>
              {n}
              <Icon name="chevron-right" size={16} />
            </Link>
          ))}
        </div>
        <div className="row wrap">
          <DefaultsPlayground />
          <Button variant="tonal" onClick={() => set(true)}>
            <Icon name="code-alt" size={18} />
            {t("View code", "Xem mã")}
          </Button>
        </div>
      </div>
      <CodeDialog open={open} set={set} code={code} />
    </Card>
  );
}
