# Nguồn và quy ước dữ liệu — Lịch Vạn Sự

Tài liệu này ghi rõ căn cứ dùng trong ứng dụng và các giới hạn hiện tại. Không coi thuật toán dân gian là dự báo khoa học.

## 1. Lịch âm Việt Nam, ngày Can Chi và tiết khí

- Thuật toán chuyển đổi âm-dương lịch: Hồ Ngọc Đức, *Thuật toán tính âm lịch*; lịch Việt cần dùng múi giờ UTC+7.
- Quy tắc tháng âm dựa vào thời điểm sóc và trung khí; tháng 11 chứa Đông chí; tháng nhuận xác định theo trung khí.
- Nguồn đối chiếu: [Hồ Ngọc Đức — thuật toán âm lịch](https://ai.saromalang.com/calrules.html), [Stellarium — VietnameseCalendar](https://stellarium.org/doc/23.0/group__calendars.html).

## 2. Lịch pháp và sách chọn ngày Việt Nam

- Viện Nghiên cứu Hán Nôm ghi nhận các bộ lịch chính thức thời Nguyễn như *Đại Nam Hiệp Kỷ Lịch*, *Khâm Định Vạn Niên Thư*, và các sách trạch cát dân gian như *Ngọc Hạp Thông Thư*, *Ngọc Hạp Toản Yếu*, *Hiệp Kỷ Biện Phương*.
- Bản khắc in *Ngọc Hạp Toản Yếu Thông Dụng*, Hà Nội, 1926, do Thư viện Quốc gia Việt Nam lưu giữ: [bản số hóa NLVNPF-0837, R.2227](https://lib.nomfoundation.org/collection/1/volume/1047/).
- Bản khắc in *Tăng Bổ Tuyển Trạch Thông Thư Quảng Ngọc Hạp Ký*, 1920: [bản số hóa NLVNPF-0422, R.60](https://lib.nomfoundation.org/collection/1/volume/577/).
- Nghiên cứu lịch sử và văn bản lịch Việt: [Tạp chí Hán Nôm — Lê Thành Lân, “Về việc biên soạn cuốn lịch 2000 năm của Việt Nam”](https://hannom.vass.gov.vn/web/tchn/DATA1/9002v.htm), [Nguyễn Công Việt, “Sơ lược về 24 tiết khí trong Đại Nam Hiệp Kỷ Lịch thời Nguyễn”](https://hannom.vass.gov.vn/web/tchn/DATA1/0506v.htm), [“Sơ lược về Nhị thập bát tú trong tài liệu lịch pháp Hán Nôm”](https://hannom.vass.gov.vn/nghien-cuu-van-ban/so-luoc-ve-nhi-thap-bat-tu-trong-tai-lieu-lich-phap-han-nom-tap-chi-han-nom-so-1-80-2007-506112).

## 3. Quy tắc đang được ứng dụng tính

- Hoàng Đạo / Hắc Đạo: vòng 12 thần theo tháng âm và địa chi ngày; không đồng nhất với 12 Trực.
- Giờ Hoàng Đạo: sáu địa chi giờ theo địa chi ngày.
- 12 Trực: tính từ nguyệt kiến theo tiết khí hiện hành; ngày đổi Trực theo chu kỳ Kiến–Trừ–Mãn–Bình–Định–Chấp–Phá–Nguy–Thành–Thu–Khai–Bế.
- Can Chi tháng và 12 Trực dùng nguyệt kiến theo tiết khí, không lấy tháng âm thay thế.
- Nhị Thập Bát Tú: chu kỳ 28 ngày; kết quả tốt/xấu là diễn giải truyền thống, có thể khác nhau giữa các bản lịch.
- Giờ Lý Thuần Phong: sáu khắc, mỗi khắc ghép hai giờ địa chi; công thức dùng ngày âm, tháng âm và số khắc.
- Hạc Thần, Hỷ Thần, Tài Thần: phương vị theo bảng dân gian; không phải chỉ dẫn an toàn thực tế.
- Tam Nương, Nguyệt Kỵ, Dương Công kỵ nhật, Sát Chủ và Bành Tổ bách kỵ: quy tắc lịch dân gian, cần ghi rõ trường phái/bản lịch khi có dị bản.

## 4. Giới hạn cần giữ minh bạch

- Danh sách cát tinh/hung tinh đầy đủ của hệ *Ngọc Hạp Thông Thư* chưa được nhập thành bảng tính đã đối chiếu từng ô với bản scan gốc. Ứng dụng chỉ hiển thị Thần ngày Hoàng/Hắc Đạo trong phần sao hiện có; không giả lập danh sách 62 sao.
- Chưa có căn cứ đủ chắc để tạo quy tắc riêng cho hướng/giờ trở về. Ứng dụng không tự suy ra điều này từ hướng xuất hành.
- Quan hệ địa chi như lục hợp, tam hợp, xung, hình, hại, phá là quan hệ trong hệ Can Chi; không phải phán quyết về cá nhân.
- Các kết quả ngày tốt/xấu là tư liệu tập tục chọn ngày, không chứng minh khả năng dự báo may rủi và không thay thế đánh giá thực tế, y tế, pháp lý hay an toàn.
