"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  Button,
  Card,
  Field,
  Icon,
  IconButton,
  Modal,
  SelectField,
  Switch,
  ComboBox,
  foldText,
} from "@/ui";
import { FileUploader } from "@/ui/uploader";
import { useTheme } from "@/ui/theme";
export type Product = {
  id?: string;
  name: string;
  brand: string;
  category: string;
  price: string;
  icon: string;
  sku?: string;
  description?: string;
  tax?: boolean;
  available?: boolean;
  status?: string;
  collection?: string;
};
type Props = {
  groups: string[];
  addGroup: (value: string) => void;
  save: (v: Product) => void;
  item?: Product;
  cancel?: () => void;
};
export function ProductEditor({ groups, addGroup, save, item, cancel }: Props) {
  const { t } = useTheme(),
    [group, select] = useState(item?.category ?? ""),
    [category, show] = useState(false),
    [name, rename] = useState("");
  const [stock, setStock] = useState(item?.available ?? true),
    [status, setStatus] = useState(item?.status ?? "Published");
  const [file, attach] = useState<File>(),
    [preview, url] = useState("");
  useEffect(() => {
    if (!file) {
      url("");
      return;
    }
    const src = URL.createObjectURL(file);
    url(src);
    return () => URL.revokeObjectURL(src);
  }, [file]);
  const exists = groups.some((g) => foldText(g) === foldText(name));
  return (
    <>
      <form
        className="product-editor"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const text = (key: string) => String(data.get(key) ?? "").trim();
          const draft =
            (e.nativeEvent as SubmitEvent).submitter?.getAttribute("value") ===
            "draft";
          const title = e.currentTarget.elements.namedItem(
            "name",
          ) as HTMLInputElement;
          if (!text("name")) {
            title.setCustomValidity(
              t("Enter a product name", "Nhập tên sản phẩm"),
            );
            title.reportValidity();
            return;
          }
          save({
            id: item?.id ?? crypto.randomUUID(),
            name: text("name"),
            brand: text("brand"),
            sku: text("sku"),
            description: text("description"),
            price: text("price"),
            category: group,
            collection: text("collection"),
            tax: data.has("tax"),
            available: stock,
            status: draft ? "Draft" : status,
            icon: item?.icon ?? "package",
          });
        }}
      >
        <div className="product-heading row wrap between">
          <h1>
            {item
              ? t("Edit product", "Sửa sản phẩm")
              : t("Add a new product", "Thêm sản phẩm mới")}
          </h1>
          <div className="row wrap">
            {cancel ? (
              <Button tone="secondary" variant="tonal" onClick={cancel}>
                {t("Cancel", "Hủy")}
              </Button>
            ) : (
              <Link
                className="btn tonal"
                data-tone="secondary"
                href="/products"
              >
                {t("Discard", "Hủy")}
              </Link>
            )}
            <Button variant="tonal" type="submit" value="draft" formNoValidate>
              {t("Save draft", "Lưu nháp")}
            </Button>
            <Button type="submit" value="save">
              <Icon name="check" size={18} />
              {t("Save product", "Lưu sản phẩm")}
            </Button>
          </div>
        </div>
        <div className="product-layout">
          <div className="product-stack">
            <Card className="pad product-stack">
              <h2>{t("Product information", "Thông tin sản phẩm")}</h2>
              <Field
                label={t("Name", "Tên sản phẩm")}
                required
                name="name"
                onChange={(e) => e.target.setCustomValidity("")}
                defaultValue={item?.name ?? ""}
              />
              <div className="product-pair">
                <Field
                  label={t("Brand", "Thương hiệu")}
                  name="brand"
                  defaultValue={item?.brand ?? ""}
                  required
                />
                <Field label="SKU" name="sku" defaultValue={item?.sku ?? ""} />
              </div>
              <Field
                label={t("Description", "Mô tả")}
                name="description"
                defaultValue={item?.description ?? ""}
                multiline
                minRows={4}
              />
            </Card>
            <Card className="pad product-stack">
              <h2>{t("Product image", "Hình ảnh sản phẩm")}</h2>
              {preview && (
                <img
                  className="catalog-preview"
                  alt={file?.name ?? ""}
                  src={preview}
                />
              )}
              <FileUploader
                multiple={false}
                accept={{ "image/jpeg": [".jpg"], "image/png": [".png"] }}
                onFilesChange={(files) => attach(files[0])}
              />
              <small className="muted">
                {t(
                  "Image preview only. Product details are saved locally.",
                  "Ảnh chỉ để xem trước. Thông tin sản phẩm được lưu trên máy.",
                )}
              </small>
            </Card>
          </div>
          <div className="product-stack">
            <Card className="pad product-stack">
              <h2>{t("Pricing", "Giá bán")}</h2>
              <Field
                label={t("Price", "Giá")}
                start="$"
                name="price"
                required
                type="number"
                min={0}
                step=".01"
                defaultValue={item?.price ?? ""}
              />
              <label className="row">
                <input
                  name="tax"
                  className="native-choice"
                  type="checkbox"
                  defaultChecked={item?.tax ?? true}
                />
                {t("Charge tax on this product", "Áp dụng thuế cho sản phẩm")}
              </label>
              <hr />
              <div className="row between">
                {t("In stock", "Còn hàng")}
                <Switch
                  label={t("In stock", "Còn hàng")}
                  checked={stock}
                  onCheckedChange={setStock}
                />
              </div>
            </Card>
            <Card className="pad product-stack">
              <h2>{t("Organize", "Phân loại")}</h2>
              <div className="row">
                <SelectField
                  label={t("Category", "Danh mục")}
                  options={groups}
                  value={group}
                  required
                  onChange={(e) => select(e.target.value)}
                />
                <IconButton
                  className="add-category"
                  label={t("Add category", "Thêm danh mục")}
                  name="plus"
                  onClick={() => show(true)}
                />
              </div>
              <ComboBox<string, false, true>
                freeSolo
                options={["New arrivals", "Bestsellers", "Seasonal"]}
                name="collection"
                defaultValue={item?.collection || null}
                label={t("Collection", "Bộ sưu tập")}
              />
              <SelectField
                label={t("Status", "Trạng thái")}
                options={[
                  { value: "Published", label: t("Published", "Đã đăng") },
                  { value: "Draft", label: t("Draft", "Bản nháp") },
                  { value: "Archived", label: t("Archived", "Lưu trữ") },
                ]}
                value={status}
                onChange={(e) => setStatus(e.target.value)}
              />
            </Card>
          </div>
        </div>
      </form>
      <Modal
        title={t("New category", "Danh mục mới")}
        open={category}
        onOpenChange={show}
      >
        <form
          className="pad stack"
          onSubmit={(e) => {
            e.preventDefault();
            if (!name.trim() || exists) return;
            addGroup(name.trim());
            select(name.trim());
            rename("");
            show(false);
          }}
        >
          <Field
            autoFocus
            required
            label={t("Category name", "Tên danh mục")}
            error={exists && t("Already exists", "Đã tồn tại")}
            value={name}
            onChange={(e) => rename(e.target.value)}
          />
          <Button type="submit" disabled={!name.trim() || exists}>
            {t("Add", "Thêm")}
          </Button>
        </form>
      </Modal>
    </>
  );
}
