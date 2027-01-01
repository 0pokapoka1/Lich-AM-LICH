# Lịch Vạn Sự — Android & iOS

Dự án đóng gói giao diện HTML hiện có thành ứng dụng di động bằng Capacitor. Giao diện và mã lịch trong `www/index.html` được giữ nguyên làm nội dung WebView.

## Yêu cầu
- Node.js 22+
- Android: Android Studio và Android SDK
- iOS: macOS và Xcode (không thể build iOS trên Windows)

## Chạy trên máy

```bash
npm ci
npm run build
npx cap add android
npx @capawesome/capacitor-assets generate --android
npx cap sync android
# Trên macOS, nếu build iOS:
npx cap add ios
npx @capawesome/capacitor-assets generate --ios
npx cap sync ios
```

`npm run build` kiểm tra cú pháp HTML/JavaScript, tham chiếu DOM, bảng dữ liệu lịch và chạy kiểm thử khứ hồi toàn bộ ngày dương lịch 1900–2100 cùng các ngày âm có thể chuyển đổi trong hai năm biên 1899–2100. Font web có fallback hệ thống để giao diện vẫn hiển thị khi không có mạng.

Mở dự án native bằng `npm run android` hoặc `npm run ios`.

## GitHub Actions
Workflow `.github/workflows/mobile-build.yml` tạo Android debug APK và iOS Simulator artifact khi push lên main, nhánh fix/release hoặc chạy thủ công; quy trình tự tạo lockfile và sinh icon/splash cho từng nền tảng. iOS Simulator artifact không phải IPA để cài lên iPhone thật. Android debug APK cũng chưa phải bản phát hành Google Play; cần ký release/AAB.

## Phát hành
Muốn phát hành iOS cần Apple Developer account, signing/provisioning và archive trên macOS. Icon, splash screen và font offline đã có nguồn trong repo, được sinh trong CI. Trước khi phát hành chính thức vẫn cần kiểm thử cài đặt/giao diện trên thiết bị Android và iPhone thật, kiểm tra quyền riêng tư, và cấu hình ký bản phát hành.

## Ghi chú
Đây là lớp vỏ native dùng Capacitor; thuật toán và dữ liệu lịch bên trong HTML vẫn là mã nguồn web hiện tại.


### Biểu tượng ứng dụng, màn hình khởi động và font offline

- Logo vector gốc nằm tại `assets/logo.svg`. CI tự tạo icon ứng dụng và splash screen cho Android/iOS bằng `@capawesome/capacitor-assets` sau khi tạo dự án native.
- Bản web có favicon SVG và `manifest.webmanifest` cục bộ để hỗ trợ cài đặt từ trình duyệt.
- Font dùng font hệ thống có sẵn trên thiết bị; ứng dụng không còn gọi Google Fonts nên chữ vẫn hiển thị khi không có mạng.
- Dữ liệu lịch và giao diện chính được đóng gói cục bộ. Các liên kết ngoài hoặc tính năng trực tuyến bổ sung trong tương lai không mặc nhiên hoạt động offline.
