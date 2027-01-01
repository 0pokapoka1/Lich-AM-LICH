const fs = require('fs');
const html = fs.readFileSync('www/index.html', 'utf8');

function fail(message) {
  console.error('KIỂM TRA THẤT BẠI:', message);
  process.exit(1);
}
function assert(condition, message) {
  if (!condition) fail(message);
}

const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
assert(scripts.length > 0, 'Không tìm thấy script nội tuyến.');

let checked = 0;
for (const [i, match] of scripts.entries()) {
  const code = match[1].trim();
  if (!code) continue;
  try {
    new Function(code);
    checked++;
  } catch (error) {
    fail(`Lỗi cú pháp trong script #${i + 1}: ${error.message}`);
  }
}

// Kiểm tra cấu trúc HTML và các tham chiếu DOM tĩnh.
const ids = [...html.matchAll(/\bid=["']([^"']+)["']/g)].map((m) => m[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
assert(duplicates.length === 0, `ID bị trùng: ${[...new Set(duplicates)].join(', ')}`);
const idSet = new Set(ids);
const domRefs = [...html.matchAll(/getElementById\(["']([^"']+)["']\)/g)].map((m) => m[1]);
const missingRefs = [...new Set(domRefs.filter((id) => !idSet.has(id)))];
assert(missingRefs.length === 0, `JavaScript gọi ID không tồn tại: ${missingRefs.join(', ')}`);
const labelRefs = [...html.matchAll(/\bfor=["']([^"']+)["']/g)].map((m) => m[1]);
const missingLabels = [...new Set(labelRefs.filter((id) => !idSet.has(id)))];
assert(missingLabels.length === 0, `Nhãn nhập liệu trỏ sai ID: ${missingLabels.join(', ')}`);

// Giao diện dành cho người lớn tuổi không chứa liên kết ngoài dễ bấm nhầm.
assert(!/<a\b[^>]*\bhref\s*=/i.test(html), 'Phát hiện liên kết bấm được trong giao diện; cần rà soát trước khi đưa vào app.');

// Các quy tắc đã được rà soát phải có kiểm tra hồi quy để tránh tái xuất hiện.
assert(/const MIN_SUPPORTED_YEAR = 1900;/.test(html) && /const MAX_SUPPORTED_YEAR = 2100;/.test(html),
  'Thiếu khai báo phạm vi năm hỗ trợ 1900–2100.');
assert(/const TUONG_HINH_GROUPS = \[\["Tý","Mão"\].*?\["Dậu"\].*?\["Hợi"\]\]/s.test(html),
  'Bảng tương hình phải có đủ tự hình Thìn, Ngọ, Dậu, Hợi.');
const punishmentMatch = html.match(/const TUONG_HINH_GROUPS = (\[[^\n]+\]);/);
const punishmentGroups = punishmentMatch ? JSON.parse(punishmentMatch[1]) : [];
function punishmentFor(chi) {
  const group = punishmentGroups.find((items) => items.includes(chi));
  return group ? (group.filter((item) => item !== chi).join(', ') || 'Tự hình') : 'Không có';
}
for (const chi of ['Thìn', 'Ngọ', 'Dậu', 'Hợi']) {
  assert(punishmentFor(chi) === 'Tự hình', 'Chi ' + chi + ' phải được nhận diện là tự hình.');
}
const ratingMatch = html.match(/const TRUC_RATINGS = \{([\s\S]*?)\};/);
const ratings = ratingMatch ? Object.fromEntries([...ratingMatch[1].matchAll(/"([^"]+)"\s*:\s*"([^"]+)"/g)].map((m) => [m[1], m[2]])) : {};
assert(Object.keys(ratings).length === 12, 'Bảng phân loại phải có đủ 12 Trực.');
assert(['Kiến', 'Mãn', 'Bình', 'Định', 'Thành', 'Khai'].every((name) => ratings[name] === 'Tốt'),
  'Phân loại nhóm Trực tốt không đúng bảng đã chọn.');
assert(['Trừ', 'Chấp', 'Thu'].every((name) => ratings[name] === 'Bình'),
  'Phân loại nhóm Trực bình không đúng bảng đã chọn.');
assert(['Phá', 'Nguy', 'Bế'].every((name) => ratings[name] === 'Xấu'),
  'Phân loại nhóm Trực xấu không đúng bảng đã chọn.');
const taiThanMatch = html.match(/const TAI_THAN = (\[[^\n]+\]);/);
const taiThan = taiThanMatch ? JSON.parse(taiThanMatch[1]) : [];
assert(taiThan.length === 10 && taiThan[0] === 'Đông Bắc' && taiThan[2] === 'Tây Nam' &&
  taiThan[4] === 'Chính Bắc' && taiThan[6] === 'Chính Đông' && taiThan[8] === 'Chính Nam',
  'Bảng Tài Thần không khớp quy ước Ngọc Hạp đã công bố.');
assert(/badge:\s*TRUC_RATINGS\[t\]/.test(html),
  'Cẩm nang 12 Trực không dùng chung bảng TRUC_RATINGS.');
assert(/"24-12": "Đêm vọng Giáng sinh"/.test(html) && /"25-12": "Đại lễ Giáng sinh"/.test(html),
  'Thiếu phân biệt Đêm vọng 24/12 và Đại lễ 25/12.');
assert(/function checkRolloverOnReturn\([\s\S]*?const wasViewingToday/.test(html),
  'Khi quay lại app sau nửa đêm phải giữ nguyên ngày cũ nếu người dùng đang xem ngày khác.');
assert(!/id=["']main(?:NapAm|BatTu)Value["']/.test(html),
  'Thông tin chuyên sâu Nạp âm/Nhị Thập Bát Tú không nên chiếm chỗ ở màn hình chính.');
assert((html.match(/class="day-info-line"/g) || []).length === 3,
  'Thông tin chính trong ngày phải được giữ gọn ở ba dòng.');

console.log(`Kiểm tra thành công: ${checked} script nội tuyến, ${ids.length} ID, ${domRefs.length} tham chiếu DOM; các kiểm tra hồi quy lịch đều đạt.`);
