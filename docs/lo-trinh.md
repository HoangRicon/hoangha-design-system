# Lộ trình phát triển frontend

Mục tiêu là dùng cùng một gói UI cho nhiều hệ thống và nâng cấp từng ứng dụng theo phiên bản. Các mục sau v1.0.0 là đề xuất, chưa có ngày phát hành.

## v1.0.0 · Hiện có

- Gói `@hoangha/ui` gồm component, token, cấu hình mặc định và kiểu TypeScript. App chính dùng mã nguồn trong `src/ui`. Frontend mới dùng gói đã đóng phiên bản.
- Lệnh `npm run create:fe -- ../ten-app` tạo dự án Next.js độc lập. Ví dụ xử lý phiếu có form, Kanban, danh sách, lịch, Gantt và phân bổ.
- Bốn mẫu giao diện, cấu hình cục bộ, nhãn nổi, loading, skeleton, chế độ tối, hỗ trợ giảm chuyển động và tiếng Việt.
- Màn đăng nhập, phân quyền và dữ liệu ở ứng dụng demo chỉ dùng để minh họa.

## Ưu tiên tiếp theo

| Mốc đề xuất | Việc cần làm | Điều kiện hoàn thành |
| --- | --- | --- |
| 1.1 · Dữ liệu thật | Thêm ví dụ kết nối API, tìm kiếm có hủy truy vấn, phân trang máy chủ, tải lại và xử lý lỗi khi lưu | Một danh sách có thể đổi từ dữ liệu mẫu sang API qua lớp ánh xạ. Khi lưu lỗi, giữ dữ liệu đang nhập và cho thử lại |
| 1.2 · Khung quản trị | Cấu hình sidebar, tìm kiếm, breadcrumb và quyền theo từng ứng dụng. Bổ sung ví dụ phiên đăng nhập và kiểm tra quyền ở máy chủ | Hai ứng dụng dùng cùng khung nhưng khác tên, menu và vai trò. Người thiếu quyền không thể lấy dữ liệu bằng URL trực tiếp |
| 1.3 · Màn hình nghiệp vụ | Thêm bộ lọc lưu được, cột tùy chỉnh, lịch làm việc và ánh xạ trạng thái bằng ID ổn định | Đổi thứ tự nhân sự hoặc cột không làm thay đổi công việc cũ |
| 1.4 · Chất lượng và phát hành | Tự động kiểm tra hình ảnh, bàn phím, độ tương phản, RTL và thử cài gói trong dự án trống | Mỗi bản phát hành có ghi chú nâng cấp, gói cài đặt, starter và kết quả kiểm thử |

## Nguyên tắc khi mở rộng

1. Nếu thay đổi chỉ liên quan đến tên, màu, nhãn, cột hay phân loại, sửa cấu hình của ứng dụng.
2. Nếu quy tắc chỉ thuộc một nghiệp vụ, giữ tại module của ứng dụng. Ví dụ kiểm tra hạn mức xuất kho thuộc ứng dụng kho.
3. Nếu hai ứng dụng cần cùng hành vi, tách phần chung vào `src/ui`, khai báo kiểu, ví dụ và kiểm thử. Gói UI không nhập tên đường dẫn Next.js hoặc dữ liệu từ demo.
4. Phát hành bản vá cho sửa lỗi tương thích, bản minor cho tùy chọn mới và bản major khi đổi interface gây vỡ mã cũ. Không ghi đè tệp tgz đã phát hành.

## Nâng cấp một hệ thống

- Tải gói phiên bản mới vào `vendor/`. Chạy `npm install ./vendor/hoangha-ui-X.Y.Z.tgz` với số phiên bản thật.
- Kiểm tra form, menu, giao diện tối, màn hình nhỏ và các quy trình nghiệp vụ chính. Chạy `npm run typecheck` và `npm run build`.
- Commit manifest, lockfile và gói cùng nhau. Nếu cần khôi phục, quay về commit trước rồi chạy `npm ci`.
