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
- Bảng Bành Tổ Bách Kỵ đối chiếu với khẩu quyết trong *Hiệp Kỷ Biện Phương Thư*, quyển 10, mục Bách Kỵ Nhật; cần phân biệt bản 22 câu lưu truyền và 15 câu được Hiệp Kỷ giữ lại. [Bài đối chiếu văn bản và nguyên văn Hán](https://aihuyenhoc.com/banh-to-bach-ky).
- Nghiên cứu lịch sử và văn bản lịch Việt: [Tạp chí Hán Nôm — Lê Thành Lân, “Về việc biên soạn cuốn lịch 2000 năm của Việt Nam”](https://hannom.vass.gov.vn/web/tchn/DATA1/9002v.htm), [Nguyễn Công Việt, “Sơ lược về 24 tiết khí trong Đại Nam Hiệp Kỷ Lịch thời Nguyễn”](https://hannom.vass.gov.vn/web/tchn/DATA1/0506v.htm), [“Sơ lược về Nhị thập bát tú trong tài liệu lịch pháp Hán Nôm”](https://hannom.vass.gov.vn/nghien-cuu-van-ban/so-luoc-ve-nhi-thap-bat-tu-trong-tai-lieu-lich-phap-han-nom-tap-chi-han-nom-so-1-80-2007-506112).

## 3. Quy tắc đang được ứng dụng tính

- Hoàng Đạo / Hắc Đạo: vòng 12 thần theo tháng âm và địa chi ngày; không đồng nhất với 12 Trực.
- Giờ Hoàng Đạo: sáu địa chi giờ theo địa chi ngày.
- 12 Trực: tính từ nguyệt kiến theo tiết khí hiện hành; ngày đổi Trực theo chu kỳ Kiến–Trừ–Mãn–Bình–Định–Chấp–Phá–Nguy–Thành–Thu–Khai–Bế. Phân loại chung theo Điều 105 của *Một trăm điều nên biết về phong tục Việt Nam*: Kiến, Mãn, Bình, Định, Thành, Khai tốt; Trừ, Chấp, Thu bình; Phá, Nguy, Bế xấu. Cẩm nang và phần thông tin ngày phải dùng chung bảng TRUC_RATINGS, không tự tạo nhóm riêng.
- Can Chi năm/tháng trên lịch âm đi theo năm/tháng âm lịch; không đồng nhất với trụ năm/tháng Bát Tự. Riêng 12 Trực và thần sát phụ thuộc nguyệt kiến theo tiết khí hiện hành. Vì vậy Can Chi tháng và Trực có thể đổi mốc khác nhau quanh tiết khí.
- Nhị Thập Bát Tú: chu kỳ 28 ngày; kết quả tốt/xấu là diễn giải truyền thống, có thể khác nhau giữa các bản lịch. Tên trong bảng ứng dụng dùng “Bích Thủy Du” và “Tỉnh Mộc Hãn”; có dị bản phiên âm như “Bích Thủy Dư”, nhưng không đổi “Hãn” thành “Hàn”. Tham khảo [bảng Nhị Thập Bát Tú của VACA](https://www.thienvanvietnam.org/TVHPD/TVHPD_NhiThapBatTu.htm) và [bảng tra 28 tú](https://kinhdichphongthuy.com/khoa-hoc/huyen-hoc-nhap-mon/nhi-thap-bat-tu).
- Giờ Lục Nhâm thời khóa (thường gọi giờ Lý Thuần Phong): sáu khắc, mỗi khắc ghép hai giờ địa chi; chỉ số là (ngày âm + tháng âm + số khắc 0–5 − 2) mod 6. Thứ tự dùng theo đối chiếu Ngọc Hạp Ký là Đại An, Lưu Niên, Tốc Hỷ, Xích Khẩu, Tiểu Cát, Tuyệt Lộ. Có lịch đảo Lưu Niên/Tốc Hỷ; ứng dụng chọn thứ tự này và ghi rõ. Chưa có chứng cứ chắc chắn Lý Thuần Phong là tác giả của phép này. Nguồn đối chiếu: [Thiên Lịch — giờ xuất hành theo Lý Thuần Phong](https://thienlich.com/thu-vien/gio-xuat-hanh-theo-ly-thuan-phong), [Lịch Trăng — phương pháp và nguồn](https://lichtrang.vn/phuong-phap).
- Giờ Hoàng Đạo theo khẩu quyết “Đạo viễn kỷ thời thông đạt / Lộ dao hà nhật hoàn trình”: 12 chữ ứng với 12 giờ; sáu chữ Đạo, Viễn, Thông, Đạt, Dao, Hoàn là các giờ Hoàng Đạo. Ứng dụng hiển thị riêng giờ mang chữ Dao và Hoàn để tra cứu hoàn trình, không tự suy ra hướng trở về. Nguồn: *Việt Nam phong tục* (Phan Kế Bính), mục “Xem ngày kén giờ”, và bản *Thông Thư* có bảng tính giờ.
- Hỷ Thần: bảng theo Can ngày dùng trong ứng dụng là Giáp/Kỷ: Đông Bắc; Ất/Canh: Tây Bắc; Bính/Tân: Tây Nam; Đinh/Nhâm: Chính Nam; Mậu/Quý: Đông Nam.
- Tài Thần: ứng dụng chọn bảng được ghi trong truyền thống Ngọc Hạp thông thư: Giáp/Ất: Đông Bắc; Bính/Đinh: Tây Nam; Mậu/Kỷ: Chính Bắc; Canh/Tân: Chính Đông; Nhâm/Quý: Chính Nam. Một số lịch hiện hành dùng bảng khác theo từng Can, đặc biệt ở Mậu, Kỷ và Quý; không trộn các bảng trong cùng một phép tính. Tham khảo phần đối chiếu phương vị Tài vị của [Lịch Ngày Tốt](https://lichngaytot.com/phong-thuy/xac-dinh-tai-vi-2019-284-193470.html).
- Hạc Thần: lấy Kỷ Dậu làm mốc ngày thứ 0 trong vòng 60 Hoa Giáp; 44 ngày hạ phương theo thứ tự Đông Bắc (6 ngày: Kỷ Dậu–Giáp Dần), Đông (5: Ất Mão–Kỷ Mùi), Đông Nam (6: Canh Thân–Ất Sửu), Nam (5: Bính Dần–Canh Ngọ), Tây Nam (6: Tân Mùi–Bính Tý), Tây (5: Đinh Sửu–Tân Tỵ), Tây Bắc (6: Nhâm Ngọ–Đinh Hợi), Bắc (5: Mậu Tý–Nhâm Thìn); 16 ngày Quý Tỵ–Mậu Thân ở trên trời, không quy về hướng mặt đất. Bảng được đối chiếu tại [Lịch Ngày Lành](https://lichngaylanh.vn/cach-tinh) và [Tử Vi Holy](https://tuvitrondoi.net.vn/huong-xuat-hanh). Ứng dụng phải giữ đúng độ dài từng chặng, không dùng chuỗi 5–6 xen kẽ sai thứ tự.
- Hạc Thần, Hỷ Thần, Tài Thần là phương vị biểu tượng trong lịch chọn ngày; không phải chỉ dẫn an toàn thực tế.
- Tam Nương, Nguyệt Kỵ, Dương Công kỵ nhật và Sát Chủ: quy tắc lịch dân gian, có dị bản giữa các bản lịch.
- Tứ Ly: ngày trước bốn tiết Xuân phân, Hạ chí, Thu phân, Đông chí; Tứ Tuyệt: ngày trước Lập Xuân, Lập Hạ, Lập Thu, Lập Đông. Ngày được nhận diện theo thời điểm Mặt Trời đi qua kinh độ tiết khí trong múi giờ Việt Nam.
- Bành Tổ bách kỵ: khẩu quyết dân gian 22 câu theo Can/Chi; *Hiệp Kỷ Biện Phương Thư* chỉ giữ 15 câu. Câu “Mùi bất phục dược” không được dùng như lời khuyên y tế; không tự ý ngừng thuốc, bỏ khám hay trì hoãn điều trị.

## 4. Bảng sao Ngọc Hạp đã nhập

Ứng dụng đã nhập 13 quy tắc cát tinh và 16 quy tắc hung tinh theo tháng âm / địa chi ngày; thêm Trùng Tang và Trùng Phục theo Can ngày, tổng cộng tối đa 18 loại hung tinh. Nguồn đối chiếu là *Một trăm điều nên biết về phong tục Việt Nam*, Điều 105 (NXB Văn hóa dân tộc, 2001; [bản số hóa](https://medialib.qlgd.edu.vn/Uploads/THU_VIEN/shn/2/848/UserFiles/SachMoi.Net-100-dieu-nen-biet-ve-phong-tuc-viet-nam-1f69474e-c83a-4475-9fd0-f327d5e6eaad.pdf)). Nội dung này đối chiếu với truyền thống sách Ngọc Hạp; đây là nguồn biên khảo thứ cấp, không thay thế việc đối chiếu toàn bộ từng trang Hán Nôm.

Bản scan gốc để tiếp tục kiểm tra:
- [Ngọc hạp toản yếu thông dụng, Hà Nội 1926 — Thư viện Quốc gia](https://lib.nomfoundation.org/collection/1/volume/1047/).
- [Tăng bổ tuyển trạch thông thư quảng ngọc hạp ký, 1920 — Thư viện Quốc gia](https://lib.nomfoundation.org/collection/1/volume/577/).

Bảng ngày Dương Công tháng 7 có dị bản: Điều 105 của sách năm 2001 ghi ngày 8 và 29; một số bản lịch và khảo cứu khác ghi ngày 2 và 29. Ứng dụng hiện chọn bản Điều 105, ghi rõ phiên bản nguồn ngay trong tên cảnh báo, không coi đây là quy tắc duy nhất.

## 5. Giới hạn cần giữ minh bạch

- Bảng sao đã được nhập theo nguồn nêu trên, nhưng cần tiếp tục so từng ô với bản scan gốc 1920/1926 để phát hiện lỗi chép và dị bản. Không tuyên bố đây là toàn bộ mọi hệ thần sát của mọi trường phái.
- Chưa có căn cứ đủ chắc để tạo quy tắc riêng cho hướng/giờ trở về. Ứng dụng không tự suy ra điều này từ hướng xuất hành.
- Quan hệ địa chi như lục hợp, tam hợp, xung, hình, hại, phá là quan hệ trong hệ Can Chi; không phải phán quyết về cá nhân. Bảng tương hình đang dùng gồm Tý–Mão; Dần–Tỵ–Thân; Sửu–Mùi–Tuất; tự hình Thìn, Ngọ, Dậu, Hợi.
- Các kết quả ngày tốt/xấu là tư liệu tập tục chọn ngày, không chứng minh khả năng dự báo may rủi và không thay thế đánh giá thực tế, y tế, pháp lý hay an toàn.


## 6. Phạm vi và cách trình bày trong ứng dụng

- Lịch chính và bộ chuyển đổi dương lịch hỗ trợ các ngày từ 01/01/1900 đến 31/12/2100. Vì đầu năm dương 1900 có thể thuộc năm âm 1899, ô nhập năm âm bắt đầu từ 1899; các ngày âm quy đổi ra ngoài phạm vi dương 1900–2100 được báo rõ và không mở màn hình ngày ngoài phạm vi. Năm âm 2100 cũng có thể có ngày quy đổi sang dương 2101, các ngày đó không nằm trong phạm vi hiện tại.
- Ngày 24/12 được ghi là Đêm vọng Giáng sinh; ngày 25/12 là Đại lễ Giáng sinh. Các sinh hoạt mừng lễ có thể bắt đầu từ tối 24/12, nhưng ngày lễ chính là 25/12. Nguồn đối chiếu: [Hội An Heritage](https://hoianheritage.danang.gov.vn/vi/di-san-van-hoa/Le-hoi-truyen-thong/Le-Giang-sinh-164.html), [Hội đồng Giám mục Việt Nam](https://hdgmvietnam.com/chi-tiet/ngay-25-thang-12---dai-le-giang-sinh).
- Bảo Quang còn được gọi là Thiên Đức hoặc Kim Đường; Huyền Vũ còn gọi Nguyên Vũ; Câu Trận còn gọi Câu Trần. Ứng dụng ghi kèm tên dị danh để tránh hiểu nhầm thành các thần khác nhau. Tham khảo [bảng 12 thần Hoàng/Hắc Đạo và dị danh](https://aihuyenhoc.com/ngay-hoang-dao-hac-dao).
- Nhị Thập Bát Tú và Nạp âm vẫn được giữ trong phần thông tin mở rộng, không chiếm chỗ của các thông tin thiết thực ở màn hình chính.
