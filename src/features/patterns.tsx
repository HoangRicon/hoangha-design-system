"use client";
import { useEffect, useState } from "react";
import {
  Stepper,
  Step,
  StepLabel,
  FormControlLabel,
  Checkbox,
} from "@mui/material";
import { Button, Card, Field, ComboBox, SelectField, Icon } from "@/ui";
import { useTheme } from "@/ui/theme";
import { Example } from "./library";
import { cities } from "./field-playground";
function Validation({ mode }: { mode: "submit" | "change" | "async" }) {
  const { t } = useTheme(),
    [name, rename] = useState(""),
    [email, set] = useState(""),
    [check, toggle] = useState(false),
    [touched, touch] = useState(false),
    [busy, wait] = useState(false),
    [done, finish] = useState(false);
  const validName = name.trim().length >= 2,
    validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),
    valid = validName && validEmail && check;
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => {
      finish(true);
      wait(false);
    }, 1450);
    return () => clearTimeout(id);
  }, [busy]);
  return (
    <Example
      title={
        mode === "async"
          ? t("Async submit", "Gửi bất đồng bộ")
          : mode === "change"
            ? t("Validate on change", "Kiểm tra khi nhập")
            : t("Validate on submit", "Kiểm tra khi gửi")
      }
    >
      <form
        noValidate
        className="stack"
        onChange={() => {
          finish(false);
          if (mode === "change") touch(true);
        }}
        onSubmit={(e) => {
          e.preventDefault();
          touch(true);
          if (!valid || busy) return;
          if (mode === "async") wait(true);
          else finish(true);
        }}
      >
        <Field
          label={t("Full name", "Họ và tên")}
          required
          disabled={busy}
          value={name}
          onChange={(e) => rename(e.target.value)}
          error={
            touched && !validName
              ? t("Use at least 2 characters", "Nhập ít nhất 2 ký tự")
              : false
          }
        />
        <Field
          label="Email"
          required
          disabled={busy}
          type="email"
          value={email}
          onChange={(e) => set(e.target.value)}
          error={
            touched && !validEmail
              ? t("Enter a valid email address", "Nhập đúng địa chỉ email")
              : false
          }
        />
        <div>
          <FormControlLabel
            control={
              <Checkbox
                checked={check}
                disabled={busy}
                onChange={(e) => toggle(e.target.checked)}
              />
            }
            label={t("Accept the terms", "Đồng ý với điều khoản")}
          />
          {touched && !check && (
            <div className="danger small">{t("Required", "Cần xác nhận")}</div>
          )}
        </div>
        <div className="row wrap">
          <Button loading={busy} type="submit">
            {t("Submit", "Gửi")}
          </Button>
          <Button
            variant="text"
            disabled={busy}
            onClick={() => {
              touch(false);
              rename("");
              set("");
              toggle(false);
              finish(false);
            }}
          >
            {t("Reset", "Đặt lại")}
          </Button>
        </div>
        {done && (
          <div data-tone="success" className="alert row" role="status">
            <Icon name="check" />
            {t("Validated locally", "Dữ liệu hợp lệ")}
          </div>
        )}
      </form>
    </Example>
  );
}
export function Wizard({
  slug,
  layout = "horizontal",
}: {
  slug: string;
  layout?: "horizontal" | "vertical" | "alternative";
}) {
  const { t } = useTheme(),
    [step, go] = useState(0),
    [values, set] = useState<Record<string, string>>({}),
    [quantity, count] = useState(1);
  const home = slug === "property-listing",
    deal = slug === "create-deal",
    cart = slug.includes("checkout");
  const title = home
    ? t("Property", "Bất động sản")
    : deal
      ? t("Offer", "Ưu đãi")
      : cart
        ? t("Cart", "Giỏ hàng")
        : t("Account", "Tài khoản");
  const labels = [
    title,
    home
      ? t("Location", "Vị trí")
      : deal
        ? t("Conditions", "Điều kiện")
        : t("Address", "Địa chỉ"),
    t("Review", "Kiểm tra"),
  ];
  const update = (key: string, v: string) => set((s) => ({ ...s, [key]: v }));
  const field = (label: string, type = "text") => (
    <Field
      key={label}
      label={label}
      type={type}
      min={type === "number" ? 0 : undefined}
      max={type === "number" && deal ? 100 : undefined}
      required
      value={values[label] || ""}
      onChange={(e) => update(label, e.target.value)}
    />
  );
  const select = (label: string, options: string[]) => (
    <SelectField
      label={label}
      value={values[label] || ""}
      required
      options={options}
      onChange={(e) => update(label, e.target.value)}
    />
  );
  const city = t("City", "Thành phố");
  const restart = () => {
    set({});
    go(0);
    count(1);
  };
  return (
    <Card className={"pad stack wizard-layout " + layout}>
      <Stepper
        activeStep={step}
        orientation={layout === "vertical" ? "vertical" : "horizontal"}
        alternativeLabel={layout === "alternative"}
      >
        {labels.map((text, i) => (
          <Step key={text}>
            <StepLabel
              onClick={() => i < step && go(i)}
              style={{ cursor: i < step ? "pointer" : "default" }}
            >
              {text}
            </StepLabel>
          </Step>
        ))}
      </Stepper>
      {step === 3 ? (
        <div className="stack empty-preview" role="status">
          <Icon name="check-circle" size={36} />
          <h2>{t("Demo completed", "Đã hoàn tất bản mẫu")}</h2>
          <Button variant="tonal" onClick={restart}>
            {t("Start over", "Làm lại")}
          </Button>
        </div>
      ) : (
        <form
          className="stack grow"
          onSubmit={(e) => {
            e.preventDefault();
            go(step + 1);
          }}
        >
          <h2>{labels[step]}</h2>
          {step === 0 &&
            (home ? (
              <>
                {field(t("Listing title", "Tiêu đề tin"))}
                {select(t("Type", "Loại hình"), [
                  "Apartment",
                  "Villa",
                  "Office",
                ])}
                {field(t("Monthly rent", "Tiền thuê tháng"), "number")}
              </>
            ) : deal ? (
              <>
                {field(t("Deal name", "Tên ưu đãi"))}
                {field(t("Coupon", "Mã giảm giá"))}
                {field(t("Discount (%)", "Mức giảm (%)"), "number")}
              </>
            ) : cart ? (
              <>
                <div className="row wrap">
                  <Icon name="headphone" size={28} />
                  <h3 className="grow">Wireless headphones</h3>
                  <Button
                    variant="tonal"
                    disabled={quantity === 1}
                    onClick={() => count(quantity - 1)}
                  >
                    −
                  </Button>
                  {quantity}
                  <Button variant="tonal" onClick={() => count(quantity + 1)}>
                    +
                  </Button>
                </div>
                <hr />
                <h2>Total · ${quantity * 89}</h2>
              </>
            ) : (
              <>
                {field(t("Full name", "Họ và tên"))}
                {field("Email", "email")}
                {select(t("Plan", "Gói sử dụng"), [
                  "Free",
                  "Team",
                  "Enterprise",
                ])}
              </>
            ))}
          {step === 1 &&
            (deal ? (
              <>
                {select(t("Audience", "Đối tượng"), [
                  "Everyone",
                  "Members",
                  "New customers",
                ])}
                {field(t("End date", "Ngày hết hạn"), "date")}
              </>
            ) : (
              <>
                {field(t("Street address", "Địa chỉ đường phố"))}
                <ComboBox
                  label={city}
                  options={cities}
                  freeSolo
                  required
                  inputValue={values[city] || ""}
                  onInputChange={(_, v) => update(city, v)}
                />
                {field(t("Phone", "Điện thoại"), "tel")}
              </>
            ))}
          {step === 2 && (
            <>
              {cart && (
                <h3>
                  {quantity} × $89 · ${quantity * 89}
                </h3>
              )}
              {Object.entries(values).map(([k, v]) => (
                <div className="row wrap between" key={k}>
                  <span>{k}</span>
                  <b style={{ overflowWrap: "anywhere" }}>{v}</b>
                </div>
              ))}
              <small className="muted">
                {t("Local preview only", "Chỉ xem thử tại máy")}
              </small>
            </>
          )}
          <div className="row wrap between">
            <Button
              variant="tonal"
              tone="secondary"
              disabled={step === 0}
              onClick={() => go(step - 1)}
            >
              {t("Back", "Quay lại")}
            </Button>
            <Button type="submit">
              {step === 2 ? t("Confirm", "Xác nhận") : t("Next", "Tiếp theo")}
              <Icon name="chevron-right" size={18} />
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}
export default function Patterns({ slug }: { slug: string }) {
  const { t } = useTheme();
  if (slug === "validation")
    return (
      <div className="examples">
        <Validation mode="submit" />
        <Validation mode="change" />
        <Validation mode="async" />
      </div>
    );
  if (slug === "form-wizard")
    return (
      <div className="kit-stack">
        {(["horizontal", "alternative", "vertical"] as const).map(
          (layout, i) => (
            <div key={layout} className="stack">
              <h2>
                {
                  [
                    t("Linear stepper", "Theo bước"),
                    t("Alternative labels", "Nhãn bên dưới"),
                    t("Vertical stepper", "Bố cục dọc"),
                  ][i]
                }
              </h2>
              <Wizard slug={slug} layout={layout} />
            </div>
          ),
        )}
      </div>
    );
  return <Wizard slug={slug} />;
}
