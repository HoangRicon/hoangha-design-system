# Frontend quản lý dịch vụ

Dùng Node.js 24 và npm. Trong bản ZIP có sẵn thư viện ở thư mục vendor, chạy `npm ci` rồi `npm run dev`. Nếu vừa tạo dự án bằng `npm run create:fe`, chạy `npm install` lần đầu để tạo package-lock.json. Khi chạy trực tiếp từ examples/next của kho gốc, chạy `npm run pack:ui` tại gốc trước.

1. Đổi tên, màu, kiểu hiển thị, nhân sự, trạng thái và danh mục trong [app/settings.ts](app/settings.ts). Đổi biểu tượng tab ở [app/icon.svg](app/icon.svg).
2. Thay [app/page.tsx](app/page.tsx) bằng màn hình nghiệp vụ của bạn. Ví dụ đang giữ danh sách phiếu trong React. Tải lại trang sẽ xóa các phiếu.
3. Kết nối API trong ứng dụng chủ. Ánh xạ ID trạng thái và thành viên sang chỉ số mà WorkManager sử dụng. Xử lý lỗi lưu và phân quyền tại máy chủ trước khi triển khai.
4. Giữ gói tgz trong vendor và commit package-lock.json cùng mã ứng dụng. Chạy `npm run typecheck`, `npm run build` và `npm start` để kiểm tra bản production.

[Hướng dẫn thư viện](https://github.com/HoangRicon/hoangha-design-system/blob/main/docs/su-dung-ui.md)
