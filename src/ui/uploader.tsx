"use client";
import { useState } from "react";
import { useDropzone, type Accept } from "react-dropzone";
import { useInteractive } from "./use-interactive";
import { useTheme } from "./theme";
import { Icon, IconButton, Button } from "./actions";
export function FileUploader({
  multiple = true,
  accept,
  maxFiles = 5,
  maxSize = 10 * 1024 * 1024,
  onFilesChange,
}: {
  multiple?: boolean;
  accept?: Accept;
  maxFiles?: number;
  maxSize?: number;
  onFilesChange?: (files: File[]) => void;
}) {
  const interactive = useInteractive();
  const { t } = useTheme(),
    [files, set] = useState<File[]>([]),
    [notice, notify] = useState("");
  function update(list: File[]) {
    set(list);
    onFilesChange?.(list);
  }
  const { getRootProps, getInputProps, isDragActive, isDragReject } =
    useDropzone({
      disabled: !interactive,
      multiple,
      accept,
      maxFiles: multiple ? maxFiles : 1,
      maxSize,
      onDrop(accepted, rejected) {
        const list = multiple
          ? [...files, ...accepted]
          : accepted.length
            ? accepted
            : files;
        if (list.length > maxFiles) {
          notify(t("Too many files", "Vượt giới hạn tệp"));
          return;
        }
        notify(
          rejected.length
            ? t(
                "Check file type, size and count",
                "Kiểm tra định dạng, kích thước và số lượng tệp",
              )
            : "",
        );
        if (accepted.length) update(list);
      },
    });
  return (
    <div className="stack">
      <div
        {...getRootProps({
          className:
            "drop-target " +
            (isDragActive ? "dragging " : "") +
            (isDragReject ? "reject" : ""),
          role: "button",
          "aria-busy": !interactive,
          "aria-disabled": !interactive,
          "aria-label": t("Choose files", "Chọn tệp"),
        })}
      >
        {interactive && <input {...getInputProps()} />}
        <Icon name="cloud-upload" size={40} />
        <h3>
          {t(
            "Drop files here or click to browse",
            "Thả tệp vào đây hoặc bấm để chọn",
          )}
        </h3>
        <small>
          {multiple ? maxFiles : 1} {t("file(s)", "tệp")} · {maxSize / 1048576}{" "}
          MB {accept ? "· " + Object.values(accept).flat().join(", ") : ""}
        </small>
      </div>
      {notice && (
        <p role="alert" className="danger">
          {notice}
        </p>
      )}
      {files.map((f, i) => (
        <div className="row" key={f.name + i}>
          <Icon name={f.type.startsWith("image/") ? "image" : "file"} />
          <span className="grow truncate">{f.name}</span>
          <small>{Math.max(1, Math.round(f.size / 1024))} KB</small>
          <IconButton
            name="x"
            label={t("Remove ", "Xóa ") + f.name}
            onClick={() => update(files.filter((_, j) => i !== j))}
          />
        </div>
      ))}
      {files.length > 0 && (
        <div className="row wrap between">
          <small className="muted">
            {t("Local preview", "Xem trước cục bộ")}
          </small>
          <Button
            variant="outline"
            tone="danger"
            onClick={() => {
              update([]);
              notify("");
            }}
          >
            {t("Clear", "Bỏ chọn")}
          </Button>
        </div>
      )}
    </div>
  );
}
