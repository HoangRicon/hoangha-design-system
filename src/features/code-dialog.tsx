"use client";
import { useState } from "react";
import { Button, Icon, Modal, useToast } from "@/ui";
import { useTheme } from "@/ui/theme";
export function CodeDialog({
  open,
  set,
  code: source,
}: {
  open: boolean;
  set: (open: boolean) => void;
  code: string;
}) {
  const { t } = useTheme(),
    toast = useToast();
  const [installed, choose] = useState(true);
  const code = installed ? source.replaceAll('"@/ui', '"@hoangha/ui') : source;
  return (
    <Modal
      open={open}
      onOpenChange={set}
      title="React · TypeScript"
      className="code-dialog"
    >
      <div className="stack pad">
        {source.includes('"@/ui') && (
          <div className="row wrap">
            <div
              className="segmented"
              role="group"
              aria-label={t("Import path", "Đường dẫn import")}
            >
              <button
                aria-pressed={installed}
                type="button"
                onClick={() => choose(true)}
              >
                @hoangha/ui
              </button>
              <button
                aria-pressed={!installed}
                type="button"
                onClick={() => choose(false)}
              >
                @/ui
              </button>
            </div>
          </div>
        )}
        <pre dir="ltr">{code}</pre>
        <Button
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(code);
              toast(t("Copied", "Đã sao chép"));
            } catch {
              toast(
                t(
                  "Select and copy the code above",
                  "Chọn và sao chép đoạn mã bên trên",
                ),
              );
            }
          }}
        >
          <Icon name="copy" size={18} />
          {t("Copy code", "Sao chép mã")}
        </Button>
      </div>
    </Modal>
  );
}
