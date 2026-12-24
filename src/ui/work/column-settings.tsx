import { useState } from "react";
import { Button, Field, Icon, IconButton, Modal } from "..";
import { useTheme } from "../theme";
import { useWorkSettings } from "./settings";

export function ColumnSettings() {
  const { t } = useTheme();
  const [open, setOpen] = useState(false);
  const title = t("Manage columns", "Quản lý cột");
  return (
    <>
      <IconButton
        name="slider-alt"
        label={title}
        onClick={() => setOpen(true)}
      />
      <Modal open={open} title={title} onOpenChange={setOpen} size="sm">
        {open && <ColumnForm close={() => setOpen(false)} />}
      </Modal>
    </>
  );
}

function ColumnForm({ close }: { close: () => void }) {
  const { t } = useTheme();
  const { columns, lanes, preferences, saveColumns } = useWorkSettings();
  const [draft, setDraft] = useState(() =>
    columns.map(({ id, label }) => ({ id, label })),
  );
  const [syncColors, setSyncColors] = useState(!!preferences.syncColors);

  function move(index: number, direction: number) {
    const next = [...draft];
    [next[index], next[index + direction]] = [
      next[index + direction],
      next[index],
    ];
    setDraft(next);
  }

  return (
    <form
      className="pad stack work-column-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (draft.some(({ label }) => !label.trim())) return;
        const names = { ...preferences.names };
        for (const { id, label } of draft) {
          if (label.trim() !== lanes[id]) names[id] = label.trim();
        }
        saveColumns({ order: draft.map(({ id }) => id), names, syncColors });
        close();
      }}
    >
      <div className="work-column-rows">
        {draft.map(({ id, label }, index) => (
          <div className="row work-column-row" key={id}>
            <Field
              label={t("Column name", "Tên cột") + " " + (index + 1)}
              value={label}
              required
              autoFocus={lanes[id] === undefined}
              maxLength={60}
              onChange={(event) =>
                setDraft(
                  draft.map((column) =>
                    column.id === id
                      ? { ...column, label: event.target.value }
                      : column,
                  ),
                )
              }
            />
            <IconButton
              name="chevron-up"
              label={
                t("Move column left", "Chuyển cột sang trái") +
                " " +
                (index + 1)
              }
              disabled={index === 0}
              onClick={() => move(index, -1)}
            />
            <IconButton
              name="chevron-down"
              label={
                t("Move column right", "Chuyển cột sang phải") +
                " " +
                (index + 1)
              }
              disabled={index === draft.length - 1}
              onClick={() => move(index, 1)}
            />
          </div>
        ))}
      </div>
      <Button
        className="work-column-add"
        variant="tonal"
        onClick={() =>
          setDraft([
            ...draft,
            { id: Math.max(...draft.map(({ id }) => id)) + 1, label: "" },
          ])
        }
      >
        <Icon name="plus" size={18} />
        {t("Add column", "Thêm cột")}
      </Button>
      <label className="row work-column-sync">
        <input
          className="native-choice"
          type="checkbox"
          checked={syncColors}
          onChange={(event) => setSyncColors(event.target.checked)}
        />
        {t(
          "Match status badges to column colors",
          "Đồng bộ màu nhãn trạng thái với màu cột",
        )}
      </label>
      <div className="row work-column-actions">
        <Button variant="text" tone="secondary" onClick={close}>
          {t("Cancel", "Hủy")}
        </Button>
        <Button
          type="submit"
          disabled={draft.some(({ label }) => !label.trim())}
        >
          {t("Save", "Lưu")}
        </Button>
      </div>
    </form>
  );
}
