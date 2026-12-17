"use client";
import { useState } from "react";
import { CodeDialog } from "./code-dialog";
import { Button, Icon } from "@/ui";
import { useTheme } from "@/ui/theme";

const snippets: Record<string, [string, string, string?]> = {
  autocomplete: [
    "ComboBox",
    '<div className="stack">\n  <ComboBox label="Thành phố" options={["Hà Nội", "Đà Nẵng", "Cần Thơ"]} />\n  <ComboBox multiple limitTags={2} label="Kỹ năng" options={["React", "Vue", "Next.js"]} />\n</div>',
  ],
  select: [
    "SelectField",
    '<SelectField label="Vai trò" options={["Quản trị", "Biên tập", "Người xem"]} />',
  ],
  "input-groups": [
    "Field, PasswordField",
    '<div className="stack">\n  <Field label="Giá" end="VND" type="number" min={0} />\n  <PasswordField label="Mật khẩu" />\n</div>',
  ],
  textarea: [
    "Field",
    '<Field label="Ghi chú" multiline minRows={2} maxRows={5} />',
  ],
  loading: [
    "LoadingOverlay, SkeletonList, PageSkeleton",
    '<>\n  <PageSkeleton variant="kanban" />\n  <LoadingOverlay busy={false}><SkeletonList rows={3} /></LoadingOverlay>\n</>',
    "@/ui/loading",
  ],
  "file-uploader": [
    "FileUploader",
    "<FileUploader maxFiles={3} maxSize={2097152} onFilesChange={files => console.log(files.length)} />",
    "@/ui/uploader",
  ],
  editor: [
    "RichEditor",
    '<RichEditor initialContent="<p>Chào bạn</p>" onChange={html => console.log(html)} />',
    "@/ui/editor",
  ],
  pickers: [
    "DateProvider, DatePicker, DateRange",
    '<DateProvider><div className="stack">\n  <DatePicker label="Ngày đặt" format="dd/MM/yyyy" />\n  <DateRange />\n</div></DateProvider>',
    "@/ui/pickers",
  ],
  "button-groups": [
    "ButtonGroup, Button",
    '<ButtonGroup variant="outlined"><Button>Ngày</Button><Button>Tháng</Button></ButtonGroup>',
    "@mui/material",
  ],
  checkbox: [
    "Checkbox, FormControlLabel",
    '<FormControlLabel control={<Checkbox defaultChecked />} label="Nhận thông báo" />',
    "@mui/material",
  ],
  radio: [
    "RadioGroup, Radio, FormControlLabel",
    '<RadioGroup row defaultValue="personal">\n  <FormControlLabel value="personal" control={<Radio />} label="Cá nhân" />\n  <FormControlLabel value="team" control={<Radio />} label="Nhóm" />\n</RadioGroup>',
    "@mui/material",
  ],
  "custom-inputs": [
    "Radio",
    '<label className="choice-card"><span className="grow">Gói nhóm</span><Radio name="plan" value="team" /></label>',
    "@mui/material",
  ],
  switch: ["Switch", '<Switch label="Thông báo" defaultChecked />'],
  slider: [
    "Slider",
    '<Slider defaultValue={[25, 75]} valueLabelDisplay="auto" />',
    "@mui/material",
  ],
  ratings: [
    "Rating",
    '<Rating name="review" precision={0.5} defaultValue={4.5} />',
    "@mui/material",
  ],
  snackbar: [
    "Snackbar, Alert",
    '<Snackbar open><Alert severity="success">Đã lưu</Alert></Snackbar>',
    "@mui/material",
  ],
  pagination: [
    "Pagination",
    '<Pagination count={10} color="primary" shape="rounded" />',
    "@mui/material",
  ],
  chips: [
    "Chip",
    '<Chip label="Thiết kế" color="primary" onDelete={() => console.log("Xóa")} />',
    "@mui/material",
  ],
  lists: [
    "List, ListItem, ListItemText",
    '<List><ListItem><ListItemText primary="Hoàng Hà" secondary="Design" /></ListItem></List>',
    "@mui/material",
  ],
  "mui-table": [
    "TableContainer, Table, TableBody, TableRow, TableCell",
    "<TableContainer><Table><TableBody><TableRow><TableCell>Hoàng Hà</TableCell><TableCell>Admin</TableCell></TableRow></TableBody></Table></TableContainer>",
    "@mui/material",
  ],
  recharts: [
    "ReportChart",
    '<ReportChart kind="line" label="Doanh thu" series={[{ name: "Sales", color: "#696cff" }]} data={[{ name: "T1", Sales: 23 }, { name: "T2", Sales: 54 }, { name: "T3", Sales: 38 }]} />',
    "@/ui/report-chart",
  ],

  buttons: [
    "Button",
    '<Button tone="primary" variant="solid" onClick={() => alert("Đã lưu")}>Lưu</Button>',
  ],
  badges: ["Badge", '<Badge tone="success">Đã thanh toán</Badge>'],
  avatars: [
    "Avatar",
    '<Avatar src="/images/avatars/1.png" alt="John Doe" size={40} />',
  ],
  cards: [
    "Card, CardHeader, Button",
    '<Card>\n  <CardHeader title="Doanh thu" subtitle="Tháng này" />\n  <div className="pad"><Button>Xem báo cáo</Button></div>\n</Card>',
  ],
  progress: ["Progress", '<Progress value={68} tone="success" />'],
  selection: ["Switch", '<Switch label="Thông báo" defaultChecked />'],
  inputs: [
    "Field",
    '<Field type="email" label="Email" placeholder="name@example.com" required />',
  ],
  tabs: [
    "TabGroup",
    '<TabGroup items={{ "Tổng quan": <p>Thông tin chung</p>, "Chi tiết": <p>Thông tin chi tiết</p> }} />',
  ],
  accordion: [
    "Accordions",
    '<Accordions items={{ "Tài khoản": "Thông tin cá nhân", "Cài đặt": "Tùy chọn giao diện" }} />',
  ],
  dropdowns: [
    "Menu, Button",
    '<Menu trigger={<Button>Thao tác</Button>} items={[{ label: "In", action: () => window.print() }]} />',
  ],
  icons: ["Icon", '<Icon name="home-smile" size={22} />'],
  tooltips: [
    "Tooltip, Button",
    '<Tooltip label="In báo cáo"><Button onClick={() => window.print()}>In</Button></Tooltip>',
  ],
  charts: [
    "RatingChart",
    '<div className="ratings"><RatingChart values={[14,32,21,59,37,42,26,64]} /></div>',
    "@/ui/charts",
  ],
  dialogs: [
    "Modal, Button",
    '<>\n  <Button onClick={() => setOpen(true)}>Mở</Button>\n  <Modal title="Chi tiết" open={open} onOpenChange={setOpen}>\n    <div className="pad">Nội dung</div>\n  </Modal>\n</>',
  ],
  toasts: [
    "Button, useToast",
    '<Button onClick={() => toast("Đã lưu", { tone: "success", position: "top-right" })}>Lưu</Button>',
  ],
  alerts: [
    "Icon",
    '<div className="alert row" data-tone="success" role="alert"><Icon name="check-circle" />Đã lưu</div>',
  ],
  spinners: ["Button", "<Button loading>Lưu</Button>"],
};
snippets.charts = snippets.recharts;
snippets.drawer = [
  snippets.dialogs[0],
  snippets.dialogs[1].replace("<Modal ", "<Modal drawer "),
];
export function Snippet({ slug }: { slug: string }) {
  const [open, set] = useState(false),
    { t } = useTheme();
  if (!snippets[slug]) return null;
  const [imports, body, source = "@/ui"] = snippets[slug],
    state = imports.includes("Modal");
  const code =
    '"use client"\n' +
    (state ? 'import { useState } from "react"\n' : "") +
    "import { " +
    imports +
    ' } from "' +
    source +
    '"\n\nexport function Example() {\n' +
    (state
      ? "  const [open, setOpen] = useState(false)\n"
      : slug === "toasts"
        ? "  const toast = useToast()\n"
        : "") +
    "  return (\n    " +
    body.replaceAll("\n", "\n    ") +
    "\n  )\n}";
  return (
    <>
      <Button variant="tonal" onClick={() => set(true)}>
        <Icon name="code-alt" size={18} />
        {t("View code", "Xem mã")}
      </Button>
      <CodeDialog open={open} set={set} code={code} />
    </>
  );
}
