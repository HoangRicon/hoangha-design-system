# Dùng @hoangha/ui trong ứng dụng khác

Gói này dùng React 19 và TypeScript. Bản mẫu đi kèm chạy với Next.js App Router. Các trang demo, tài khoản mẫu và tác vụ minh họa nằm ở ứng dụng chính. Gói UI không tự tải dữ liệu từ máy chủ.

## Bắt đầu

- **Dự án mới** — tải ZIP starter từ [GitHub Releases](https://github.com/HoangRicon/hoangha-design-system/releases/tag/v1.0.0) hoặc chạy `npm run create:fe -- ../ten-app` ở kho đã cài phụ thuộc. Cấu hình nằm trong `app/settings.ts`.
- **Dự án hiện có** — tải gói tgz cùng phiên bản và giữ trong thư mục `vendor` của ứng dụng. Sau khi cài, nhập component từ `@hoangha/ui`. Sử dụng `Logo` từ `@hoangha/ui/logo` nếu muốn dùng biểu tượng h một nét. Biểu tượng lấy màu chữ của phần tử cha.
- **Thay đổi dữ liệu** — nối `items` và `onChange` với lớp quản lý dữ liệu của ứng dụng. Khi tải lần đầu có thể bọc màn hình với `ContentState`. Ghi rõ cách ánh xạ mã trạng thái và thành viên giữa API và UI.

### Tự đóng gói

Tại thư mục gốc của design system, chạy `npm run pack:ui`. Lệnh tạo tệp `dist/hoangha-ui-1.0.0.tgz` trên máy. Trong dự án mới, cài tệp đó bằng `npm install ./hoangha-ui-1.0.0.tgz` sau khi chép sang. Gói chưa được phát hành lên npm.

Để chạy ví dụ có sẵn sau khi đóng gói, dùng `npm install --prefix examples/next` rồi `npm --prefix examples/next run dev -- -p 3112`. Ví dụ dùng ba cột, hai thành viên, hai loại yêu cầu và màu chính xanh ngọc. Dữ liệu phiếu nằm trong bộ nhớ React và sẽ mất khi tải lại trang.

### Cấu hình gốc

Đặt một `DesignSystemProvider` ở gốc ứng dụng. Với Next.js 16, xem `examples/next/app/layout.tsx` để dùng thêm `AppRouterCacheProvider` của MUI và `createThemeScript` trước khi hiển thị trang. Thư viện cung cấp CSS toàn cục gồm kiểu cho body, button, bảng, các lớp bố cục và hiệu ứng. Chỉ nhập một lần ở layout gốc. Khi ghép vào dự án đã có CSS, kiểm tra thứ tự các stylesheet và kiểu mặc định của app.

```tsx
import { DesignSystemProvider } from "@hoangha/ui/provider"
import "@hoangha/ui/fonts.css"
import "@hoangha/ui/styles.css"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <DesignSystemProvider
      namespace="inventory"
      initialTheme={{ lang: "vi", color: "#0d9394", mode: "system" }}
      preset="compact"
      tokens={{ radius: 8, unit: 4, popupMs: 240 }}
      overrides={{ pageSize: 25, pageSizes: [10, 25, 50], loadingDelay: 180 }}
    >
      {children}
    </DesignSystemProvider>
  )
}
```

Mỗi ứng dụng nên đặt `namespace` riêng. Lựa chọn giao diện đã lưu sẽ được ưu tiên hơn `initialTheme`. Ứng dụng demo giữ namespace cũ để tương thích dữ liệu. `useTheme()` cung cấp `theme`, `change` và `t(en, vi)`. Khi dùng script trước lần vẽ đầu tiên, truyền đúng cấu hình khởi tạo vào cả script và provider.

### Tùy biến

Trong trang **Hệ thống thiết kế → Bộ biến thể**, chọn một mẫu, đổi các tùy chọn, kiểm tra trên form minh họa rồi sao chép cấu hình. Nút **Xem mã** trên các trang thành phần cho phép đổi giữa đường dẫn thư viện và mã nguồn cục bộ khi có cả hai.

| Mẫu | Mặc định chính |
| --- | --- |
| `standard` | Nút đặc, trường viền nhỏ, 10 dòng mỗi trang |
| `compact` | Nút nhỏ nền nhạt, thẻ viền, bảng gọn, 20 dòng |
| `soft` | Nút bo góc, trường có nền, thẻ đổ bóng |
| `minimal` | Nút viền, trường gạch chân, nhãn chấm và thẻ phẳng |

Thứ tự áp dụng là mặc định gốc, cấu hình cha, mẫu tại vùng hiện tại, `overrides` của vùng và cuối cùng là props trực tiếp. Mẫu chỉ thay các thuộc tính nó khai báo. Dùng `DesignDefaults` cho một vùng bên trong ứng dụng. Biến thể theo vùng áp dụng cho các component của bộ UI. Theme MUI, toast toàn cục và token CSS được thiết lập ở gốc.

```tsx
import { Button, DesignDefaults, FormFields } from "@hoangha/ui"

export function CustomerFields() {
  return (
    <DesignDefaults preset="soft" overrides={{ buttonSize: "sm" }}>
      <FormFields columns={2} fields={[
        { name: "name", label: "Họ tên", required: true },
        { name: "city", kind: "combo", label: "Thành phố", options: ["Huế", "Hà Nội"] },
        { name: "note", label: "Ghi chú", multiline: true, wide: true },
      ]} />
      <Button type="submit" variant="solid">Lưu</Button>
    </DesignDefaults>
  )
}
```

`FormFields` có thể đặt trong form có sẵn. Mỗi tên trường phải duy nhất. Dùng `kind` là `input`, `password`, `combo`, `multiselect`, `select`, `switch` hoặc `custom` với hàm `render`. Dùng `hidden` để bỏ một trường khỏi DOM. Nếu thay biến thể trong lúc nhập, truyền `value` và `onChange` để dữ liệu được giữ khi MUI thay control. Với nhiều giá trị hoặc dữ liệu dạng đối tượng, quản lý lựa chọn trong state và dùng `ComboBox<T>` khi cần kiểu riêng.

## Chọn đúng nhóm

| Import | Thành phần và tùy chọn |
| --- | --- |
| `@hoangha/ui` | Button, IconButton, Badge, Tile, Avatar, Card, CardHeader, các trường, menu, tab, accordion, toast, bộ mặc định |
| `/actions`, `/display`, `/forms` | Chỉ nhập nhóm cần dùng. Nút có solid, tonal, outline, text, ba cỡ, hình dáng, trạng thái loading và fullWidth |
| `/navigation`, `/overlays` | TabGroup có solid, tonal, underline. Accordions hỗ trợ mở nhiều mục. Menu, Popover, Tooltip có vị trí, hướng căn và khoảng cách. Modal có drawer và năm cỡ |
| `/layout` + `/layout.css` | AppFrame và Sidebar nhận danh sách điều hướng, đường dẫn hiện tại, logo, header, footer và component liên kết. Dùng `link={Link}` cho Next.js. Cung cấp `horizontal` nếu bật điều hướng ngang |
| `/feedback`, `/loading` | ContentState, khung chờ, trạng thái trống, lỗi, thử lại, overlay, toast, thanh tiến trình |
| `/data-grid` | DataGrid<T>, GridColumn<T>, chọn cột, xuất CSV, thao tác hàng loạt. Cần `@tanstack/react-table` |
| `/work` + `/work.css` | WorkManager, WorkItem, kiểu View, blank, dayKey. Phụ thuộc tùy chọn được liệt kê ở ví dụ |
| `/charts` | ReportChart có line, area, bar, scatter, radar, donut. Cần `recharts` |
| `/pickers` | DateProvider, DatePicker, TimePicker, DateTimePicker, DateRange, QuarterPicker. Cần `@mui/x-date-pickers` và `date-fns` |
| `/editor`, `/uploader` | RichEditor dùng `@tiptap/react`, `@tiptap/pm`, `@tiptap/starter-kit`. FileUploader cần `react-dropzone` |
| `/provider`, `/preferences`, `/variants` | Theme, cấu hình trước khi vẽ, danh sách tùy chọn và kiểu dữ liệu |

Các đường dẫn rút gọn trong bảng đều nối vào `@hoangha/ui`. Cài các peer dependency tương ứng khi dùng nhóm mở rộng. `examples/next/package.json` liệt kê phiên bản đã dùng cho màn hình quản lý. Tệp `scripts/pack-ui.mjs` định nghĩa các điểm import công khai và các gói phụ thuộc.

### Màn hình công việc

```tsx
"use client"
import { useState } from "react"
import { WorkManager, type WorkItem, type View } from "@hoangha/ui/work"
import "@hoangha/ui/work.css"

export function Tasks() {
  const [items, save] = useState<WorkItem[]>([])
  const [view, setView] = useState<View>("kanban")
  return <WorkManager
    items={items} onChange={save} view={view} onViewChange={setView}
    enabledViews={["tasks", "kanban", "calendar", "gantt"]}
    options={{
      team: [{ name: "Lan" }, { name: "Nam" }],
      lanes: ["Mới", "Đang xử lý", "Xong"],
      laneColors: ["#7946f5", "#e6a615", "#0d9394"],
      categories: ["Đơn hàng", "Bảo hành"],
      colorKey: "orders.lanes",
      manageColumns: true,
    }}
  />
}
```

Mỗi bản ghi có `id` duy nhất. Các trường `status`, `category`, `priority` và giá trị trong `assignees` là chỉ số bắt đầu từ 0. Hãy chuyển mã nghiệp vụ sang chỉ số khi đọc từ API và chuyển ngược khi lưu. Giữ thứ tự ổn định hoặc chuyển đổi dữ liệu cũ trước khi đổi thứ tự. Mặc định cột cuối là hoàn tất, loại cuối là sự kiện. Có thể đặt `completedStatus` và `eventCategory`. Khi dùng `blank` hoặc `moveTo` riêng với số cột khác bốn, truyền chỉ số hoàn tất vào tham số thứ ba. Bộ quản lý nhận dữ liệu qua `items` và trả danh sách mới qua `onChange`. Ứng dụng chủ chịu trách nhiệm xác thực, lưu, xử lý lỗi API và đồng bộ nhiều người dùng.

Bật `options.manageColumns` để cho phép thêm, đổi tên và sắp xếp cột trong Kanban. Các chỉnh sửa giữ nguyên mã trạng thái của cột hiện có và được lưu trong trình duyệt theo `options.colorKey`. Chọn khóa riêng cho mỗi quy trình. Khi kết nối API, chỉ bật thêm cột nếu hệ thống chấp nhận mã trạng thái mới.

Có thể đặt biến CSS `--work-board-height` trên phần tử bọc `WorkManager` để chọn chiều cao Kanban. Mỗi cột tự cuộn phần danh sách thẻ.

### Trạng thái và chuyển trang

Dùng `ContentState` trong `@hoangha/ui/feedback` với `loading`, `empty`, `error`, `onRetry` và `layout`. Có thể thay `placeholder`, `emptyContent` và thời gian chờ. `PageSkeleton` nhận `variant`, `rows` cho bảng, Gantt và Kanban, `columns` cho Kanban, `header` và `animated`. Các bố cục gồm dashboard, chart, table, kanban, calendar, gantt, page.

Với Next.js, xuất `onRouterTransitionStart` từ `@hoangha/ui/route-event` trong `instrumentation-client.ts`. Đặt một `RouteMeter` ở layout gốc, và `<RouteLoading path={usePathname()} layoutFor={layoutFor} />` làm con trực tiếp của `main` trong một Client Component cố định. Hàm `layoutFor` nhận pathname và trả một giá trị `LoadingLayout`. Ứng dụng chính minh họa cách ghép ở `src/features/navigation-loading.tsx`. Khi tải module riêng, dùng `LazyPlaceholder` trong Suspense hoặc dynamic.

## Mở rộng mã nguồn

Giữ logic và kiểu dùng lại trong `src/ui`. Các tệp ở đây chỉ nhập theo đường dẫn tương đối hoặc thư viện ngoài. Đặt dữ liệu demo, tên thương hiệu, đường dẫn, tích hợp Next.js và các lời gọi API trong ứng dụng chủ. Khi thêm nhóm công khai, khai báo điểm import trong `scripts/pack-ui.mjs`, thêm CSS vào bundle phù hợp, chạy `npm run typecheck`, `npm run pack:ui`, `npm run build` và `npm test`. Nếu phát hành phiên bản mới, cập nhật phiên bản và đường dẫn đến tệp tgz trong ví dụ.
