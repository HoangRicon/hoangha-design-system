"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Button,
  Card,
  Field,
  PasswordField,
  ComboBox,
  SelectField,
  Icon,
  Switch,
  TabGroup,
  Avatar,
  useToast,
  Progress,
} from "@/ui";
import { useTheme, useStored } from "@/ui/theme";
import { Accordions } from "@/ui";
import { Example, ProfileForm } from "./library";
import { Brand } from "./shell";
import { brand } from "@/config";
export function Account({ profile = false }: { profile?: boolean }) {
  const { t } = useTheme(),
    [user] = useStored("profile", {
      name: brand.user,
      email: "john@example.com",
      phone: "",
      city: "",
    }),
    [check, set] = useStored("preferences", [true, true, false]);
  return (
    <Card className="pad stack">
      <div className="row">
        <Avatar src={brand.avatar} size={72} />
        <div>
          <h2>{user.name}</h2>
          {user.email}
        </div>
      </div>
      <hr />
      {profile ? (
        <div className="stack">
          <p>
            {t("Role", "Vai trò")} · {brand.role}
          </p>
          <p>
            {t("Phone", "Điện thoại")} · {user.phone || "—"}
          </p>
          <p>
            {t("City", "Thành phố")} · {user.city || "—"}
          </p>
          <Link href="/settings">{t("Edit profile", "Sửa hồ sơ")}</Link>
        </div>
      ) : (
        <TabGroup
          items={{
            [t("Account", "Tài khoản")]: <ProfileForm />,
            [t("Notifications", "Thông báo")]: (
              <div className="stack">
                {["Email", "Desktop", "SMS"].map((s, i) => (
                  <div className="row between" key={s}>
                    {s}
                    <Switch
                      label={s}
                      checked={check[i]}
                      onCheckedChange={(v) =>
                        set(check.map((k, j) => (j === i ? v : k)))
                      }
                    />
                  </div>
                ))}
              </div>
            ),
            [t("Connections", "Kết nối")]: <Connections />,
          }}
        />
      )}
    </Card>
  );
}
function Connections() {
  const [enabled, set] = useStored("connections", [true, false, true, false]);
  return (
    <div className="stack">
      {["Google", "GitHub", "Slack", "Facebook"].map((n, i) => (
        <div key={n} className="row">
          <img
            src={"/images/icons/brands/" + n.toLowerCase() + ".png"}
            width="28"
            height="28"
            alt=""
          />
          <h3 className="grow">{n}</h3>
          <Switch
            label={n}
            checked={enabled[i]}
            onCheckedChange={(v) =>
              set(enabled.map((k, j) => (i === j ? v : k)))
            }
          />
        </div>
      ))}
    </div>
  );
}
export function Auth({ slug }: { slug: string }) {
  const { t } = useTheme(),
    router = useRouter(),
    [sent, set] = useState(false),
    login = slug === "login",
    forgot = slug === "forgot-password",
    maintenance = slug === "maintenance";
  if (maintenance || slug === "error-page")
    return (
      <div className="auth">
        <div className="misc stack">
          <h1>
            {maintenance
              ? t("Under Maintenance", "Đang bảo trì")
              : t("Page Not Found", "Không tìm thấy trang")}
          </h1>
          <img
            src={
              "/images/illustrations/" +
              (maintenance
                ? "girl-doing-yoga-light"
                : "page-misc-error-light") +
              ".png"
            }
            alt=""
          />
          <Link href="/">{t("Back to home", "Về trang chủ")}</Link>
        </div>
      </div>
    );
  return (
    <div className="auth">
      <Card className="auth-card pad">
        <Brand />
        <h1>
          {login
            ? t("Welcome to ", "Chào mừng đến với ") + brand.name + "!"
            : forgot
              ? t("Forgot Password?", "Quên mật khẩu?")
              : t("Create an account", "Tạo tài khoản")}
        </h1>
        <p>
          {t(
            "Demo only. Use sample information.",
            "Bản mẫu. Vui lòng chỉ dùng dữ liệu giả lập.",
          )}
        </p>
        {sent ? (
          <p className="pad">
            {t(
              "Reset preview complete. No email was sent.",
              "Đã xem trước yêu cầu đặt lại. Không có thư nào được gửi.",
            )}
          </p>
        ) : (
          <form
            className="stack"
            onSubmit={(e) => {
              e.preventDefault();
              if (forgot) set(true);
              else router.push("/");
            }}
          >
            {!login && !forgot && (
              <Field label={t("Username", "Tên tài khoản")} required />
            )}
            <Field
              type="email"
              label="Email"
              required
              autoComplete="off"
              defaultValue={login ? "admin@demo.com" : ""}
            />
            {!forgot && (
              <>
                <PasswordField
                  label={t("Password", "Mật khẩu")}
                  required
                  defaultValue={login ? "admin" : ""}
                  autoComplete={login ? "current-password" : "new-password"}
                  minLength={5}
                />
                <div className="row between wrap">
                  <label className="row">
                    <input
                      className="native-choice"
                      type="checkbox"
                      required={!login}
                    />
                    {login
                      ? t("Remember me", "Ghi nhớ")
                      : t("I accept the terms", "Tôi đồng ý với điều khoản")}
                  </label>
                  {login && (
                    <Link href="/forgot-password">
                      {t("Forgot Password?", "Quên mật khẩu?")}
                    </Link>
                  )}
                </div>
              </>
            )}
            <Button type="submit">
              {forgot
                ? t("Reset password", "Đặt lại mật khẩu")
                : login
                  ? t("Login", "Đăng nhập")
                  : t("Sign up", "Đăng ký")}
            </Button>
          </form>
        )}
        <Link href={login ? "/register" : "/login"}>
          {login
            ? t("Create an account", "Tạo tài khoản")
            : t("Back to login", "Quay lại đăng nhập")}
        </Link>
      </Card>
    </div>
  );
}
export function Forms({ slug }: { slug: string }) {
  const toast = useToast(),
    { t } = useTheme(),
    [step, set] = useState(0),
    [name, setName] = useState(""),
    [mail, setMail] = useState(""),
    [city, setCity] = useState(""),
    [type, choose] = useState("Personal"),
    [horizontal, align] = useState(false);
  const wizard = slug.includes("wizard");
  if (slug === "selection")
    return (
      <div className="examples">
        {["Checkboxes", "Radio buttons", "Switches"].map((n, i) => (
          <Example title={n} key={n}>
            {["Personal", "Work", "Other"].map((v, j) => (
              <label className="row" key={v}>
                {i === 2 ? (
                  <Switch label={v} defaultChecked={j === 0} />
                ) : (
                  <input
                    className="native-choice"
                    type={i ? "radio" : "checkbox"}
                    name={n}
                    defaultChecked={!j}
                  />
                )}
                {v}
              </label>
            ))}
          </Example>
        ))}
      </div>
    );
  return (
    <div className="examples">
      <Example
        wide
        title={
          wizard
            ? [
                t("Account details", "Tài khoản"),
                t("Address", "Địa chỉ"),
                t("Review", "Xác nhận"),
              ][step]
            : t("Contact information", "Thông tin liên hệ")
        }
      >
        {wizard && <Progress value={((step + 1) * 100) / 3} />}
        <form
          className={
            "stack " + (!wizard && horizontal ? "horizontal-form" : "")
          }
          onSubmit={(e) => {
            e.preventDefault();
            if (wizard && step < 2) {
              set(step + 1);
              return;
            }
            toast(t("Form validated", "Dữ liệu hợp lệ"));
            set(0);
            setName("");
            setMail("");
            setCity("");
          }}
        >
          {(!wizard || step === 0) && (
            <>
              <Field
                label={t("Full name", "Họ tên")}
                value={name}
                minLength={2}
                required
                onChange={(e) => setName(e.target.value)}
              />
              <Field
                label="Email"
                required
                type="email"
                value={mail}
                onChange={(e) => setMail(e.target.value)}
              />
            </>
          )}
          {(!wizard || step === 1) && (
            <>
              <ComboBox
                freeSolo
                label={t("City", "Thành phố")}
                required
                options={[
                  "Hà Nội",
                  "Đà Nẵng",
                  "TP. Hồ Chí Minh",
                  "Cần Thơ",
                  "Hải Phòng",
                ]}
                inputValue={city}
                onInputChange={(_, v) => setCity(v)}
              />
              <SelectField
                label={t("Type", "Loại tài khoản")}
                options={["Personal", "Business"]}
                value={type}
                onChange={(e) => choose(e.target.value)}
              />
            </>
          )}
          {step === 2 && (
            <div className="stack">
              <h2>{name}</h2>
              <p>{mail}</p>
              <p>
                {city} · {type}
              </p>
            </div>
          )}
          <div className="row wrap">
            {step > 0 && (
              <Button variant="outline" onClick={() => set(step - 1)}>
                {t("Back", "Quay lại")}
              </Button>
            )}
            <Button type="submit">
              {wizard && step !== 2
                ? t("Next", "Tiếp theo")
                : t("Submit", "Gửi")}
            </Button>
            {!wizard && (
              <Button variant="text" onClick={() => align(!horizontal)}>
                {horizontal
                  ? t("Vertical", "Một cột")
                  : t("Horizontal", "Hai cột")}
              </Button>
            )}
          </div>
        </form>
      </Example>
      {!wizard && (
        <>
          <Example title={t("With icons", "Kèm biểu tượng")}>
            <Field
              label="Email"
              type="email"
              start={<Icon name="envelope" size={18} />}
            />
            <PasswordField
              label={t("Password", "Mật khẩu")}
              start={<Icon name="lock" size={18} />}
            />
          </Example>
          <Example title={t("Tabbed form", "Biểu mẫu theo tab")}>
            <TabGroup
              items={{
                [t("Profile", "Hồ sơ")]: (
                  <div className="stack">
                    <Field label={t("Name", "Họ tên")} />
                    <Field label="Email" />
                  </div>
                ),
                [t("Address", "Địa chỉ")]: (
                  <div className="stack">
                    <Field label={t("Street", "Đường")} />
                    <Field label={t("City", "Thành phố")} />
                  </div>
                ),
              }}
            />
          </Example>
          <Example wide title={t("Collapsible sections", "Biểu mẫu thu gọn")}>
            <Accordions
              items={{
                [t("Delivery", "Giao hàng")]: (
                  <div className="control-grid">
                    <Field label={t("Recipient", "Người nhận")} />
                    <Field label={t("Phone", "Điện thoại")} />
                  </div>
                ),
                [t("Delivery options", "Cách giao hàng")]: (
                  <SelectField
                    label={t("Speed", "Tốc độ")}
                    options={["Standard", "Express"]}
                  />
                ),
                [t("Payment", "Thanh toán")]: (
                  <SelectField
                    label={t("Method", "Phương thức")}
                    options={["Cash", "Transfer"]}
                  />
                ),
              }}
            />
          </Example>
        </>
      )}
    </div>
  );
}
