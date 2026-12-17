"use client";
import { Card, CardHeader, useToast } from "@/ui";
import { useTheme } from "@/ui/theme";
import { useTheme as useMaterial } from "@mui/material/styles";
import { Example } from "./library";
const levels = [8, 16, 24, 32, 38];
const channels = (hex: string) =>
  [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const shade = (hex: string, level: number) =>
  (
    "#" +
    channels(hex)
      .map((n) =>
        Math.round(level === 0 ? n * 0.8 + 51 : level === 1 ? n : n * 0.9)
          .toString(16)
          .padStart(2, "0"),
      )
      .join("")
  ).toUpperCase();
export default function Foundation({ slug }: { slug: string }) {
  const { theme, t } = useTheme(),
    mui = useMaterial(),
    toast = useToast();
  const palette = {
    Primary: theme.color,
    Secondary: "#8592a3",
    Error: "#ff3e1d",
    Warning: "#ffab00",
    Info: "#03c3ec",
    Success: "#71dd37",
  };
  async function copy(v: string) {
    try {
      await navigator.clipboard.writeText(v);
      toast(t("Copied ", "Đã sao chép ") + v);
    } catch {
      toast(v);
    }
  }
  if (slug === "shadows")
    return (
      <div className="examples">
        <Example wide title={t("System elevations", "Cấp độ đổ bóng")}>
          <div className="shadow-grid">
            {mui.shadows.slice(1).map((shadow, i) => (
              <button
                key={i}
                style={{ boxShadow: shadow }}
                onClick={() => copy(shadow)}
              >
                Z{i + 1}
              </button>
            ))}
          </div>
        </Example>
        <Example wide title={t("Semantic shadows", "Bóng theo thành phần")}>
          <div className="shadow-grid">
            {["card-shadow", "floating"].map((name) => (
              <button
                key={name}
                style={{ boxShadow: "var(--" + name + ")" }}
                onClick={() => copy("var(--" + name + ")")}
              >
                {name}
              </button>
            ))}
            {Object.entries(palette).map(([name, hex]) => {
              const shadow = "0 4px 12px " + hex + "55";
              return (
                <button
                  style={{ boxShadow: shadow }}
                  key={name}
                  onClick={() => copy(shadow)}
                >
                  {name}
                </button>
              );
            })}
          </div>
        </Example>
      </div>
    );
  return (
    <div className="palette-grid">
      {[false, true].flatMap((opacity) =>
        Object.entries(palette).map(([name, hex]) => (
          <Card key={name + opacity}>
            <CardHeader title={name + (opacity ? " · Opacity" : "")} />
            <div className="palette-shades">
              {opacity
                ? levels.map((level) => {
                    const css =
                      "rgba(" +
                      channels(hex).join(", ") +
                      ", " +
                      level / 100 +
                      ")";
                    return (
                      <button
                        className="row between wrap"
                        key={level}
                        style={{ background: css }}
                        onClick={() => copy(css)}
                      >
                        <b>{level}%</b>
                        <small>{css}</small>
                      </button>
                    );
                  })
                : ["Light", "Main", "Dark"].map((label, i) => {
                    const color = shade(hex, i);
                    const [r, g, b] = channels(color);
                    return (
                      <button
                        onClick={() => copy(color)}
                        key={label}
                        style={{
                          background: color,
                          color:
                            r * 0.299 + g * 0.587 + b * 0.114 > 157
                              ? "#101a23"
                              : "#fff",
                        }}
                      >
                        {label}
                        <span className="row between wrap">
                          <span>{color}</span>
                          <span>
                            rgb({r}, {g}, {b})
                          </span>
                        </span>
                      </button>
                    );
                  })}
            </div>
          </Card>
        )),
      )}
      <div className="wide">
        <Example title={t("Interface tokens", "Màu theo vai trò")}>
          <div className="token-list">
            {[
              "heading",
              "text",
              "muted",
              "subtle",
              "border",
              "surface",
              "background",
              "primary-soft",
            ].map((s) => (
              <button
                key={s}
                className="row"
                onClick={() => copy("var(--" + s + ")")}
              >
                <span style={{ background: "var(--" + s + ")" }} />
                --{s}
              </button>
            ))}
          </div>
        </Example>
      </div>
    </div>
  );
}
