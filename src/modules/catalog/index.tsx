"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  Field,
  ComboBox,
  Card,
  CardHeader,
  Button,
  IconButton,
  Tile,
  Badge,
  foldText,
  tones,
  useToast,
} from "@/ui";
import { DataGrid } from "@/ui/data-grid";
import { useStored, useTheme } from "@/ui/theme";
import { sales } from "@/features/data";
import { ProductEditor, type Product } from "./product-editor";
const categories = ["Mobile", "Wearables", "Computers", "Audio", "Accessories"];
const products = sales.map(([name, brand, price, icon], i) => ({
  name,
  brand,
  price: price.replace(/[$,]/g, ""),
  icon,
  category: categories[[0, 1, 2, 0, 3][i]],
}));
export default function Products({ slug }: { slug: string }) {
  const { t } = useTheme(),
    toast = useToast(),
    router = useRouter();
  const [items, save] = useStored<Product[]>("catalog", products),
    [groups, setGroups] = useStored("categories", categories),
    [q, search] = useState(""),
    [group, filter] = useState(""),
    [name, rename] = useState("");
  const [editing, edit] = useState<Product | null>(null);
  if (slug === "categories")
    return (
      <div className="examples">
        <Card>
          <CardHeader title={t("Categories", "Danh mục")} />
          <div className="pad stack">
            {groups.map((g, i) => (
              <div key={g} className="row">
                <Tile icon="category" tone={tones[i % 6]} />
                <h3 className="grow">{g}</h3>
                <Badge>{items.filter((p) => p.category === g).length}</Badge>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <CardHeader title={t("Add category", "Thêm danh mục")} />
          <div className="pad stack">
            <form
              className="stack"
              onSubmit={(e) => {
                e.preventDefault();
                if (
                  !name.trim() ||
                  groups.some((g) => foldText(g) === foldText(name))
                )
                  return;
                setGroups([...groups, name.trim()]);
                rename("");
              }}
            >
              <Field
                required
                label={t("Category name", "Tên danh mục")}
                value={name}
                onChange={(e) => rename(e.target.value)}
              />
              <Button
                type="submit"
                disabled={
                  !name.trim() ||
                  groups.some((g) => foldText(g) === foldText(name))
                }
              >
                {t("Add", "Thêm")}
              </Button>
            </form>
          </div>
        </Card>
      </div>
    );
  if (slug === "add-product" || editing)
    return (
      <ProductEditor
        item={editing ?? undefined}
        groups={groups}
        addGroup={(group) => setGroups([...groups, group])}
        cancel={editing ? () => edit(null) : undefined}
        save={(product) => {
          save(
            editing
              ? items.map((v) => (v === editing ? product : v))
              : [product, ...items],
          );
          toast(t("Product saved", "Đã lưu sản phẩm"));
          if (editing) edit(null);
          else router.push("/products");
        }}
      />
    );
  const visible = items.filter(
    (v) =>
      (!group || v.category === group) &&
      foldText([v.name, v.brand, v.sku].join(" ")).includes(foldText(q)),
  );
  return (
    <>
      <div className="page-title row between wrap">
        <h1>{t("Products", "Sản phẩm")}</h1>
      </div>
      <Card>
        <div className="row wrap pad">
          <Field
            label={t("Search products", "Tìm sản phẩm")}
            type="search"
            sx={{ maxWidth: 320 }}
            value={q}
            onChange={(e) => search(e.target.value)}
          />
          <ComboBox
            options={groups}
            label={t("Category", "Danh mục")}
            value={group || null}
            onChange={(_, value) => filter(value ?? "")}
            sx={{ maxWidth: 260 }}
          />
          <div className="grow" />
          <Link className="btn solid" href="/add-product">
            + {t("Add product", "Thêm sản phẩm")}
          </Link>
        </div>
        <DataGrid
          label={t("Products", "Sản phẩm")}
          rows={visible}
          idOf={(v) => v.id ?? String(items.indexOf(v))}
          columns={[
            {
              id: "name",
              title: t("Product", "Sản phẩm"),
              value: (v) => v.name,
              render: (v) => (
                <div className="row">
                  <Tile tone={tones[items.indexOf(v) % 6]} icon={v.icon} />
                  <div>
                    <button
                      type="button"
                      className="grid-title"
                      onClick={() => edit(v)}
                    >
                      {v.name}
                    </button>
                    <small className="muted">{v.sku || v.brand}</small>
                  </div>
                </div>
              ),
            },
            {
              id: "brand",
              title: t("Brand", "Thương hiệu"),
              value: (v) => v.brand,
            },
            {
              id: "category",
              title: t("Category", "Danh mục"),
              value: (v) => v.category,
            },
            {
              id: "stock",
              title: t("Stock", "Tồn kho"),
              value: (v) =>
                v.available === false
                  ? t("Sold out", "Hết hàng")
                  : t("In stock", "Còn hàng"),
            },
            {
              id: "price",
              title: t("Price", "Giá bán"),
              numeric: true,
              value: (v) => (v.price ? Number(v.price) : ""),
              render: (v) =>
                !v.price
                  ? "—"
                  : "$" +
                    Number(v.price).toLocaleString("en-US", {
                      minimumFractionDigits: 2,
                    }),
            },
            {
              id: "status",
              title: t("Status", "Trạng thái"),
              value: (v) => v.status ?? "Published",
              render: (v) => (
                <Badge
                  tone={
                    v.status === "Draft"
                      ? "warning"
                      : v.status === "Archived"
                        ? "secondary"
                        : "success"
                  }
                >
                  {v.status === "Draft"
                    ? t("Draft", "Bản nháp")
                    : v.status === "Archived"
                      ? t("Archived", "Lưu trữ")
                      : t("Published", "Đã đăng")}
                </Badge>
              ),
            },
          ]}
          actions={(v) => (
            <IconButton
              label={t("Edit ", "Sửa ") + v.name}
              name="edit"
              onClick={() => edit(v)}
            />
          )}
          emptyAction={
            <Button
              variant="text"
              onClick={() => {
                search("");
                filter("");
              }}
            >
              {t("Clear filters", "Xóa bộ lọc")}
            </Button>
          }
        />
      </Card>
    </>
  );
}
