# Đối chiếu sidebar Sneat MUI và thư viện Next.js

Đã mở bằng trình duyệt ngày 16/12/2026. Mỗi dòng tương ứng một liên kết trong menu. Đã đối chiếu URL đích của 83 liên kết trên demo và 39 liên kết trong tài liệu giao diện. Hai menu có một số đích trùng nhau, tổng cộng 118 URL khác nhau.

Cột cuối ghi phạm vi triển khai trong dự án. Màn nghiệp vụ sử dụng dữ liệu mẫu. Các trang thành phần có ví dụ tương tác được viết lại bằng React và có thể khác về dữ liệu, biến thể hoặc cách bố trí. Các đường dẫn localhost trong bảng dùng máy chủ phát triển ở cổng 3100.

- **Mẫu** là giao diện dựng lại để tái sử dụng. Những thao tác phụ thuộc backend, xác thực, gửi thư hoặc thanh toán thật cần tích hợp khi dùng trong ứng dụng.
- **Thư viện** là trang tra cứu hoặc nhóm ví dụ tương tác. Một số nhóm được gộp vào cùng một trang.
- **Bên ngoài** dẫn tới trang của nhà cung cấp. Không có biểu mẫu gửi yêu cầu hỗ trợ trong mã nguồn.

## Demo quản trị

| STT | Liên kết tham chiếu | Trang tại máy | Phạm vi |
| ---: | --- | --- | --- |
| 1 | [CRM](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/dashboards/crm) | [CRM](http://localhost:3100/crm) | Mẫu CRM, có thể đổi kiểu thẻ và chế độ màu |
| 2 | [Analytics](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/dashboards/analytics) | [Phân tích](http://localhost:3100/analytics) | Mẫu |
| 3 | [eCommerce](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/dashboards/ecommerce) | [Thương mại](http://localhost:3100/ecommerce) | Mẫu |
| 4 | [Academy](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/dashboards/academy) | [Học viện](http://localhost:3100/academy) | Mẫu |
| 5 | [Logistics](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/dashboards/logistics) | [Vận chuyển](http://localhost:3100/logistics) | Mẫu |
| 6 | [Landing](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/front-pages/landing-page) | [Trang giới thiệu](http://localhost:3100/landing) | Mẫu |
| 7 | [Pricing](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/front-pages/pricing) | [Bảng giá](http://localhost:3100/pricing) | Mẫu |
| 8 | [Payment](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/front-pages/payment) | [Thanh toán](http://localhost:3100/payment) | Mẫu thanh toán, không thu tiền |
| 9 | [Checkout](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/front-pages/checkout) | [Đặt hàng](http://localhost:3100/checkout) | Mẫu |
| 10 | [Help Center](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/front-pages/help-center) | [Trợ giúp](http://localhost:3100/help) | Mẫu |
| 11 | [Dashboard](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/dashboard) | [Thương mại](http://localhost:3100/ecommerce) | Mẫu dùng chung với dashboard thương mại |
| 12 | [List](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/products/list) | [Sản phẩm](http://localhost:3100/products) | Mẫu |
| 13 | [Add](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/products/add) | [Thêm sản phẩm](http://localhost:3100/add-product) | Mẫu |
| 14 | [Category](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/products/category) | [Danh mục](http://localhost:3100/categories) | Mẫu |
| 15 | [List](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/orders/list) | [Đơn hàng](http://localhost:3100/orders) | Mẫu |
| 16 | [Details](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/orders/details/5434) | [Chi tiết đơn hàng](http://localhost:3100/order-details) | Mẫu |
| 17 | [List](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/customers/list) | [Khách hàng](http://localhost:3100/customers) | Mẫu |
| 18 | [Details](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/customers/details/879861) | [Chi tiết khách hàng](http://localhost:3100/customer-details) | Mẫu |
| 19 | [Manage Reviews](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/manage-reviews) | [Đánh giá sản phẩm](http://localhost:3100/reviews) | Mẫu |
| 20 | [Referrals](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/referrals) | [Giới thiệu](http://localhost:3100/referrals) | Mẫu |
| 21 | [Settings](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/ecommerce/settings) | [Cấu hình cửa hàng](http://localhost:3100/store-settings) | Mẫu |
| 22 | [Dashboard](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/academy/dashboard) | [Học viện](http://localhost:3100/academy) | Mẫu dùng chung với dashboard học viện |
| 23 | [My Courses](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/academy/my-courses) | [Khóa học](http://localhost:3100/courses) | Mẫu |
| 24 | [Course Details](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/academy/course-details) | [Chi tiết khóa học](http://localhost:3100/course-details) | Mẫu |
| 25 | [Dashboard](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/logistics/dashboard) | [Vận chuyển](http://localhost:3100/logistics) | Mẫu dùng chung với dashboard vận chuyển |
| 26 | [Fleet](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/logistics/fleet) | [Đội xe](http://localhost:3100/fleet) | Mẫu |
| 27 | [Email](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/email) | [Thư điện tử](http://localhost:3100/email) | Mẫu |
| 28 | [Chat](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/chat) | [Trò chuyện](http://localhost:3100/chat) | Mẫu |
| 29 | [Calendar](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/calendar) | [Lịch](http://localhost:3100/calendar) | Mẫu |
| 30 | [Kanban](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/kanban) | [Kanban](http://localhost:3100/kanban) | Mẫu |
| 31 | [List](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/invoice/list) | [Danh sách hóa đơn](http://localhost:3100/invoice) | Mẫu |
| 32 | [Preview](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/invoice/preview/4987) | [Xem trước](http://localhost:3100/preview) | Mẫu |
| 33 | [Edit](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/invoice/edit/4987) | [Sửa hóa đơn](http://localhost:3100/edit-invoice) | Mẫu |
| 34 | [Add](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/invoice/add) | [Thêm hóa đơn](http://localhost:3100/add-invoice) | Mẫu |
| 35 | [List](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/user/list) | [Danh sách người dùng](http://localhost:3100/users) | Mẫu |
| 36 | [View](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/user/view) | [Chi tiết người dùng](http://localhost:3100/user-view) | Mẫu |
| 37 | [Roles](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/roles) | [Vai trò](http://localhost:3100/roles) | Mẫu |
| 38 | [Permissions](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/apps/permissions) | [Quyền hạn](http://localhost:3100/permissions) | Mẫu |
| 39 | [User Profile](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/user-profile) | [Hồ sơ](http://localhost:3100/profile) | Mẫu |
| 40 | [Account Settings](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/account-settings) | [Cài đặt tài khoản](http://localhost:3100/settings) | Mẫu |
| 41 | [FAQ](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/faq) | [Hỏi đáp](http://localhost:3100/faq) | Mẫu |
| 42 | [Pricing](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/pricing) | [Bảng giá](http://localhost:3100/pricing) | Dùng chung mẫu bảng giá |
| 43 | [Coming Soon](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/misc/coming-soon) | [Sắp ra mắt](http://localhost:3100/coming-soon) | Mẫu |
| 44 | [Under Maintenance](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/misc/under-maintenance) | [Bảo trì](http://localhost:3100/maintenance) | Mẫu |
| 45 | [Page Not Found - 404](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/misc/404-not-found) | [Lỗi](http://localhost:3100/error-page) | Mẫu |
| 46 | [Not Authorized - 401](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/misc/401-not-authorized) | [Không có quyền](http://localhost:3100/not-authorized) | Mẫu |
| 47 | [Login v1](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/login-v1) | [Đăng nhập](http://localhost:3100/login) | Mẫu |
| 48 | [Login v2](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/login-v2) | [Đăng nhập v2](http://localhost:3100/login-v2) | Mẫu |
| 49 | [Register v1](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/register-v1) | [Đăng ký](http://localhost:3100/register) | Mẫu |
| 50 | [Register v2](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/register-v2) | [Đăng ký v2](http://localhost:3100/register-v2) | Mẫu |
| 51 | [Register Multi-Steps](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/register-multi-steps) | [Đăng ký nhiều bước](http://localhost:3100/register-steps) | Mẫu đăng ký nhiều bước |
| 52 | [Verify Email v1](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/verify-email-v1) | [Xác nhận email](http://localhost:3100/verify-email) | Mẫu |
| 53 | [Verify Email v2](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/verify-email-v2) | [Xác nhận email v2](http://localhost:3100/verify-email-v2) | Mẫu |
| 54 | [Forgot Password v1](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/forgot-password-v1) | [Quên mật khẩu](http://localhost:3100/forgot-password) | Mẫu |
| 55 | [Forgot Password v2](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/forgot-password-v2) | [Quên mật khẩu v2](http://localhost:3100/forgot-password-v2) | Mẫu |
| 56 | [Reset Password v1](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/reset-password-v1) | [Đặt lại mật khẩu](http://localhost:3100/reset-password) | Mẫu |
| 57 | [Reset Password v2](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/reset-password-v2) | [Đặt lại mật khẩu v2](http://localhost:3100/reset-password-v2) | Mẫu |
| 58 | [Two Steps v1](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/two-steps-v1) | [Xác thực hai bước](http://localhost:3100/two-steps) | Mẫu |
| 59 | [Two Steps v2](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/auth/two-steps-v2) | [Xác thực hai bước v2](http://localhost:3100/two-steps-v2) | Mẫu |
| 60 | [Checkout](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/wizard-examples/checkout) | [Giỏ hàng](http://localhost:3100/cart-checkout) | Dùng chung luồng giỏ hàng và đặt hàng |
| 61 | [Property Listing](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/wizard-examples/property-listing) | [Đăng bất động sản](http://localhost:3100/property-listing) | Mẫu |
| 62 | [Create Deal](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/wizard-examples/create-deal) | [Tạo ưu đãi](http://localhost:3100/create-deal) | Mẫu |
| 63 | [Dialog Examples](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/dialog-examples) | [Ví dụ hộp thoại](http://localhost:3100/dialog-examples) | Thư viện và mẫu tương tác |
| 64 | [Basic](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/widget-examples/basic) | [Cơ bản](http://localhost:3100/cards) | Thư viện và mẫu tương tác |
| 65 | [Advanced](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/widget-examples/advanced) | [Nâng cao](http://localhost:3100/advanced-cards) | Thư viện và mẫu tương tác |
| 66 | [Statistics](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/widget-examples/statistics) | [Thống kê](http://localhost:3100/statistics) | Thư viện và mẫu tương tác |
| 67 | [Charts](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/widget-examples/charts) | [Thẻ biểu đồ](http://localhost:3100/chart-cards) | Thư viện và mẫu tương tác |
| 68 | [Gamification](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/widget-examples/gamification) | [Thành tích](http://localhost:3100/gamification) | Thư viện và mẫu tương tác |
| 69 | [Actions](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/pages/widget-examples/actions) | [Thao tác](http://localhost:3100/card-actions) | Thư viện và mẫu tương tác |
| 70 | [Form Layouts](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/forms/form-layouts) | [Bố cục biểu mẫu](http://localhost:3100/forms) | Thư viện và mẫu tương tác |
| 71 | [Form Validation](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/forms/form-validation) | [Kiểm tra dữ liệu](http://localhost:3100/validation) | Thư viện và mẫu tương tác |
| 72 | [Form Wizard](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/forms/form-wizard) | [Biểu mẫu nhiều bước](http://localhost:3100/form-wizard) | Thư viện và mẫu tương tác |
| 73 | [React Table](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/react-table) | [Bảng React](http://localhost:3100/react-table) | Thư viện TanStack Table, tìm kiếm, sắp xếp, ẩn cột, chọn, sửa, phân trang |
| 74 | [Form Elements](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements) | [Hệ thống thiết kế](http://localhost:3100/design-system) | Thư viện, mở nhóm Trường dữ liệu |
| 75 | [MUI Tables](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/mui-table) | [Bảng MUI](http://localhost:3100/mui-table) | Thư viện, 6 kiểu bảng |
| 76 | [Apex](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/charts/apex-charts) | [Biểu đồ phân tích](http://localhost:3100/analytics-charts) | Biểu đồ phân tích dùng Recharts, chưa tích hợp ApexCharts |
| 77 | [Recharts](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/demo-1/en/charts/recharts) | [Recharts](http://localhost:3100/recharts) | Thư viện, 6 biểu đồ Recharts và chú giải tương tác |
| 78 | [Foundation](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/foundation) | [Hệ thống thiết kế](http://localhost:3100/design-system) | Thư viện, mở nhóm Nền tảng |
| 79 | [Components](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components) | [Hệ thống thiết kế](http://localhost:3100/design-system) | Thư viện, mở nhóm Thành phần |
| 80 | [Menu Examples](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/menu-examples/overview) | [Bố cục](http://localhost:3100/layouts) | Mẫu bố cục menu dọc, ngang và thu gọn |
| 81 | [Raise Support](https://themeselection.com/support) | — | Bên ngoài, hỗ trợ của nhà cung cấp |
| 82 | [Documentation](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation) | [Tài liệu](http://localhost:3100/docs) | Tài liệu dự án tại máy |
| 83 | [External Link](https://themeselection.com/) | — | Bên ngoài, trang nhà cung cấp |

## Tài liệu giao diện

| STT | Liên kết tham chiếu | Trang tại máy | Phạm vi |
| ---: | --- | --- | --- |
| 1 | [Foundation](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/foundation) | [Hệ thống thiết kế](http://localhost:3100/design-system) | Mục lục nhóm Nền tảng |
| 2 | [Colors](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/foundation/colors) | [Bảng màu](http://localhost:3100/colors) | 6 màu, 3 sắc độ, 5 mức trong suốt, sao chép mã |
| 3 | [Typography](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/foundation/typography) | [Kiểu chữ](http://localhost:3100/typography) | Tiêu đề, nội dung, phụ đề, độ đậm và màu |
| 4 | [Shadows](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/foundation/shadows) | [Đổ bóng](http://localhost:3100/shadows) | 24 cấp độ, bóng ngữ nghĩa và bóng màu |
| 5 | [Icons](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/foundation/icons) | [Biểu tượng](http://localhost:3100/icons) | Bộ Boxicons có tìm kiếm và sao chép, khác thư viện biểu tượng tham chiếu |
| 6 | [Components](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components) | [Hệ thống thiết kế](http://localhost:3100/design-system) | Mục lục nhóm Thành phần |
| 7 | [Form Elements](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements) | [Hệ thống thiết kế](http://localhost:3100/design-system) | Mục lục nhóm Trường dữ liệu |
| 8 | [MUI Table](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/mui-table) | [Bảng MUI](http://localhost:3100/mui-table) | Cơ bản, gọn, cố định tiêu đề, thu gọn, gộp ô, tùy biến |
| 9 | [Accordion](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/accordion) | [Nội dung thu gọn](http://localhost:3100/accordion) | Đóng mở, điều khiển, viền, thao tác bổ sung |
| 10 | [Alerts](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/alerts) | [Cảnh báo](http://localhost:3100/alerts) | Màu, viền, nền, mô tả, hoàn tác, đóng |
| 11 | [Avatars](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/avatars) | [Ảnh đại diện](http://localhost:3100/avatars) | Ảnh, chữ, biểu tượng, hình dạng, trạng thái và nhóm |
| 12 | [Badges](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/badges) | [Nhãn](http://localhost:3100/badges) | Số, chấm, vị trí, giới hạn và ẩn hiện |
| 13 | [Buttons](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/buttons) | [Nút bấm](http://localhost:3100/buttons) | Màu, nền, viền, chữ, biểu tượng, kích thước, nút nổi |
| 14 | [Button Groups](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/button-group) | [Nhóm nút](http://localhost:3100/button-groups) | Ngang, dọc, chọn một, nhiều lựa chọn và nút tách |
| 15 | [Chips](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/chips) | [Thẻ lựa chọn](http://localhost:3100/chips) | Có ảnh, màu, biểu tượng, chọn và xóa |
| 16 | [Dialogs](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/dialogs) | [Hộp thoại](http://localhost:3100/dialogs) | Xác nhận, biểu mẫu, kích thước, cuộn và toàn màn hình |
| 17 | [List](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/list) | [Danh sách](http://localhost:3100/lists) | Rút gọn, lồng nhau, hộp kiểm, công tắc, tiến độ |
| 18 | [Menu](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/menu) | [Menu thả xuống](http://localhost:3100/dropdowns) | Menu chọn mục, menu ngữ cảnh và cuộn |
| 19 | [Pagination](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/pagination) | [Phân trang](http://localhost:3100/pagination) | Viền, hình dạng, kích thước, điều hướng và số trang lớn |
| 20 | [Progress](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/progress) | [Tiến độ](http://localhost:3100/progress) | Thanh và vòng, xác định, vô định, bộ đệm, phần trăm. Xem thêm /loading |
| 21 | [Ratings](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/ratings) | [Đánh giá](http://localhost:3100/ratings) | Nửa sao, kích cỡ, biểu tượng và di chuột |
| 22 | [Snackbar](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/snackbar) | [Thông báo nhanh](http://localhost:3100/snackbar) | Vị trí, hàng đợi, cảnh báo và chuyển động |
| 23 | [Swiper](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/swiper) | [Trình chiếu](http://localhost:3100/carousel) | Keen Slider, ảnh thu nhỏ, nhiều ảnh, dọc, tự chạy, thu phóng |
| 24 | [Tabs](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/tabs) | [Thẻ tab](http://localhost:3100/tabs) | Có biểu tượng, màu, căn giữa, toàn chiều rộng, dọc |
| 25 | [Timeline](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/timeline) | [Dòng thời gian](http://localhost:3100/timeline) | Dọc, đặc, viền và căn giữa |
| 26 | [Toasts](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/toasts) | [Thông báo](http://localhost:3100/toasts) | Thông báo nhiều dòng, đang lưu, tự đóng, cố định, vị trí và chuyển động bằng React và CSS |
| 27 | [More](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/components/more) | [Thành phần khác](http://localhost:3100/more) | Thanh ứng dụng, điều hướng dưới, lớp phủ, nút nhanh, cây và phân cách |
| 28 | [Text Field](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/text-field) | [Ô nhập liệu](http://localhost:3100/inputs) | Nhãn nổi, kiểu viền, nền, gạch chân, màu, kích thước, lỗi, tiền tố và hậu tố |
| 29 | [Select](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/select) | [Danh sách chọn](http://localhost:3100/select) | Đơn, nhiều, nhóm, tùy chọn gốc và hộp thoại |
| 30 | [Checkbox](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/checkbox) | [Hộp kiểm](http://localhost:3100/checkbox) | Trạng thái trung gian, điều khiển, màu, kích thước và kiểm tra |
| 31 | [Radio](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/radio) | [Chọn một](http://localhost:3100/radio) | Nhóm, trạng thái, biểu tượng, màu và bố trí |
| 32 | [Custom Inputs](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/custom-inputs) | [Thẻ lựa chọn](http://localhost:3100/custom-inputs) | Thẻ đơn và nhiều, ngang, dọc, hình và biểu tượng |
| 33 | [Textarea](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/textarea) | [Đoạn văn bản](http://localhost:3100/textarea) | Nhiều dòng cố định hoặc tự giãn |
| 34 | [Autocomplete](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/autocomplete) | [Combobox tìm kiếm](http://localhost:3100/autocomplete) | Không dấu, chọn nhiều, phân nhóm, bất đồng bộ, cố định, tạo thẻ và quốc gia |
| 35 | [Date & Time Pickers](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/pickers) | [Chọn ngày và giờ](http://localhost:3100/pickers) | MUI X Date Pickers, giờ, ngày, khoảng ngày, giới hạn, loại trừ và chọn quý |
| 36 | [Switch](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/switch) | [Công tắc](http://localhost:3100/switch) | Kích thước, màu, vị trí nhãn và tùy biến |
| 37 | [File Uploader](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/file-uploader) | [Tải tệp](http://localhost:3100/file-uploader) | React Dropzone, kiểm tra định dạng, số lượng, dung lượng và xóa tệp cục bộ |
| 38 | [Editor](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/editor) | [Soạn thảo](http://localhost:3100/editor) | Tiptap cơ bản và nâng cao, xuất HTML |
| 39 | [Slider](https://demos.themeselection.com/sneat-mui-nextjs-admin-template/documentation/docs/user-interface/form-elements/slider) | [Thanh trượt](http://localhost:3100/slider) | Khoảng, bước, khoảng cách tối thiểu, mốc, chiều dọc và màu |
