"use client";
import { useState, type ReactNode } from "react";
import {
  flexRender,
  getCoreRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
  type ColumnDef,
  type SortingState,
} from "@tanstack/react-table";
import { Checkbox } from "@mui/material";
import { Button, Icon, IconButton } from "../actions";
import { Menu, Popover } from "../overlays";
import { useTheme } from "../theme";
import { useDefaults } from "../foundation/defaults";
import { downloadCsv } from "./csv";
export type GridColumn<T> = {
  id: string;
  title: string;
  value: (row: T) => string | number;
  render?: (row: T) => ReactNode;
  exportFields?: { title: string; value: (row: T) => string | number }[];
  sortable?: boolean;
  numeric?: boolean;
};
export type DataGridProps<T> = {
  rows: T[];
  columns: GridColumn<T>[];
  idOf: (item: T) => string;
  label: string;
  actions?: (item: T) => ReactNode;
  bulk?: (selected: T[], clear: () => void) => ReactNode;
  pageSize?: number;
  pageSizes?: readonly number[];
  defaultDensity?: "compact" | "standard";
  exportable?: boolean;
  columnChooser?: boolean;
  emptyAction?: ReactNode;
};
export function DataGrid<T>({
  rows,
  columns,
  idOf,
  label,
  actions,
  bulk,
  pageSize,
  pageSizes,
  defaultDensity,
  exportable = true,
  columnChooser = true,
  emptyAction,
}: DataGridProps<T>) {
  const defaults = useDefaults();
  pageSize ??= defaults.pageSize;
  pageSizes ??= defaults.pageSizes;
  const { t } = useTheme();
  const [sorting, setSort] = useState<SortingState>([]),
    [dense, density] = useState(
      (defaultDensity ?? defaults.gridDensity) === "compact",
    );
  const defs: ColumnDef<T>[] = columns.map((col, i) => ({
    id: col.id,
    header: col.title,
    accessorFn: col.value,
    enableHiding: i > 0,
    enableSorting: col.sortable !== false,
    cell: ({ row }) =>
      col.render ? col.render(row.original) : String(col.value(row.original)),
  }));
  const table = useReactTable({
    data: rows,
    columns: defs,
    getRowId: idOf,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageSize, pageIndex: 0 } },
    state: { sorting },
    onSortingChange: setSort,
  });
  const selected = table.getSelectedRowModel().rows.map((row) => row.original);
  const visible = columns.filter((col) =>
    table.getColumn(col.id)?.getIsVisible(),
  );
  const { pageIndex, pageSize: size } = table.getState().pagination;
  const clear = () => table.resetRowSelection();
  return (
    <div className={"ds-grid" + (dense ? " is-compact" : "")}>
      <div className="grid-tools row wrap between">
        <div className="row">
          {selected.length ? (
            <>
              <button type="button" className="row primary" onClick={clear}>
                <Icon name="x" size={17} />
                {selected.length} {t("selected", "đã chọn")}
              </button>
              {bulk?.(selected, clear)}
            </>
          ) : (
            <>
              <Menu
                trigger={
                  <button type="button" className="count-select">
                    {size}
                    <Icon name="chevron-down" size={17} />
                  </button>
                }
                items={Array.from(
                  new Set([
                    pageSize,
                    ...pageSizes.filter((n) => Number.isInteger(n) && n > 0),
                  ]),
                ).map((n) => ({
                  label: String(n),
                  active: size === n,
                  action: () => table.setPageSize(n),
                }))}
              />
              <span className="muted small">
                {t("rows per page", "dòng mỗi trang")}
              </span>
            </>
          )}
        </div>
        <div className="row wrap grid-buttons">
          <IconButton
            name={dense ? "expand-vertical" : "collapse-vertical"}
            label={t("Compact rows", "Hàng thu gọn")}
            aria-pressed={dense}
            onClick={() => density(!dense)}
          />
          {columnChooser && (
            <Popover
              trigger={
                <Button variant="text" tone="secondary">
                  <Icon name="columns" size={18} />
                  {t("Columns", "Cột")}
                </Button>
              }
            >
              <div className="grid-options">
                {columns.map((col) => {
                  const c = table.getColumn(col.id)!;
                  return (
                    <label key={col.id} className="row">
                      <input
                        className="native-choice"
                        type="checkbox"
                        disabled={!c.getCanHide()}
                        checked={c.getIsVisible()}
                        onChange={c.getToggleVisibilityHandler()}
                      />
                      {col.title}
                    </label>
                  );
                })}
              </div>
            </Popover>
          )}
          {exportable && (
            <Button
              variant="tonal"
              tone="secondary"
              disabled={!rows.length}
              onClick={() => {
                const data = table
                  .getSortedRowModel()
                  .rows.filter(
                    (row) => !selected.length || row.getIsSelected(),
                  );
                const fields = visible.flatMap(
                  (column) => column.exportFields ?? [column],
                );
                downloadCsv(label, [
                  fields.map((c) => c.title),
                  ...data.map((row) =>
                    fields.map((col) => col.value(row.original)),
                  ),
                ]);
              }}
            >
              <Icon name="export" size={17} />
              {t("Export", "Xuất CSV")}
            </Button>
          )}
        </div>
      </div>
      <div className="table-wrap scroll-area">
        <table aria-label={label}>
          <thead>
            <tr>
              <th className="grid-checkbox">
                <Checkbox
                  size="small"
                  disabled={!rows.length}
                  checked={table.getIsAllPageRowsSelected()}
                  indeterminate={table.getIsSomePageRowsSelected()}
                  onChange={table.getToggleAllPageRowsSelectedHandler()}
                  slotProps={{
                    input: { "aria-label": t("Select page", "Chọn cả trang") },
                  }}
                />
              </th>
              {table.getHeaderGroups()[0].headers.map((h) => (
                <th
                  key={h.id}
                  aria-sort={
                    h.column.getIsSorted() === "asc"
                      ? "ascending"
                      : h.column.getIsSorted() === "desc"
                        ? "descending"
                        : "none"
                  }
                >
                  <button
                    type="button"
                    onClick={h.column.getToggleSortingHandler()}
                  >
                    {flexRender(h.column.columnDef.header, h.getContext())}
                    {h.column.getCanSort() && (
                      <Icon
                        name={
                          h.column.getIsSorted() === "desc"
                            ? "down-arrow-alt"
                            : h.column.getIsSorted() === "asc"
                              ? "up-arrow-alt"
                              : "sort-alt-2"
                        }
                        size={15}
                      />
                    )}
                  </button>
                </th>
              ))}
              {actions && <th>{t("Actions", "Thao tác")}</th>}
            </tr>
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} data-selected={row.getIsSelected()}>
                <td className="grid-checkbox">
                  <Checkbox
                    size="small"
                    checked={row.getIsSelected()}
                    onChange={row.getToggleSelectedHandler()}
                    slotProps={{
                      input: {
                        "aria-label":
                          t("Select ", "Chọn ") +
                          columns[0].value(row.original),
                      },
                    }}
                  />
                </td>
                {row.getVisibleCells().map((cell, i) => (
                  <td
                    key={cell.id}
                    className={visible[i].numeric ? "grid-number" : ""}
                  >
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
                {actions && (
                  <td>
                    <div className="row grid-actions">
                      {actions(row.original)}
                    </div>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!rows.length && (
        <div className="grid-empty stack">
          <Icon name="search-alt" size={36} />
          <h3>{t("No matching records", "Không có kết quả phù hợp")}</h3>
          {emptyAction}
        </div>
      )}
      <div className="grid-footer row wrap between">
        <span className="muted small">
          {rows.length ? pageIndex * size + 1 : 0}–
          {Math.min(rows.length, (pageIndex + 1) * size)} {t("of", "trên")}{" "}
          {rows.length}
        </span>
        <div className="row grid-pages">
          <IconButton
            label={t("Previous page", "Trang trước")}
            name="chevron-left"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          />
          {Array.from(
            { length: Math.min(5, table.getPageCount()) },
            (_, i) =>
              Math.max(0, Math.min(pageIndex - 2, table.getPageCount() - 5)) +
              i,
          ).map((i) => (
            <button
              key={i}
              type="button"
              aria-current={pageIndex === i ? "page" : undefined}
              onClick={() => table.setPageIndex(i)}
            >
              {i + 1}
            </button>
          ))}
          <IconButton
            label={t("Next page", "Trang sau")}
            name="chevron-right"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          />
        </div>
      </div>
    </div>
  );
}
