# Hoàng Hà Digital · Design System

[![Logo Hoàng Hà Digital](public/brand/hoang-ha-digital-full.svg)](docs/su-dung-ui.md)

Thư viện React 19 và TypeScript dùng cho phần mềm quản lý. Có thể bắt đầu bằng ứng dụng Next.js 16 mẫu hoặc ghép từng nhóm UI vào frontend có sẵn.

**[Tải bản v1.0.0](https://github.com/HoangRicon/hoangha-design-system/releases/tag/v1.0.0)** · [Hướng dẫn tích hợp](docs/su-dung-ui.md) · [Lộ trình phát triển](docs/lo-trinh.md) · [Mã ứng dụng mẫu](examples/next/app/page.tsx)

## Chạy frontend mới

Tải `hoangha-starter-1.0.0.zip` từ bản phát hành, giải nén và mở terminal trong thư mục có `package.json`. Dùng Node.js 24 và npm 11.

```sh
npm ci
npm run dev
```

Mở [localhost:3000](http://localhost:3000). Đổi tên ứng dụng, màu chủ đề, danh sách người dùng và các cột tại `app/settings.ts`. Ví dụ lưu phiếu trong bộ nhớ và mất dữ liệu khi tải lại.

## Tạo nhiều dự án từ cùng một kho

Sau khi đã có quyền truy cập kho, chạy các lệnh sau.

```sh
git clone https://github.com/HoangRicon/hoangha-design-system.git
cd hoangha-design-system
npm ci
```

Mỗi lần cần tạo một frontend, chạy trong thư mục gốc của design system. Thay `kho-hang` bằng tên mới. Lệnh dừng khi thư mục đích đã tồn tại.

```sh
npm run create:fe -- ../kho-hang
cd ../kho-hang
npm install
npm run dev
```

Frontend mới có gói UI ở `vendor/`, chạy độc lập với kho này. Commit cả `vendor/` và `package-lock.json` của ứng dụng mới. Không commit `node_modules`, `.next` hoặc tệp môi trường.

## Dùng trong dự án đang có

Tải `hoangha-ui-1.0.0.tgz` từ bản phát hành, đặt trong `vendor/` và chạy `npm install ./vendor/hoangha-ui-1.0.0.tgz`. Đọc [cấu hình gốc và các thư viện tùy chọn](docs/su-dung-ui.md) trước khi dùng bảng, lịch, biểu đồ hoặc trình soạn thảo. Thư viện chưa được đăng công khai trên npm.

## Cấu trúc kho

| Thư mục | Phạm vi |
| --- | --- |
| `src/ui/foundation` | Token, kiểu biến thể và cấu hình mặc định |
| `src/ui/actions`, `display`, `forms`, `navigation`, `overlays`, `feedback` | Các nhóm thành phần độc lập |
| `src/ui/layout`, `data-grid`, `work` | Khung ứng dụng, điều hướng, bảng, Kanban, lịch, Gantt và phân bổ |
| `src/modules`, `src/features` | Dữ liệu, quy trình nghiệp vụ, demo và tích hợp ứng dụng |
| `examples/next` | Ứng dụng phiếu dịch vụ dùng chính tệp tgz |

[Xem ảnh bộ biến thể](previews/presets.png) · [Xem ứng dụng phiếu dịch vụ](previews/service-desk.png)

[Logo PNG](public/brand/hoang-ha-digital-full.png) · [Logo cho nền tối](public/brand/hoang-ha-digital-dark.svg) · [Biểu tượng](public/brand/hoang-ha-digital.svg)

Mẫu quản trị dùng Next.js App Router, React, TypeScript, Material UI, Radix UI, CSS variables và Public Sans. Trang đầu là CRM. Các màn nghiệp vụ là ví dụ frontend với dữ liệu giả lập.

![Thư viện và combobox nhãn nổi](previews/combobox.png)

## Thư viện UI

Trang [Design System](http://localhost:3100/design-system) tập hợp 69 mục trong 7 nhóm. Khung đầu trang cho phép nhập thử, tìm kiếm, chọn giá trị, đổi kiểu và kích thước. Nút **Xem mã** sao chép được ví dụ React tương ứng. Dùng ô tìm thành phần hoặc Ctrl+K để mở trang chi tiết.

- [Text Field](http://localhost:3100/inputs), [Select](http://localhost:3100/select) và [Autocomplete](http://localhost:3100/autocomplete) dùng nhãn nổi. Mặc định là kiểu viền cỡ nhỏ, cao khoảng 39 px. Kiểu có nền, gạch chân và cỡ vừa vẫn được hỗ trợ.
- [Loading](http://localhost:3100/loading) có nút chờ, khung chờ, tiến độ, dữ liệu trống, lỗi và thử lại. Bấm **80 ms** để xem thao tác nhanh, **Reload** để xem lớp chờ và **Simulate error** để thử khôi phục.
- [Màu](http://localhost:3100/colors) và [bóng](http://localhost:3100/shadows) cho phép sao chép giá trị. Màu chính thay đổi cùng tùy chỉnh giao diện. Kiểu mặc định dùng nền xám và bóng nhẹ theo demo MUI. Kiểu Bordered vẫn có trong tùy chỉnh. Lựa chọn từng lưu trên trình duyệt được ưu tiên.
- [React Table](http://localhost:3100/react-table), [MUI Tables](http://localhost:3100/mui-table) và [Recharts](http://localhost:3100/recharts) minh họa bảng dữ liệu và biểu đồ tương tác.
- [Bảng đối chiếu](docs/doi-chieu-sneat.md) ghi rõ từng mục đã mở từ [sidebar demo](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/charts/recharts) và [tài liệu giao diện](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/foundation/colors/). Có 118 URL khác nhau trong 122 lượt đối chiếu.

Xem [giao diện tối](previews/kit-dark.png), [giao diện điện thoại](previews/kit-mobile.png), [trạng thái tải](previews/loading.png) và [CRM](previews/crm.png).

## Mẫu phần mềm quản lý

Mở [hướng dẫn các module](docs/quan-ly.md) để xem cách dùng bảng dữ liệu, cấu trúc thư mục, quy tắc tính giờ và phần cần kết nối API. Mở **Dự án → Danh sách việc** để thấy thanh chuyển giữa năm cách xem cùng một bộ dữ liệu công việc.

- [Danh sách việc](http://localhost:3100/tasks) và [Kanban](http://localhost:3100/kanban) hỗ trợ chuyển trạng thái, theo dõi các bước và bình luận. Đổi màu từng cột Kanban trong menu **⋮** ở đầu cột.
- [Lịch](http://localhost:3100/calendar) có chế độ tháng, tuần, ngày và danh sách. [Gantt](http://localhost:3100/gantt) và [phân bổ](http://localhost:3100/workload) cho phép xem 1, 2 hoặc 4 tuần.
- [Người dùng](http://localhost:3100/users) và [sản phẩm](http://localhost:3100/products) dùng bảng có sắp xếp, lọc, chọn hàng, chỉnh cột và xuất CSV. [Thêm sản phẩm](http://localhost:3100/add-product) có lưu nháp, tạo danh mục và xem trước ảnh.

![Lịch công việc](previews/calendar.png)

Xem ảnh [Kanban](previews/kanban.png), [Gantt](previews/gantt.png), [phân bổ](previews/workload.png), [danh sách việc](previews/tasks.png), [người dùng](previews/users.png) và [thêm sản phẩm](previews/add-product.png).

## Chạy trên máy

Dự án được kiểm tra bằng Node.js 24 và npm 11. Sau khi giải nén, mở Terminal tại thư mục có package.json.

```sh
npm ci
npm run dev
```

Mở [trang chủ](http://localhost:3000). Nếu đang dùng phiên bản chạy sẵn trong thư mục thiết kế, mở [CRM](http://localhost:3100/) hoặc [thư viện](http://localhost:3100/design-system).

| Đường dẫn | Công dụng |
| --- | --- |
| /, /crm, /dashboards/crm | Dashboard CRM |
| /design-system, /docs | Tra cứu thành phần, sao chép token và đọc hướng dẫn |
| /buttons, /dialogs, /inputs, /charts | Mẫu UI và đoạn mã React |
| /layouts | Menu dọc, ngang, thu gọn, bố cục trống, ẩn menu hoặc ẩn thanh trên |
| /analytics, /ecommerce, /academy, /logistics | Mẫu dashboard theo lĩnh vực |
| /email, /chat | Hộp thư và trò chuyện |
| /tasks, /kanban, /calendar, /gantt, /workload | Quản lý công việc và phân bổ thời gian |
| /products, /add-product, /categories | Danh sách, biểu mẫu sản phẩm và danh mục |
| /invoice, /preview, /users, /roles, /permissions | Quản trị dữ liệu mẫu |
| /login, /register, /forgot-password | Biểu mẫu xác thực mẫu |
| /settings, /profile | Thông tin tài khoản mẫu |

Nhấn Ctrl+K hoặc ⌘K để tìm trang. Biểu tượng ngôn ngữ chuyển menu và nội dung chính giữa tiếng Anh và tiếng Việt. Một số mẫu thành phần, nhãn phụ và dữ liệu ví dụ vẫn là tiếng Anh. Trên điện thoại, mở ảnh đại diện để vào phần tùy chỉnh.

## Tùy biến bản quản trị đầy đủ

1. Giải nén bộ mã Next.js vào thư mục riêng, giữ lại thư mục licenses và thông tin ghi công. Thay tên, tài khoản mẫu và bảng màu tại src/config.ts. Đổi logo trong src/ui/logo.tsx và favicon trong src/app.
2. Dùng bánh răng để chọn chế độ, kiểu thẻ, màu, độ rộng, hướng hiển thị và thanh điều hướng. Nhấn **Export theme** để tải theme.json. Dán đối tượng JSON đó vào giá trị **defaults** trong src/ui/preferences.ts. Nút đặt lại áp dụng cấu hình mặc định mới. Đổi khóa lưu trữ nếu có nhiều ứng dụng trên cùng origin.
3. Chỉnh menu trong src/features/navigation.ts. Mỗi mục con gồm nhãn tiếng Anh, nhãn tiếng Việt và slug. Khai báo màn tương ứng trong src/features/screen.tsx. Có thể tạo trực tiếp file src/app/khach-hang/page.tsx cho trang có logic riêng.
4. Thay nội dung trang đầu trong src/app/page.tsx. Shell đã bao bọc ứng dụng ở src/app/layout.tsx. Nếu bỏ các màn mẫu, kiểm tra lại liên kết tắt, tìm kiếm, thông báo và menu tài khoản trong src/features/shell.tsx.
5. Thay dữ liệu ví dụ trong src/features/data.ts và từng module bằng API của dự án. Kiểm tra các màn với dữ liệu dài, trống, đang tải và lỗi của ứng dụng thực tế.

## Tái sử dụng ô nhập và trạng thái tải

Giữ AppRouterCacheProvider và DesignSystemProvider như trong src/app/layout.tsx để nạp theme và thông báo. Nếu chỉ cần một số màn, có thể thay Shell bằng layout riêng. Các ví dụ phức tạp được tách theo trang trong src/features/screen.tsx.

```tsx
"use client"
import { useState } from "react"
import { Field, ComboBox, SelectField, Button } from "@/ui"

export function ContactForm({ save }: { save: (data: FormData) => Promise<void> }) {
  const [busy, setBusy] = useState(false)
  return (
    <form className="stack" onSubmit={async event => {
      event.preventDefault()
      if (busy) return
      const data = new FormData(event.currentTarget)
      setBusy(true)
      try { await save(data) } finally { setBusy(false) }
    }}>
      <Field label="Họ và tên" name="fullName" required />
      <ComboBox label="Thành phố" name="city" options={["Hà Nội", "Đà Nẵng", "Huế"]} />
      <SelectField label="Vai trò" name="role" options={["Quản trị", "Biên tập"]} />
      <Button type="submit" loading={busy}>Lưu</Button>
    </form>
  )
}
```

Với ComboBox chọn nhiều hoặc lựa chọn dạng đối tượng, truyền value và onChange để lấy toàn bộ giá trị đã chọn. Dùng getOptionLabel và isOptionEqualToValue cho dữ liệu có ID riêng. Thuộc tính name của ô gõ chỉ chứa văn bản tìm kiếm hiện tại.

LoadingOverlay dùng useDelayedBusy để bỏ qua tác vụ ngắn hơn 180 ms và duy trì chỉ báo ít nhất 320 ms sau khi xuất hiện. Khung dữ liệu gốc vẫn giữ kích thước trong lúc chờ. Các hiệu ứng xét cài đặt giảm chuyển động của thiết bị.

Khi tùy biến hiệu ứng chuyển trang, giữ `animation-fill-mode: both` cho hai ảnh của `page-content`. Nếu hiệu ứng kết thúc trước khi trình duyệt xóa ảnh cũ, ảnh đó có thể hiện lại trong một khung hình.

Danh sách của SelectField và ComboBox đặt cách ô nhập khoảng 5 px khi mở phía dưới, 12 px khi mở phía trên để chừa chỗ cho nhãn. Các ô chọn native vẫn theo trình duyệt và hệ điều hành. Khi đổi chế độ sáng tối trên trình duyệt hỗ trợ View Transitions, một lớp ảnh cũ mờ dần trong 360 ms.

Đặt kiểu focus cùng phạm vi với kiểu cơ sở của ô nhập. Checkbox và radio HTML dùng `className="native-choice"` để nhận kích thước và viền bàn phím. Với MUI, giữ nguyên vùng bấm của checkbox và radio. Trường dạng outlined dùng một viền duy nhất trên `fieldset`.

## Dùng thành phần

Mở /design-system, tìm tên thành phần và chọn **View code** nếu có. Ví dụ sau có thể dùng trong một trang mới của dự án.

```tsx
"use client"
import { Badge, Button, Card, CardHeader, Field, useToast } from "@/ui"

export default function Customers() {
  const toast = useToast()
  return (
    <Card>
      <CardHeader title="Khách hàng" action={<Badge tone="success">Đang hoạt động</Badge>} />
      <div className="pad stack">
        <Field label="Email" type="email" />
        <Button onClick={() => toast("Đây là ví dụ giao diện")}>Xem thử</Button>
      </div>
    </Card>
  )
}
```

| Tệp | Vai trò |
| --- | --- |
| src/ui/styles/motion.css | Thời lượng, đường cong chuyển động, hiệu ứng trang, biểu đồ, menu, hộp thoại và chế độ giảm chuyển động |
| src/ui/preferences.ts | Cấu hình mặc định và khôi phục giao diện trước lần hiển thị đầu |
| src/ui/styles/tokens.css | Giá trị gốc, màu ngữ nghĩa và biến dùng cho thành phần |
| src/ui/styles/ui.css | Nút, ô nhập, bảng, hộp thoại, trạng thái và khoảng cách |
| src/ui/material.tsx | Đồng bộ giao diện Material UI, font, màu, kích thước và trạng thái |
| src/ui/fields.tsx | Field, PasswordField, SelectField và ComboBox |
| src/ui/overlays/position.ts, src/ui/styles/overlays.css | Neo menu theo ô nhập, điều chỉnh hướng mở và chiều cao danh sách |
| src/ui/data-grid | Bảng dùng chung, thao tác nhóm và xuất CSV |
| src/modules | Các module công việc, danh mục, người dùng và liên lạc |
| src/ui/loading.tsx | LoadingOverlay, SkeletonList, useDelayedBusy và các chỉ báo MUI |
| src/ui/pickers.tsx | DateProvider, DatePicker, TimePicker, DateTimePicker, DateRange và QuarterPicker |
| src/ui/editor.tsx, src/ui/uploader.tsx | Soạn thảo Tiptap và chọn tệp bằng React Dropzone |
| src/ui/report-chart.tsx | Biểu đồ Recharts, 6 kiểu hiển thị |
| src/ui/index.tsx | Các điểm nhập chung cho hành động, hiển thị, biểu mẫu, điều hướng và phản hồi |
| src/ui/theme.tsx | ThemeProvider, useTheme, useStored |
| src/ui/charts.tsx | Biểu đồ SVG và CSS với dữ liệu truyền qua props |
| src/features/customizer.tsx | Bảng tùy chỉnh và xuất JSON |
| src/features/snippets.tsx | Các đoạn mã mẫu có thể sao chép |
| tests/components.spec.ts, tests/motion.spec.ts | Nhãn nổi, combobox, thời điểm tải JavaScript, thao tác, trạng thái tải và chuyển động |
| tests/visual-stability.spec.ts | Khung hình cuối khi đổi trang và viền ô nhập khi dùng chuột, bàn phím |
| tests/kanban-ui.spec.ts | Màu từng cột, cột rỗng và thao tác thu gọn, mở rộng thanh bên bằng mũi tên |
| tests/management.spec.ts | Tạo, sửa, kéo thả, xuất CSV, dữ liệu cũ và các chế độ xem |
| tests/overlays.spec.ts | Đổi sáng tối, nhãn nổi, menu ở mép cửa sổ và phím Esc trong ngăn bên |
| tests/system.spec.ts | Kiểm thử giao diện và duyệt 131 mục điều hướng bằng Playwright |

Các màu chức năng gồm primary, secondary, success, warning, danger, info. Nút có bốn kiểu solid, tonal, outline, text. Kích thước mặc định của phần đệm thẻ và khe lưới là 24 px, góc thẻ 6 px, thanh dọc 260 px. Đổi biến CSS dùng chung trước khi sửa từng trang. Nếu tách UI sang dự án khác, giữ alias @/* trỏ vào src/*, các import font, icon và CSS trong layout, ThemeProvider cùng ToastProvider.

## Phạm vi và kiểm tra

```sh
npm run typecheck
npm run build
npm start
npm test
```

Playwright dùng Google Chrome và có thể tự khởi động máy chủ phát triển tại cổng 3100. Để kiểm tra một bản production đang chạy ở cổng 3000 trên PowerShell, chạy `$env:TEST_URL="http://localhost:3000"` trước `npm test`.

- Một số màn lưu dữ liệu mẫu trong localStorage. Trạng thái minh họa ở các trang component, gồm cả bảng React Table, được đặt lại khi tải lại trang. Tệp người dùng chọn chỉ được xử lý tại trình duyệt. Trình soạn thảo trả về HTML, cần xử lý dữ liệu theo yêu cầu của ứng dụng trước khi lưu và hiển thị. Thay đổi vai trò và quyền chỉ để xem giao diện. Màn xác thực không tạo phiên, gửi email hay xác minh mật khẩu. Trò chuyện và thư điện tử không kết nối dịch vụ bên ngoài. Không nhập dữ liệu nhạy cảm.
- CRM được dựng lại từ giao diện demo công khai. Biểu đồ phân tích dùng Recharts thay cho ApexCharts. Các hiệu ứng thông báo được triển khai bằng React và CSS, có khác biệt với Toastify. Các màn chức năng khác là mẫu để phát triển tiếp. Không có mã nguồn gói thương mại. Các mục quảng cáo, một số biểu tượng, tác vụ menu và nội dung ví dụ có khác biệt so với demo.
- Bảng màu mặc định giữ phong cách của mẫu. Một số chữ màu sáng có độ tương phản thấp trên nền trắng. Có thể bật **Higher contrast** trong bảng tùy chỉnh. Kiểm tra lại độ tương phản sau khi đổi màu thương hiệu.
- [Nguồn HTML miễn phí của ThemeSelection](https://github.com/themeselection/sneat-bootstrap-html-admin-template-free/tree/de094c2bf89e602054b7c14f46c9a3a5b9f6cac9) cung cấp một số ảnh, biểu tượng và minh họa. Bản quyền MIT được giữ trong licenses. [Demo CRM tham chiếu](https://demos.themeselection.com/sneat-vuetify-vuejs-admin-template/demo-2/dashboards/crm). Các thư viện khác giữ giấy phép riêng.

© Hoàng Hà Digital
