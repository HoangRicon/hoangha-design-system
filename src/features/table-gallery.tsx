"use client";
import { useState, Fragment, useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Collapse,
  Checkbox,
  FormControlLabel,
} from "@mui/material";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  getPaginationRowModel,
  flexRender,
  type ColumnDef,
} from "@tanstack/react-table";
import {
  Button,
  Badge,
  Field,
  SelectField,
  Icon,
  IconButton,
  Avatar,
  Modal,
  foldText,
} from "@/ui";
import { Example } from "./library";
import { invoices, avatar } from "./data";
import { useTheme } from "@/ui/theme";
const data = [
  ...invoices,
  ...invoices.map((v, i) => ({
    ...v,
    id: v.id + 6,
    name: [
      "Minh Trần",
      "Ngọc Lê",
      "Lan Hoàng",
      "Đức Bùi",
      "Hà Phạm",
      "An Nguyễn",
    ][i],
    email: "user" + i + "@example.com",
  })),
];
type Row = (typeof data)[number];
function MTable({ mode }: { mode: string }) {
  const [open, set] = useState<number | null>(null),
    expand = mode === "Collapsible",
    sticky = mode === "Sticky header",
    total = mode === "Spanning",
    custom = mode === "Customized";
  const rows = sticky ? data : data.slice(0, 4);
  return (
    <TableContainer sx={{ maxHeight: sticky ? 263 : undefined }}>
      <Table
        size={mode === "Dense" ? "small" : "medium"}
        stickyHeader={sticky}
        aria-label={mode}
        sx={
          custom
            ? {
                "& th": { bgcolor: "primary.main", color: "white" },
                "& tbody tr:nth-of-type(even)": { background: "var(--hover)" },
              }
            : {}
        }
      >
        <TableHead>
          <TableRow>
            {expand && <TableCell />}
            <TableCell>Invoice</TableCell>
            <TableCell>Customer</TableCell>
            <TableCell>Status</TableCell>
            <TableCell align="right">Amount</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((r) => (
            <Fragment key={r.id}>
              <TableRow hover>
                {expand && (
                  <TableCell padding="checkbox">
                    <IconButton
                      aria-expanded={open === r.id}
                      label={"Details " + r.id}
                      name={open === r.id ? "chevron-up" : "chevron-down"}
                      onClick={() => set(open === r.id ? null : r.id)}
                    />
                  </TableCell>
                )}
                <TableCell>#{r.id}</TableCell>
                <TableCell>{r.name}</TableCell>
                <TableCell>
                  <Badge
                    tone={
                      r.status === "Paid"
                        ? "success"
                        : r.status === "Pending"
                          ? "warning"
                          : "danger"
                    }
                  >
                    {r.status}
                  </Badge>
                </TableCell>
                <TableCell align="right">${r.amount}</TableCell>
              </TableRow>
              {expand && (
                <TableRow>
                  <TableCell colSpan={5} sx={{ py: 0, border: 0 }}>
                    <Collapse in={open === r.id}>
                      <div className="pad">
                        #{r.id} · {r.email}
                      </div>
                    </Collapse>
                  </TableCell>
                </TableRow>
              )}
            </Fragment>
          ))}
          {total && (
            <TableRow>
              <TableCell colSpan={3}>Total</TableCell>
              <TableCell align="right">
                ${rows.reduce((a, r) => a + Number(r.amount), 0).toFixed(2)}
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
function ReactTable() {
  const { t } = useTheme(),
    [rows, save] = useState(data),
    [edit, set] = useState<Row | null>(null),
    [query, search] = useState("");
  const columns = useMemo<ColumnDef<Row>[]>(
    () => [
      {
        id: "select",
        enableHiding: false,
        enableSorting: false,
        header: ({ table }) => (
          <Checkbox
            size="small"
            checked={table.getIsAllPageRowsSelected()}
            indeterminate={table.getIsSomePageRowsSelected()}
            onChange={table.getToggleAllPageRowsSelectedHandler()}
            slotProps={{ input: { "aria-label": "Select page" } }}
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            size="small"
            checked={row.getIsSelected()}
            onChange={row.getToggleSelectedHandler()}
            slotProps={{
              input: { "aria-label": "Select " + row.original.name },
            }}
          />
        ),
      },
      { accessorKey: "id", header: "ID", enableHiding: false },
      {
        accessorKey: "name",
        header: "Customer",
        cell: ({ row }) => (
          <div className="row">
            <Avatar src={avatar(row.index)} size={32} />
            <span>{row.original.name}</span>
          </div>
        ),
      },
      { accessorKey: "email", header: "Email" },
      {
        accessorKey: "status",
        header: "Status",
        cell: ({ row }) => (
          <Badge
            tone={
              row.original.status === "Paid"
                ? "success"
                : row.original.status === "Pending"
                  ? "warning"
                  : "danger"
            }
          >
            {row.original.status}
          </Badge>
        ),
      },
      {
        id: "amount",
        accessorFn: (r) => Number(r.amount),
        header: "Amount",
        cell: ({ row }) => "$" + row.original.amount,
      },
      {
        id: "action",
        enableHiding: false,
        enableSorting: false,
        header: "",
        cell: ({ row }) => (
          <IconButton
            name="pencil"
            label={"Edit " + row.original.name}
            onClick={() => set(row.original)}
          />
        ),
      },
    ],
    [],
  );
  const table = useReactTable({
    data: rows,
    columns,
    getRowId: (r) => String(r.id),
    state: { globalFilter: query },
    onGlobalFilterChange: search,
    globalFilterFn: (row, id, term) =>
      foldText(String(row.getValue(id))).includes(foldText(term)),
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    initialState: { pagination: { pageIndex: 0, pageSize: 5 } },
  });
  const n = table.getSelectedRowModel().rows.length;
  return (
    <Example title={t("Customers", "Khách hàng")} wide>
      <div className="row wrap between">
        <Field
          label={t("Search customers", "Tìm khách hàng")}
          type="search"
          value={query}
          onChange={(e) => table.setGlobalFilter(e.target.value)}
          sx={{ maxWidth: 315 }}
          end={<Icon name="search" size={18} />}
        />
        <SelectField
          label={t("Rows", "Số hàng")}
          sx={{ maxWidth: 115 }}
          value={String(table.getState().pagination.pageSize)}
          onChange={(e) => table.setPageSize(Number(e.target.value))}
          options={["5", "10", "25"]}
        />
      </div>
      <div className="row wrap">
        {table
          .getAllLeafColumns()
          .filter((c) => c.getCanHide())
          .map((c) => (
            <FormControlLabel
              key={c.id}
              label={String(c.columnDef.header)}
              control={
                <Checkbox
                  size="small"
                  checked={c.getIsVisible()}
                  onChange={c.getToggleVisibilityHandler()}
                />
              }
            />
          ))}
      </div>
      <div className="table-wrap">
        <table>
          <thead>
            {table.getHeaderGroups().map((g) => (
              <tr key={g.id}>
                {g.headers.map((h) => {
                  const c = h.column;
                  const label = flexRender(c.columnDef.header, h.getContext());
                  return (
                    <th
                      key={h.id}
                      aria-sort={
                        c.getIsSorted() === "asc"
                          ? "ascending"
                          : c.getIsSorted() === "desc"
                            ? "descending"
                            : undefined
                      }
                    >
                      {c.getCanSort() ? (
                        <button
                          className="row"
                          onClick={c.getToggleSortingHandler()}
                        >
                          {label}
                          <Icon
                            name={
                              c.getIsSorted() === "asc"
                                ? "up-arrow-alt"
                                : c.getIsSorted() === "desc"
                                  ? "down-arrow-alt"
                                  : "sort-alt-2"
                            }
                            size={15}
                          />
                        </button>
                      ) : (
                        label
                      )}
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((r) => (
              <tr
                key={r.id}
                style={{
                  background: r.getIsSelected()
                    ? "var(--primary-soft)"
                    : undefined,
                }}
              >
                {r.getVisibleCells().map((c) => (
                  <td key={c.id}>
                    {flexRender(c.column.columnDef.cell, c.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!table.getRowModel().rows.length && (
        <p className="muted">{t("No matches", "Không có kết quả")}</p>
      )}
      <div className="row wrap between">
        <div className="row">
          {n} {t("selected", "đã chọn")}
          {n > 0 && (
            <Button variant="text" onClick={() => table.resetRowSelection()}>
              {t("Clear", "Bỏ chọn")}
            </Button>
          )}
        </div>
        <div className="row">
          <IconButton
            name="chevron-left"
            label="Previous"
            disabled={!table.getCanPreviousPage()}
            onClick={() => table.previousPage()}
          />
          {table.getState().pagination.pageIndex + 1} /{" "}
          {Math.max(1, table.getPageCount())}
          <IconButton
            name="chevron-right"
            label="Next"
            disabled={!table.getCanNextPage()}
            onClick={() => table.nextPage()}
          />
        </div>
      </div>
      <Modal
        title={t("Edit customer", "Sửa khách hàng")}
        open={!!edit}
        onOpenChange={() => set(null)}
      >
        {edit && (
          <form
            className="pad stack"
            onSubmit={(e) => {
              e.preventDefault();
              save(rows.map((r) => (r.id === edit.id ? edit : r)));
              set(null);
            }}
          >
            <Field
              required
              label="Name"
              value={edit.name}
              onChange={(e) => set({ ...edit, name: e.target.value })}
            />
            <Field
              type="email"
              required
              label="Email"
              value={edit.email}
              onChange={(e) => set({ ...edit, email: e.target.value })}
            />
            <SelectField
              label="Status"
              options={["Paid", "Pending", "Failed"]}
              value={edit.status}
              onChange={(e) => set({ ...edit, status: e.target.value })}
            />
            <Button type="submit">{t("Save", "Lưu")}</Button>
          </form>
        )}
      </Modal>
    </Example>
  );
}
export default function TableGallery({ slug }: { slug: string }) {
  return (
    <div className="examples">
      {slug === "react-table" ? (
        <ReactTable />
      ) : (
        [
          "Basic",
          "Dense",
          "Sticky header",
          "Collapsible",
          "Spanning",
          "Customized",
        ].map((mode) => (
          <Example title={mode} key={mode} wide>
            <MTable mode={mode} />
          </Example>
        ))
      )}
    </div>
  );
}
