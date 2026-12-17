"use client";
import { useEffect, useState } from "react";
import {
  Checkbox,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormGroup,
  Switch,
  Slider,
  Chip,
  ListSubheader,
  MenuItem,
  FormControl,
  FormHelperText,
} from "@mui/material";
import {
  Field,
  ComboBox,
  SelectField,
  PasswordField,
  Button,
  Icon,
  Avatar,
  Modal,
  foldText,
} from "@/ui";
import { useTheme } from "@/ui/theme";
import { Example } from "./library";
import { cities, variants, FieldPlayground } from "./field-playground";
import { members, avatar } from "./data";
const colors = [
  "primary",
  "secondary",
  "success",
  "error",
  "warning",
  "info",
] as const;
const roles = ["Admin", "Editor", "Author", "Viewer"];
const tech = [
  "React",
  "Next.js",
  "Angular",
  "Vue",
  "Svelte",
  "TypeScript",
  "JavaScript",
  "Python",
  "Go",
];
const teams = [
  "Design · Linh",
  "Design · Hà",
  "Engineering · An",
  "Engineering · Nam",
  "Sales · Chi",
  "Sales · Trâm",
];
const countries = [
  "Việt Nam",
  "Australia",
  "Canada",
  "France",
  "Germany",
  "India",
  "Japan",
  "United States",
];
function TextExamples() {
  const { t } = useTheme(),
    [name, set] = useState("Alex Morgan"),
    [email, mail] = useState(""),
    [touched, touch] = useState(false),
    [q, search] = useState("");
  const invalid = touched && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email);
  return (
    <>
      <div className="wide">
        <FieldPlayground />
      </div>
      <Example title={t("Input states", "Trạng thái nhập")}>
        <div className="control-grid">
          <Field label={t("Required", "Bắt buộc")} required />
          <Field
            label={t("Read only", "Chỉ đọc")}
            defaultValue="INV-0852"
            readOnly
          />
          <Field
            label={t("Disabled", "Vô hiệu hóa")}
            defaultValue="Alex"
            disabled
          />
          <PasswordField
            label={t("Password", "Mật khẩu")}
            autoComplete="new-password"
          />
        </div>
        <Field
          label="Email"
          type="email"
          value={email}
          onBlur={() => touch(true)}
          onChange={(e) => mail(e.target.value)}
          error={
            invalid
              ? t("Enter a valid email address", "Nhập đúng địa chỉ email")
              : undefined
          }
          helperText={t("Validation on blur", "Kiểm tra khi rời ô")}
        />
      </Example>
      <Example title={t("Icons & adornments", "Biểu tượng và đơn vị")}>
        <Field
          type="search"
          label={t("Search", "Tìm kiếm")}
          start={<Icon name="search" size={19} />}
          value={q}
          onChange={(e) => search(e.target.value)}
          end={
            q ? (
              <button aria-label={t("Clear", "Xóa")} onClick={() => search("")}>
                <Icon name="x" size={18} />
              </button>
            ) : null
          }
        />
        <div className="control-grid">
          <Field
            label={t("Price", "Đơn giá")}
            start="$"
            type="number"
            min={0}
          />
          <Field
            label={t("Weight", "Khối lượng")}
            end="kg"
            type="number"
            min={0}
          />
        </div>
        <Field
          label={t("Website", "Trang web")}
          start="https://"
          end={<Icon name="link-external" size={18} />}
        />
      </Example>
      <Example title={t("Variants", "Kiểu hiển thị")}>
        {variants.map((v) => (
          <Field key={v} label={v[0].toUpperCase() + v.slice(1)} variant={v} />
        ))}
      </Example>
      <Example title={t("Sizes & helper text", "Kích thước và gợi ý")}>
        <Field
          label={t("Small", "Gọn")}
          helperText={t("Default size", "Kích thước mặc định")}
        />
        <Field label={t("Medium", "Vừa")} size="medium" />
        <Field
          label={t("Reference", "Mã tham chiếu")}
          defaultValue="12"
          error={t("Use at least 4 digits", "Nhập tối thiểu 4 chữ số")}
        />
      </Example>
      <Example title={t("Controlled & uncontrolled", "Điều khiển giá trị")}>
        <Field
          label="Controlled"
          value={name}
          onChange={(e) => set(e.target.value)}
        />
        <Field label="Uncontrolled" defaultValue="Alex Morgan" />
        <small>
          {t("Current value", "Giá trị hiện tại")} · {name}
        </small>
      </Example>
      <Example title={t("Colors", "Màu sắc")}>
        <div className="control-grid">
          {colors.map((c) => (
            <Field
              key={c}
              label={c}
              color={c}
              defaultValue="Public Sans"
              focused
            />
          ))}
        </div>
      </Example>
      <Example wide title={t("Native input types", "Kiểu dữ liệu HTML")}>
        <div className="control-grid triple">
          {["date", "time", "datetime-local", "number", "url", "tel"].map(
            (type) => (
              <Field type={type} label={type} key={type} />
            ),
          )}
        </div>
      </Example>
    </>
  );
}
function Groups() {
  return (
    <>
      <Example title="Prefix & suffix">
        <Field label="Username" start="@" />
        <Field label="Domain" start="https://" end=".com" />
        <Field label="Budget" start="$" end="USD" min={0} type="number" />
      </Example>
      <Example title="Actions">
        <PasswordField label="Password" />
        <Field label="Phone" start={<Icon name="phone" />} type="tel" />
        <Field label="Recipient" end={<Icon name="envelope" />} />
      </Example>
      <Example title="Connected controls" wide>
        <div className="control-grid">
          <div className="joined">
            <SelectField
              label="Country"
              options={["+84", "+81", "+61"]}
              defaultValue="+84"
              sx={{ maxWidth: 110 }}
            />
            <Field label="Mobile" type="tel" />
          </div>
          <div className="joined">
            <Field label="Amount" type="number" />
            <SelectField
              label="Currency"
              options={["VND", "USD", "EUR"]}
              defaultValue="VND"
              sx={{ maxWidth: 116 }}
            />
          </div>
        </div>
      </Example>
    </>
  );
}
function SelectExamples() {
  const { t } = useTheme(),
    [role, set] = useState("Editor"),
    [open, toggle] = useState(false),
    [draft, setDraft] = useState(role);
  return (
    <>
      <Example title={t("Variants", "Kiểu hiển thị")}>
        {variants.map((v) => (
          <SelectField
            label={v[0].toUpperCase() + v.slice(1)}
            key={v}
            variant={v}
            options={roles}
          />
        ))}
      </Example>
      <Example title={t("Selection states", "Trạng thái lựa chọn")}>
        <SelectField
          label={t("Required", "Bắt buộc")}
          options={roles}
          required
        />
        <SelectField
          label={t("Read only", "Chỉ đọc")}
          options={roles}
          readOnly
          defaultValue="Author"
        />
        <SelectField
          label={t("Disabled", "Vô hiệu hóa")}
          options={roles}
          disabled
          defaultValue="Admin"
        />
      </Example>
      <Example title={t("Multiple values", "Chọn nhiều")}>
        <SelectField
          label={t("Languages", "Ngôn ngữ")}
          multiple
          options={tech}
          defaultValue={tech.slice(0, 2)}
        />
        <SelectField
          multiple
          label={t("Skills", "Kỹ năng")}
          options={tech}
          defaultValue={tech.slice(2, 4)}
          renderValue={(v) => (
            <div className="row wrap">
              {(v as string[]).map((s) => (
                <Chip key={s} color="primary" size="small" label={s} />
              ))}
            </div>
          )}
        />
      </Example>
      <Example
        title={t("Grouping & native select", "Phân nhóm và lựa chọn gốc")}
      >
        <SelectField label={t("Team member", "Thành viên")}>
          {["Design", "Engineering", "Sales"].flatMap((g) => [
            <ListSubheader key={g}>{g}</ListSubheader>,
            ...teams
              .filter((x) => x.startsWith(g))
              .map((x) => (
                <MenuItem key={x} value={x}>
                  {x.split(" · ")[1]}
                </MenuItem>
              )),
          ])}
        </SelectField>
        <SelectField
          native
          label={t("Country", "Quốc gia")}
          options={countries}
        />
      </Example>
      <Example title={t("Sizes & validation", "Kích cỡ và kiểm tra")}>
        <SelectField label="Small" options={roles} />
        <SelectField label="Medium" size="medium" options={roles} />
        <SelectField
          label="Role"
          options={roles}
          error={t("Choose a role", "Hãy chọn vai trò")}
        />
      </Example>
      <Example title={t("Select in a dialog", "Chọn trong hộp thoại")}>
        <SelectField
          label={t("Current role", "Vai trò hiện tại")}
          value={role}
          options={roles}
          onChange={(e) => set(e.target.value)}
        />
        <div>
          <Button
            onClick={() => {
              setDraft(role);
              toggle(true);
            }}
          >
            {t("Change role", "Đổi vai trò")}
          </Button>
        </div>
        <Modal
          open={open}
          onOpenChange={toggle}
          title={t("Change role", "Đổi vai trò")}
        >
          <div className="pad stack">
            <SelectField
              label={t("Role", "Vai trò")}
              options={roles}
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <Button
              onClick={() => {
                set(draft);
                toggle(false);
              }}
            >
              {t("Apply", "Áp dụng")}
            </Button>
          </div>
        </Modal>
      </Example>
    </>
  );
}
function AutoExamples() {
  const { t } = useTheme(),
    [open, toggle] = useState(false),
    [options, set] = useState<string[]>([]),
    [value, choose] = useState<string | null>(null),
    [tags, update] = useState(["React", "TypeScript"]),
    [custom, add] = useState([...tech]);
  useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => set(cities), 1000);
    return () => clearTimeout(id);
  }, [open]);
  return (
    <>
      <Example title={t("Combo box", "Tìm và chọn")}>
        <ComboBox
          label={t("City", "Thành phố")}
          options={cities}
          value={value}
          onChange={(_, v) => choose(v)}
          helperText={t(
            "Try “da nang” or “ha noi”",
            "Thử gõ “da nang” hoặc “ha noi”",
          )}
        />
        <ComboBox
          label={t("Country", "Quốc gia")}
          options={countries}
          renderOption={({ key, ...props }, item) => (
            <li key={key} {...props}>
              <img
                alt=""
                width={22}
                src={
                  "/images/" +
                  ["vn", "au", "ca", "fr", "de", "in", "jp", "us"][
                    countries.indexOf(item)
                  ] +
                  ".svg"
                }
                style={{ marginInlineEnd: 12 }}
              />
              {item}
            </li>
          )}
        />
        <ComboBox
          label={t("Assignee", "Người phụ trách")}
          options={members.map((x) => x[0])}
          renderOption={({ key, ...props }, item) => (
            <li key={key} {...props}>
              <Avatar
                src={avatar(members.findIndex((m) => m[0] === item))}
                size={26}
              />
              <span style={{ marginInlineStart: 10 }}>{item}</span>
            </li>
          )}
        />
      </Example>
      <Example title={t("Multiple selections", "Chọn nhiều")}>
        <ComboBox
          multiple
          label={t("Skills", "Kỹ năng")}
          options={tech}
          defaultValue={tech.slice(0, 2)}
          filterSelectedOptions
        />
        <ComboBox
          multiple
          disableCloseOnSelect
          options={tech}
          label={t("Checkboxes", "Hộp kiểm")}
          renderOption={({ key, ...props }, item, { selected }) => (
            <li key={key} {...props}>
              <Checkbox
                checked={selected}
                tabIndex={-1}
                size="small"
                disableRipple
              />
              {item}
            </li>
          )}
        />
        <ComboBox
          multiple
          limitTags={2}
          label={t("Limit tags", "Giới hạn thẻ")}
          options={tech}
          defaultValue={tech.slice(0, 5)}
        />
      </Example>
      <Example title={t("Async & grouped options", "Tải dữ liệu và phân nhóm")}>
        <ComboBox
          label={t("Load on open", "Tải khi mở")}
          options={options}
          open={open}
          loading={open && !options.length}
          onOpen={() => toggle(true)}
          onClose={() => {
            toggle(false);
            set([]);
          }}
        />
        <ComboBox
          label={t("Group by team", "Phân nhóm theo đội")}
          groupBy={(s) => s.split(" · ")[0]}
          options={teams}
          getOptionLabel={(s) => s.split(" · ")[1]}
        />
        <ComboBox
          label={t("Disabled options", "Khóa một số lựa chọn")}
          options={tech}
          getOptionDisabled={(s) => s === "Angular" || s === "Vue"}
        />
      </Example>
      <Example title={t("Free text & creation", "Nhập tự do và tạo mới")}>
        <ComboBox
          freeSolo
          options={cities}
          label={t("Enter any city", "Nhập thành phố khác")}
          autoSelect
        />
        <ComboBox
          freeSolo
          multiple
          options={custom}
          label={t("Create tags with Enter", "Nhấn Enter để thêm thẻ")}
          onChange={(_, v) => add([...new Set([...custom, ...v])])}
        />
        <ComboBox
          options={cities}
          filterOptions={(items, { inputValue }) =>
            items.filter((x) => foldText(x).startsWith(foldText(inputValue)))
          }
          label={t("Starts with", "Tìm từ đầu chuỗi")}
        />
      </Example>
      <Example title={t("Variants", "Kiểu hiển thị")}>
        {variants.map((v) => (
          <ComboBox key={v} variant={v} label={v} options={tech} />
        ))}
      </Example>
      <Example
        title={t("Fixed, required & read only", "Cố định, bắt buộc và chỉ đọc")}
      >
        <ComboBox
          multiple
          label="React + …"
          value={tags}
          options={tech}
          onChange={(_, v) =>
            update(["React", ...v.filter((x) => x !== "React")])
          }
          renderValue={(values, props) =>
            values.map((v, i) => {
              const { key, ...rest } = props({ index: i });
              return (
                <Chip key={key} {...rest} disabled={v === "React"} label={v} />
              );
            })
          }
        />
        <ComboBox
          disableClearable
          label={t("Required", "Bắt buộc")}
          options={roles}
          defaultValue="Author"
          size="medium"
        />
        <div className="control-grid">
          <ComboBox
            label={t("Read only", "Chỉ đọc")}
            options={roles}
            defaultValue="Admin"
            readOnly
          />
          <ComboBox
            label={t("Disabled", "Vô hiệu hóa")}
            options={roles}
            disabled
          />
        </div>
      </Example>
    </>
  );
}
function Selection({ kind }: { kind: string }) {
  const { t } = useTheme(),
    [chosen, set] = useState(""),
    [ok, toggle] = useState(false),
    [checked, update] = useState([true, false, true]);
  const radio = kind === "radio",
    check = kind === "checkbox",
    Control = radio ? Radio : check ? Checkbox : Switch;
  const wrap = (children: React.ReactNode, key: string) =>
    radio ? (
      <RadioGroup row defaultValue="0" name={key}>
        {children}
      </RadioGroup>
    ) : (
      <FormGroup row>{children}</FormGroup>
    );
  return (
    <>
      <Example title={t("Basic", "Cơ bản")}>
        {wrap(
          ["Personal", "Business", "Disabled"].map((item, i) => (
            <FormControlLabel
              key={item}
              disabled={i === 2}
              value={String(i)}
              control={<Control defaultChecked={radio ? undefined : !i} />}
              label={item}
            />
          )),
          "basic",
        )}
      </Example>
      <Example title={t("Colors", "Màu sắc")}>
        {wrap(
          colors.map((c, i) => (
            <Control
              key={c}
              color={c}
              value={String(i)}
              defaultChecked={radio ? undefined : true}
              slotProps={{ input: { "aria-label": c } }}
            />
          )),
          "colors",
        )}
      </Example>
      <Example title={t("Label placement", "Vị trí nhãn")}>
        {wrap(
          (["top", "bottom", "start", "end"] as const).map((pos, i) => (
            <FormControlLabel
              key={pos}
              value={String(i)}
              control={<Control />}
              labelPlacement={pos}
              label={pos}
            />
          )),
          "position",
        )}
      </Example>
      <Example title={t("Sizes", "Kích thước")}>
        {wrap(
          (["small", "medium"] as const).map((size, i) => (
            <FormControlLabel
              key={size}
              value={String(i)}
              control={
                <Control
                  size={size}
                  defaultChecked={radio ? undefined : true}
                />
              }
              label={size}
            />
          )),
          "sizes",
        )}
      </Example>
      <Example title={t("Controlled & validation", "Kiểm tra lựa chọn")}>
        <FormControl error={radio ? !chosen : !ok}>
          {radio ? (
            <RadioGroup
              row
              value={chosen}
              onChange={(e) => set(e.target.value)}
            >
              {roles.map((r) => (
                <FormControlLabel
                  key={r}
                  value={r}
                  label={r}
                  control={<Radio />}
                />
              ))}
            </RadioGroup>
          ) : (
            <FormControlLabel
              control={
                <Control
                  checked={ok}
                  onChange={(e) => toggle(e.target.checked)}
                />
              }
              label={t("Accept terms", "Đồng ý với điều khoản")}
            />
          )}
          <FormHelperText>
            {(radio ? chosen : ok)
              ? t("Confirmed", "Đã xác nhận")
              : t("A selection is required", "Vui lòng chọn để tiếp tục")}
          </FormHelperText>
        </FormControl>
      </Example>
      <Example title={t("Custom icons", "Biểu tượng tùy chỉnh")}>
        {wrap(
          ["heart", "star", "bookmark"].map((n, i) => (
            <Control
              key={n}
              value={String(i)}
              icon={<Icon name={n} />}
              checkedIcon={<Icon name={"bxs-" + n} />}
              slotProps={{ input: { "aria-label": n } }}
            />
          )),
          "custom",
        )}
      </Example>
      {check && (
        <Example title={t("Indeterminate", "Chọn một phần")}>
          <FormControlLabel
            label={t("All permissions", "Mọi quyền")}
            control={
              <Checkbox
                indeterminate={checked.some(Boolean) && !checked.every(Boolean)}
                checked={checked.every(Boolean)}
                onChange={(e) => update(checked.map(() => e.target.checked))}
              />
            }
          />
          {["Read", "Write", "Delete"].map((name, i) => (
            <FormControlLabel
              key={name}
              label={name}
              control={
                <Checkbox
                  checked={checked[i]}
                  onChange={(e) =>
                    update(
                      checked.map((v, j) => (i === j ? e.target.checked : v)),
                    )
                  }
                />
              }
            />
          ))}
        </Example>
      )}
    </>
  );
}
function ChoiceCards({ multi, mode }: { multi: boolean; mode: number }) {
  const { t } = useTheme(),
    [selection, set] = useState([0]),
    Control = multi ? Checkbox : Radio;
  return (
    <Example
      wide={mode > 0}
      title={
        t(
          ["Horizontal", "Vertical", "Image"][mode],
          ["Hàng ngang", "Cột dọc", "Hình ảnh"][mode],
        ) +
        " · " +
        (multi ? "Checkbox" : "Radio")
      }
    >
      <div className={mode ? "control-grid triple" : "stack"}>
        {["Starter", "Business", "Enterprise"].map((n, i) => (
          <label
            key={n}
            className={
              "choice-card " +
              (mode ? "vertical " : "") +
              (selection.includes(i) ? "chosen" : "")
            }
          >
            {mode === 2 ? (
              <img alt="" src={"/images/photo-" + [1, 10, 11][i] + ".png"} />
            ) : mode === 1 ? (
              <Icon name={["rocket", "briefcase", "buildings"][i]} size={32} />
            ) : null}
            <div className="grow">
              <h3>{n}</h3>
              <small className="muted">
                {["1", "10", "50+"][i]} {t("members", "thành viên")}
              </small>
            </div>
            <Control
              checked={selection.includes(i)}
              onChange={() =>
                set(
                  !multi
                    ? [i]
                    : selection.includes(i)
                      ? selection.filter((v) => v !== i)
                      : [...selection, i],
                )
              }
            />
          </label>
        ))}
      </div>
    </Example>
  );
}
function Sliders() {
  const [range, set] = useState([20, 65]),
    [value, setValue] = useState(45);
  return (
    <>
      {[
        "Basic",
        "Small steps",
        "Discrete values",
        "Restricted values",
        "Minimum distance",
        "Range",
        "Inverted track",
        "Removed track",
      ].map((title, i) => (
        <Example key={title} title={title}>
          <div className="slider-pad">
            {i === 4 ? (
              <Slider
                getAriaLabel={(i) => (i ? "Upper" : "Lower")}
                value={range}
                disableSwap
                onChange={(_, v, thumb) => {
                  if (Array.isArray(v))
                    set(
                      thumb === 0
                        ? [Math.min(v[0], range[1] - 10), range[1]]
                        : [range[0], Math.max(v[1], range[0] + 10)],
                    );
                }}
                valueLabelDisplay="auto"
              />
            ) : i === 0 ? (
              <Slider
                aria-label={title}
                value={value}
                onChange={(_, v) => setValue(Number(v))}
                valueLabelDisplay="auto"
              />
            ) : (
              <Slider
                aria-label={title}
                step={i === 1 ? 0.01 : i === 2 ? 10 : i === 3 ? null : 1}
                marks={
                  i === 3
                    ? [10, 30, 70, 90].map((value) => ({
                        value,
                        label: value + "%",
                      }))
                    : i === 2
                }
                track={i === 6 ? "inverted" : i === 7 ? false : "normal"}
                valueLabelDisplay={i === 5 ? "on" : "auto"}
                defaultValue={i === 5 ? [20, 80] : i === 3 ? 30 : 45}
              />
            )}
          </div>
        </Example>
      ))}
      <Example title="Colors & sizes">
        {colors.map((c, i) => (
          <Slider
            key={c}
            aria-label={c}
            color={c}
            size={i % 2 ? "medium" : "small"}
            defaultValue={25 + 10 * i}
          />
        ))}
      </Example>
      <Example title="Vertical">
        <div className="row between" style={{ height: 220, paddingBlock: 12 }}>
          {colors.map((c, i) => (
            <Slider
              key={c}
              aria-label={c}
              color={c}
              orientation="vertical"
              defaultValue={20 + 12 * i}
            />
          ))}
        </div>
      </Example>
    </>
  );
}
export default function FieldsGallery({ slug }: { slug: string }) {
  const [description, set] = useState("");
  return (
    <div className="examples field-gallery">
      {slug === "inputs" ? (
        <TextExamples />
      ) : slug === "input-groups" ? (
        <Groups />
      ) : slug === "select" ? (
        <SelectExamples />
      ) : slug === "autocomplete" ? (
        <AutoExamples />
      ) : slug === "slider" ? (
        <Sliders />
      ) : slug === "custom-inputs" ? (
        [0, 1, 2].flatMap((mode) => [
          <ChoiceCards key={mode + "r"} multi={false} mode={mode} />,
          <ChoiceCards key={mode + "c"} multi mode={mode} />,
        ])
      ) : slug === "textarea" ? (
        <>
          <Example title="Multiline">
            {variants.map((v) => (
              <Field label={v} key={v} variant={v} multiline rows={3} />
            ))}
          </Example>
          <Example title="Auto resize & limits">
            <Field
              label="Description"
              value={description}
              multiline
              minRows={2}
              maxRows={6}
              onChange={(e) => set(e.target.value)}
              helperText={description.length + " / 240"}
              maxLength={240}
            />
            <Field
              label="Notes"
              disabled
              defaultValue="Unavailable"
              multiline
              rows={2}
            />
            <Field
              label="Feedback"
              multiline
              minRows={2}
              error="Add more details"
            />
          </Example>
        </>
      ) : (
        <Selection kind={slug} />
      )}
    </div>
  );
}
