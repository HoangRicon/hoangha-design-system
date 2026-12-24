# Dùng bộ giao diện cho phần mềm quản lý

Mở **Dự án → Danh sách việc** hoặc nhóm **Màn hình quản lý** trong [thư viện UI](http://localhost:3100/design-system). Dùng thanh trên cùng của màn công việc để chuyển qua lại giữa năm chế độ xem. Các màn dùng chung mã công việc, người phụ trách, thời gian, trạng thái và tiến độ. Mỗi màn có bộ lọc riêng.

| Màn hình | Thao tác nên thử |
| --- | --- |
| [Danh sách việc](http://localhost:3100/tasks) | Tìm không dấu, lọc theo người và trạng thái, chọn nhiều việc rồi chuyển cột hoặc xuất CSV. |
| [Kanban](http://localhost:3100/kanban) | Thêm việc ở từng cột, kéo thẻ, sắp theo hạn hoặc thu gọn cột. Chọn tiêu đề để xem chi tiết, thêm bước và bình luận. Menu ba chấm cho phép đổi trạng thái khi dùng cảm ứng hoặc bàn phím. |
| [Lịch](http://localhost:3100/calendar) | Chọn tháng, tuần, ngày hoặc danh sách. Chọn khoảng trống để tạo sự kiện, kéo để dời lịch hoặc kéo mép để đổi thời lượng. Với màn hẹp, nút lọc bên cạnh tên tháng mở các nhóm sự kiện. |
| [Gantt](http://localhost:3100/gantt) | Xem 1, 2 hoặc 4 tuần. Thả thanh vào ngày muốn bắt đầu để dời lịch mà vẫn giữ số ngày. Bấm thanh để sửa tiến độ, ngày hoặc người thực hiện. |
| [Phân bổ](http://localhost:3100/workload) | Xem số giờ của từng người theo ngày. Bấm tên việc dưới hàng để điều chỉnh công sức hoặc phân công lại. |

![Bảng Kanban](../previews/kanban.png)

### Quản lý cột Kanban

Khung Kanban có chiều cao cố định theo màn hình. Cuộn dọc trong từng cột để xem thêm thẻ. Tiêu đề và nút **Thêm việc** luôn hiện, còn thanh ngang giúp mở các cột nằm ngoài màn hình.

Mở nút **Quản lý cột** trên thanh công cụ để thêm cột trạng thái, đổi tên và dùng mũi tên để đổi thứ tự. Bấm **Lưu** để áp dụng. Bật **Đồng bộ màu nhãn trạng thái với màu cột** để dùng cùng màu trong Danh sách việc. Tên và thứ tự mới cũng hiện trong các menu chọn trạng thái.

Mở **⋮** ở đầu cột rồi chọn một trong tám ô ở mục **Màu cột**. Dải màu, nền, số việc và thanh tiến độ của cột đổi cùng nhau. Màu nhãn trên từng thẻ vẫn biểu thị loại công việc. Chọn **Đặt lại màu** để khôi phục riêng cột đó.

Màu mặc định là san hô cho Cần làm, tím cho Đang làm, vàng cho Chờ duyệt và xanh lá cho Hoàn thành. Trình duyệt lưu lựa chọn riêng tại `sneat.kanban.colors`. Truyền màu qua `options.laneColors` và khóa lưu qua `options.colorKey` của `WorkManager`. Xem [hướng dẫn tích hợp](su-dung-ui.md).

Khi thanh bên thu gọn, chỉ các biểu tượng điều hướng còn hiển thị. Rê chuột lên thanh bên hoặc nhấn Tab tới logo để mở tạm. Chọn mũi tên ở mép thanh bên để mở cố định. Các nhóm đã mở giữ nguyên khi chuyển trang.

Xem thêm [Kanban nền tối](../previews/kanban-dark.png), [Kanban trên điện thoại](../previews/kanban-mobile.png), [lịch nền tối](../previews/calendar-dark.png) và [ví dụ menu mở phía trên ô nhập](../previews/select.png).

## Cách tính và lưu dữ liệu

- Công việc có ngày bắt đầu và ngày kết thúc, tính cả hai ngày. Lịch hiển thị thêm các sự kiện. Với sự kiện cả ngày, bộ chuyển đổi của FullCalendar cộng một ngày khi hiển thị vì thư viện dùng mốc kết thúc loại trừ.
- Số giờ mỗi ngày của một người bằng **tổng giờ dự kiến chia cho số người được giao rồi chia cho số ngày**. Ví dụ, việc 24 giờ giao cho hai người trong ba ngày tương ứng 4 giờ mỗi người mỗi ngày. Phép tính mẫu gồm cuối tuần, chưa trừ nghỉ lễ hay ngày nghỉ riêng. Mốc màu lần lượt là đến 4 giờ, trên 4 đến 8 giờ và trên 8 giờ. Việc chưa giao không cộng vào giờ của ai.
- Khi chưa lưu, các việc và sự kiện minh họa được tạo quanh ngày hiện tại. Các thay đổi được lưu tại `sneat.work.v2` trong localStorage. Nếu chưa có khóa mới, ứng dụng đọc các thẻ tại `sneat.tasks` và sự kiện tại `sneat.events`. Khóa cũ được giữ lại. Tab khác trên cùng địa chỉ nhận thay đổi qua sự kiện `storage`.
- Tiêu đề và bình luận đã lưu giữ nguyên ngôn ngữ người nhập. Khi có dữ liệu đã lưu, chuyển giao diện Anh/Việt sẽ dịch nhãn và định dạng lại lịch. Bản chạy trên cổng 3100 và 3103 có bộ nhớ trình duyệt riêng.
- Dữ liệu mẫu không đồng bộ giữa các máy. Chưa có máy chủ xác thực, phân quyền thực tế, xử lý đồng thời hoặc tải ảnh lên dịch vụ lưu trữ. Khi hai tab cùng ghi, lần lưu sau cùng được giữ lại.

## Dùng lại bảng dữ liệu

[Người dùng](http://localhost:3100/users), [vai trò](http://localhost:3100/roles), [sản phẩm](http://localhost:3100/products) và danh sách việc dùng chung `DataGrid`. Bấm tiêu đề cột để sắp xếp, nút thu gọn để đổi mật độ, **Cột** để chọn trường cần xem và **Xuất CSV** để tải dữ liệu. Ô chọn ở đầu bảng chọn trang hiện tại. Nếu đã chọn hàng, tệp chỉ chứa những hàng được chọn trong kết quả lọc. Nếu chưa chọn, tệp chứa tất cả kết quả theo thứ tự sắp xếp.

```tsx
"use client"
import { DataGrid, type GridColumn } from "@/ui/data-grid"

type Customer = { id: string; name: string; orders: number }
const columns: GridColumn<Customer>[] = [
  { id: "name", title: "Khách hàng", value: row => row.name },
  { id: "orders", title: "Đơn hàng", numeric: true, value: row => row.orders },
]

export function CustomerTable({ rows }: { rows: Customer[] }) {
  return <DataGrid label="Khách hàng" rows={rows} columns={columns} idOf={row => row.id} />
}
```

Dùng `render` để vẽ nội dung riêng cho một ô. Dùng `exportFields` nếu một ô chứa nhiều giá trị cần tách thành nhiều cột CSV, ví dụ họ tên và email. Truyền `actions` cho từng hàng, `bulk` cho nhóm đã chọn và `emptyAction` cho trạng thái trống. Dùng mã bản ghi ổn định cho `idOf`. Bảng hiện lọc và phân trang trên trình duyệt.

## Tổ chức mã

| Đường dẫn | Phạm vi |
| --- | --- |
| `src/app` | Layout gốc, providers, CSS và các đường dẫn Next.js. |
| `src/features/navigation.ts`, `src/features/screen.tsx` | Đăng ký điều hướng, tìm kiếm trang và ánh xạ đường dẫn tới màn hình. |
| `src/ui` | Thành phần dùng chung, theme và các trường nhập liệu. |
| `src/ui/overlays/position.ts`, `src/ui/styles/overlays.css` | Neo menu, tự chọn hướng, giới hạn chiều cao, khoảng cách nhãn nổi và thanh cuộn. |
| `src/ui/data-grid` | Bảng TanStack, thanh công cụ, phân trang, xuất CSV và kiểu bảng. |
| `src/ui/work/model.ts`, `src/modules/work/fixtures.ts`, `src/modules/work/use-work.ts` | Mô hình, quy tắc tiến độ, dữ liệu mẫu và cơ chế đọc ghi. |
| `src/ui/work/components.tsx`, `views/` | Trình sửa dùng chung và các cách trình bày công việc. Gantt và phân bổ dùng chung trục ngày. |
| `src/modules/catalog` | Sản phẩm, danh mục, lưu nháp, xem trước ảnh và biểu mẫu giá bán. |
| `src/modules/directory` | Người dùng, vai trò, quyền và dữ liệu người dùng mẫu. |
| `src/modules/communications` | Mẫu thư và trò chuyện. |

Để thêm một nghiệp vụ, tạo thư mục riêng trong `src/modules`, đặt kiểu dữ liệu và phép tính trong `model.ts`, đưa phần đọc ghi vào một hook và truyền dữ liệu cùng các thao tác xuống màn hình. Thành phần dùng được ở nhiều nghiệp vụ nên đặt trong `src/ui`. Đăng ký màn mới ở hai tệp điều hướng kể trên và nhập CSS cần thiết trong layout gốc.

Khi nối API thật, thay cơ chế lưu trong `use-work.ts` và các chỗ gọi `useStored` trong từng module. Dùng mã người dùng từ máy chủ thay cho chỉ số trong danh sách mẫu. Kiểm tra quyền ở phía máy chủ và xử lý trạng thái tải, lỗi, xung đột dữ liệu cùng việc tải ảnh. Lưu nháp sản phẩm hiện chỉ cần tên. Ảnh được xem trước trong phiên sửa, thông tin chữ và giá được lưu tại trình duyệt.

## Kiểm tra giao diện

Chạy `npm run typecheck`, `npm run build` và `npm test`. Xem các tình huống trong `tests/management.spec.ts`, `tests/overlays.spec.ts`, `tests/visual-stability.spec.ts` và `tests/motion.spec.ts`. Kiểm tra thêm với cửa sổ hẹp, giao diện tối, điều hướng bàn phím và giảm chuyển động.

Bố cục có tham khảo [Kanban](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/kanban), [lịch](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/calendar) và [danh sách người dùng](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/user/list) của Sneat. Gantt và phân bổ là phần mở rộng viết trong dự án này.
