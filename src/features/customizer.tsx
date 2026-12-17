"use client";
import { CSSProperties } from "react";
import { colors } from "@/config";
import { Badge, Icon, IconButton, Modal, Switch } from "@/ui";
import { Theme, defaults, useTheme } from "@/ui/theme";
function Preview({ type }: { type: string }) {
  return (
    <span className={"preview " + type}>
      <span />
      <span />
      <span />
      <span />
      <span />
    </span>
  );
}
const choices = {
  mode: [
    ["light", "Light", "Sáng", "sun"],
    ["dark", "Dark", "Tối", "moon"],
    ["system", "System", "Hệ thống", "desktop"],
  ],
  skin: [
    ["default", "Default", "Mặc định"],
    ["bordered", "Bordered", "Có viền"],
  ],
  layout: [
    ["vertical", "Vertical", "Dọc"],
    ["collapsed", "Collapsed", "Thu gọn"],
    ["horizontal", "Horizontal", "Ngang"],
  ],
  content: [
    ["compact", "Compact", "Gọn"],
    ["wide", "Wide", "Rộng"],
  ],
  direction: [
    ["ltr", "Left to right", "Trái sang phải"],
    ["rtl", "Right to left", "Phải sang trái"],
  ],
};
function Selectors({
  name,
  title,
}: {
  name: keyof typeof choices;
  title: string;
}) {
  const { theme, change, t } = useTheme();
  return (
    <div className="setting">
      <h3>{title}</h3>
      <div className="choices">
        {choices[name].map(([value, en, vi, icon]) => (
          <button
            key={value}
            aria-pressed={theme[name] === value}
            onClick={() => change({ [name]: value } as Partial<Theme>)}
          >
            <span className={"frame " + (icon ? "mode" : "")}>
              {icon ? <Icon name={icon} size={28} /> : <Preview type={value} />}
            </span>
            <small>{t(en, vi)}</small>
          </button>
        ))}
      </div>
    </div>
  );
}
export function Customizer({
  open,
  set,
}: {
  open: boolean;
  set: (v: boolean) => void;
}) {
  const { theme, change, t } = useTheme();
  return (
    <>
      <IconButton
        name="cog"
        className="gear"
        label={t("Theme Customizer", "Tùy chỉnh giao diện")}
        onClick={() => set(true)}
      />
      <Modal
        open={open}
        onOpenChange={set}
        drawer
        className="customizer"
        title={
          <>
            {t("Theme Customizer", "Tùy chỉnh giao diện")}
            <small>
              {t(
                "Customize & Preview in Real Time",
                "Xem trước thay đổi ngay lập tức",
              )}
            </small>
          </>
        }
        action={
          <IconButton
            label={t("Reset", "Đặt lại")}
            name="sync"
            onClick={() => change(defaults)}
          />
        }
      >
        <div className="pad">
          <Badge>{t("Theming", "Chủ đề")}</Badge>
          <div className="setting">
            <h3>{t("Primary Color", "Màu chủ đạo")}</h3>
            <div className="swatches">
              {colors.map((c) => (
                <button
                  key={c}
                  aria-label={c}
                  aria-pressed={c === theme.color}
                  onClick={() => change({ color: c })}
                >
                  <span style={{ background: c }} />
                </button>
              ))}
              <label aria-label="Custom color">
                <Icon name="color-fill" size={20} />
                <input
                  type="color"
                  value={theme.color}
                  onChange={(e) => change({ color: e.target.value })}
                />
              </label>
            </div>
          </div>
          <Selectors name="mode" title={t("Mode", "Chế độ")} />
          <Selectors name="skin" title={t("Skins", "Kiểu thẻ")} />
          <div className="row between semi">
            <h3>{t("Semi Dark Menu", "Thanh bên tối")}</h3>
            <Switch
              label="Semi Dark Menu"
              checked={theme.semiDark}
              onCheckedChange={(semiDark) => change({ semiDark })}
            />
          </div>
        </div>
        <hr />
        <div className="pad">
          <Badge>{t("Layout", "Bố cục")}</Badge>
          <Selectors name="layout" title={t("Layout", "Bố cục")} />
          <Selectors name="content" title={t("Content", "Nội dung")} />
          <Selectors
            name="direction"
            title={t("Direction", "Hướng hiển thị")}
          />
          <div className="row between semi">
            <h3>{t("Higher contrast", "Tăng tương phản")}</h3>
            <Switch
              label="Higher contrast"
              checked={theme.contrast}
              onCheckedChange={(contrast) => change({ contrast })}
            />
          </div>
          <a
            className="btn solid"
            href={
              "data:application/json;charset=utf-8," +
              encodeURIComponent(JSON.stringify(theme, null, 2))
            }
            download="theme.json"
          >
            {t("Export theme", "Xuất giao diện")}
          </a>
        </div>
      </Modal>
    </>
  );
}
