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

// Kiểm thử hồi quy thuật toán âm lịch thực tế (không chỉ kiểm tra cú pháp).
function extractFunction(name) {
  const start = html.indexOf('function ' + name + '(');
  assert(start >= 0, 'Không tìm thấy hàm lịch ' + name + '.');
  const open = html.indexOf('{', start);
  let depth = 0;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;
  for (let i = open; i < html.length; i++) {
    const ch = html[i];
    const next = html[i + 1];
    if (lineComment) {
      if (ch === '\n') lineComment = false;
      continue;
    }
    if (blockComment) {
      if (ch === '*' && next === '/') { blockComment = false; i++; }
      continue;
    }
    if (quote) {
      if (escaped) { escaped = false; continue; }
      if (ch === String.fromCharCode(92)) { escaped = true; continue; }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '/' && next === '/') { lineComment = true; i++; continue; }
    if (ch === '/' && next === '*') { blockComment = true; i++; continue; }
    if (ch === "'" || ch === '"' || ch === String.fromCharCode(96)) { quote = ch; continue; }
    if (ch === '{') depth++;
    if (ch === '}' && --depth === 0) return html.slice(start, i + 1);
  }
  fail('Không tách được thân hàm ' + name + '.');
}
const calendarFunctionNames = [
  'INT', 'jdFromDate', 'jdToDate', 'NewMoon', 'SunLongitude',
  'getNewMoonDay', 'getSunLongitudeIndex', 'getLunarMonth11',
  'getLeapMonthOffset', 'getLeapMonthForLunarYear',
  'convertSolar2Lunar', 'convertLunar2Solar'
];
const calendarCode = calendarFunctionNames.map(extractFunction).join('\n');
const calendar = new Function(
  'const TZ = 7; const PI = Math.PI;\n' + calendarCode +
  '\nreturn { convertSolar2Lunar, convertLunar2Solar, getLeapMonthForLunarYear };'
)();
for (const [day, month, year] of [
  [22, 1, 2023], [10, 2, 2024], [29, 1, 2025],
  [17, 2, 2026], [6, 2, 2027], [31, 12, 1900], [31, 12, 2100]
]) {
  const lunar = calendar.convertSolar2Lunar(day, month, year, 7);
  assert(lunar && calendar.convertLunar2Solar(lunar.day, lunar.month, lunar.year, lunar.leap, 7),
    'Không chuyển đổi khứ hồi được ngày ' + day + '/' + month + '/' + year + '.');
  const solar = calendar.convertLunar2Solar(lunar.day, lunar.month, lunar.year, lunar.leap, 7);
  assert(solar.day === day && solar.month === month && solar.year === year,
    'Ngày âm-dương không khớp khi chuyển đổi khứ hồi: ' + day + '/' + month + '/' + year + '.');
}
for (const [day, month, solarYear, lunarYear] of [
  [22, 1, 2023, 2023], [10, 2, 2024, 2024], [29, 1, 2025, 2025],
  [17, 2, 2026, 2026], [6, 2, 2027, 2027]
]) {
  const lunar = calendar.convertSolar2Lunar(day, month, solarYear, 7);
  assert(lunar.day === 1 && lunar.month === 1 && lunar.year === lunarYear && lunar.leap === 0,
    'Ngày đầu năm âm lịch không khớp vào ' + day + '/' + month + '/' + solarYear + '.');
}
assert(calendar.getLeapMonthForLunarYear(2024, 7) === 0,
  'Năm 2024 không có tháng nhuận nhưng bộ tính lại trả về có nhuận.');
assert(calendar.convertLunar2Solar(15, 4, 2024, 1, 7) === null,
  'Không được chấp nhận tháng nhuận trong năm không có tháng nhuận.');
for (const year of [2023, 2025, 2028, 2031]) {
  const leapMonth = calendar.getLeapMonthForLunarYear(year, 7);
  assert(leapMonth >= 1 && leapMonth <= 12, 'Không nhận diện được tháng nhuận năm âm lịch ' + year + '.');
  const solar = calendar.convertLunar2Solar(15, leapMonth, year, 1, 7);
  assert(solar, 'Không chuyển đổi được ngày 15 tháng nhuận năm ' + year + '.');
  const lunar = calendar.convertSolar2Lunar(solar.day, solar.month, solar.year, 7);
  assert(lunar.year === year && lunar.month === leapMonth && lunar.day === 15 && lunar.leap === 1,
    'Chuyển đổi tháng nhuận không khứ hồi đúng năm ' + year + '.');
}
// Đảm bảo bảng sao Ngọc Hạp không bị thiếu hàng hoặc thiếu ngày trong chu kỳ.
const goodRuleStart = html.indexOf('const NGOC_HAP_GOOD_RULES = [');
const badRuleStart = html.indexOf('const NGOC_HAP_BAD_RULES = [');
const tangStart = html.indexOf('const NGOC_HAP_TRUNG_TANG = ');
const phucStart = html.indexOf('const NGOC_HAP_TRUNG_PHUC = ');
const duongStart = html.indexOf('const DUONG_CONG_DAYS = ');
assert(goodRuleStart >= 0 && badRuleStart > goodRuleStart && tangStart > badRuleStart &&
  phucStart > tangStart && duongStart > phucStart, 'Thiếu một phần bảng sao Ngọc Hạp.');
const goodRulesSource = html.slice(goodRuleStart, badRuleStart);
const badRulesSource = html.slice(badRuleStart, tangStart);
const goodRuleCount = [...goodRulesSource.matchAll(/\{name:/g)].length;
const badRuleCount = [...badRulesSource.matchAll(/\{name:/g)].length;
assert(goodRuleCount === 13, 'Bảng Ngọc Hạp phải có đủ 13 quy tắc cát tinh.');
assert(badRuleCount === 16, 'Bảng Ngọc Hạp phải có đủ 16 quy tắc hung tinh theo tháng.');
for (const [name, start, end] of [
  ['cát tinh', goodRuleStart, badRuleStart],
  ['hung tinh', badRuleStart, tangStart]
]) {
  const section = html.slice(start, end);
  const dayRules = [...section.matchAll(/days:\[([^\]]+)\]/g)];
  const expected = name === 'cát tinh' ? 13 : 16;
  assert(dayRules.length === expected, 'Số hàng ngày của bảng ' + name + ' không đủ.');
  for (const rule of dayRules) {
    assert((rule[1].match(/"/g) || []).length / 2 === 12,
      'Mỗi quy tắc ' + name + ' phải có đúng 12 địa chi ngày.');
  }
}
const tangMatch = html.match(/const NGOC_HAP_TRUNG_TANG = (\\[[^\\n]+\\]);/);
const phucMatch = html.match(/const NGOC_HAP_TRUNG_PHUC = (\\[[^\\n]+\\]);/);
assert(tangMatch && JSON.parse(tangMatch[1]).length === 12, 'Trùng Tang phải có đủ 12 Can ngày.');
assert(phucMatch && JSON.parse(phucMatch[1]).length === 12, 'Trùng Phục phải có đủ 12 Can ngày.');
console.log(`Kiểm tra thành công: ${checked} script nội tuyến, ${ids.length} ID, ${domRefs.length} tham chiếu DOM; các kiểm tra hồi quy lịch đều đạt.`);
