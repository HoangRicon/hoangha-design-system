"use client";
import { brand } from "@/config";
import { useState } from "react";
import Link from "next/link";
import { Badge, Button, Card, Field, Icon, PasswordField, Tile } from "@/ui";
import { useTheme } from "@/ui/theme";
import { Brand } from "./shell";
import { Auth } from "./forms";
import { Wizard } from "./patterns";
function AuthForm({ kind }: { kind: string }) {
  const { t } = useTheme(),
    [done, set] = useState(false),
    [password, change] = useState(""),
    [repeat, confirm] = useState(""),
    [code, enter] = useState("");
  if (
    [
      "login",
      "register",
      "forgot-password",
      "maintenance",
      "error-page",
    ].includes(kind)
  )
    return <Auth slug={kind} />;
  if (kind === "register-steps")
    return (
      <div className="auth">
        <div className="register-flow stack">
          <Brand />
          <Wizard slug={kind} />
          <Link href="/login">
            {t("Already registered? Sign in", "Đã có tài khoản? Đăng nhập")}
          </Link>
        </div>
      </div>
    );
  const reset = kind === "reset-password",
    verify = kind === "verify-email",
    two = kind === "two-steps",
    soon = kind === "coming-soon";
  const title = reset
    ? t("Reset password", "Đặt lại mật khẩu")
    : verify
      ? t("Verify your email", "Xác nhận email")
      : two
        ? t("Two-step verification", "Xác thực hai bước")
        : soon
          ? t("Coming soon", "Sắp ra mắt")
          : t("Access denied", "Không có quyền truy cập");
  return (
    <div className="auth">
      <Card className="auth-card pad">
        <Brand />
        <div className="row" style={{ marginBottom: 14 }}>
          <Tile
            icon={
              reset
                ? "lock-alt"
                : verify
                  ? "envelope"
                  : two
                    ? "mobile-alt"
                    : soon
                      ? "time"
                      : "shield"
            }
          />
          <h1>{title}</h1>
        </div>
        <p>
          {reset
            ? t(
                "Use a sample password for this preview.",
                "Dùng mật khẩu mẫu cho bản xem thử.",
              )
            : verify
              ? t(
                  "Preview the confirmation for alex@example.com.",
                  "Xem thử bước xác nhận cho alex@example.com.",
                )
              : two
                ? t("Enter the demo code 123456.", "Nhập mã mẫu 123456.")
                : soon
                  ? t(
                      "Preview the launch notification form.",
                      "Xem thử biểu mẫu nhận thông báo ra mắt.",
                    )
                  : t(
                      "Your current role cannot open this page.",
                      "Vai trò hiện tại không thể mở trang này.",
                    )}
        </p>
        {done ? (
          <div className="alert row" role="status" data-tone="success">
            <Icon name="check-circle" />
            {t(
              "Demo complete. Nothing was sent.",
              "Đã xem thử. Không có dữ liệu nào được gửi.",
            )}
          </div>
        ) : (
          kind !== "not-authorized" && (
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault();
                set(true);
              }}
            >
              {reset && (
                <>
                  <PasswordField
                    required
                    minLength={8}
                    label={t("New password", "Mật khẩu mới")}
                    value={password}
                    onChange={(e) => change(e.target.value)}
                    autoComplete="new-password"
                    helperText={t("At least 8 characters", "Tối thiểu 8 ký tự")}
                  />
                  <PasswordField
                    required
                    label={t("Confirm password", "Nhập lại mật khẩu")}
                    autoComplete="new-password"
                    value={repeat}
                    onChange={(e) => confirm(e.target.value)}
                    error={
                      repeat && repeat !== password
                        ? t("Passwords do not match", "Mật khẩu chưa khớp")
                        : false
                    }
                  />
                </>
              )}
              {two && (
                <Field
                  label={t("Verification code", "Mã xác nhận")}
                  value={code}
                  inputMode="numeric"
                  maxLength={6}
                  required
                  autoComplete="one-time-code"
                  onChange={(e) => enter(e.target.value.replace(/\D/g, ""))}
                  error={
                    code.length === 6 && code !== "123456"
                      ? t("Incorrect demo code", "Mã mẫu chưa đúng")
                      : false
                  }
                />
              )}
              {soon && <Field type="email" label="Email" required />}
              <Button
                type="submit"
                disabled={
                  (two && code !== "123456") || (reset && password !== repeat)
                }
              >
                {soon
                  ? t("Notify me", "Nhận thông báo")
                  : reset
                    ? t("Set password", "Đặt mật khẩu")
                    : t("Verify", "Xác nhận")}
              </Button>
            </form>
          )
        )}
        <Link href="/login">← {t("Back to login", "Về đăng nhập")}</Link>
      </Card>
    </div>
  );
}
export default function AuthVariants({ slug }: { slug: string }) {
  const kind = slug.replace(/-v2$/, ""),
    { t } = useTheme();
  if (kind === slug) return <AuthForm kind={kind} />;
  return (
    <div className="auth-split">
      <aside>
        <div className="stack">
          <div>
            <Badge>{brand.name}</Badge>
          </div>
          <img alt="" src="/images/illustrations/man-with-laptop.png" />
          <h1>{t("Your workspace", "Không gian làm việc")}</h1>
          <p>
            {t(
              "Manage projects, customers and reports in one place.",
              "Quản lý dự án, khách hàng và báo cáo tại một nơi.",
            )}
          </p>
        </div>
      </aside>
      <AuthForm kind={kind} />
    </div>
  );
}
