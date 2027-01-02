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

assert(!/fonts\.googleapis\.com|fonts\.gstatic\.com/i.test(html),
  'Ứng dụng không được phụ thuộc Google Fonts để hiển thị chữ khi offline.');
assert(html.includes('href="icon.svg"') && html.includes('href="manifest.webmanifest"'),
  'Thiếu favicon và manifest cục bộ.');
const manifest = JSON.parse(fs.readFileSync('www/manifest.webmanifest', 'utf8'));
assert(manifest.name === 'Lịch Vạn Sự' && manifest.lang === 'vi-VN' &&
  manifest.display === 'standalone' && manifest.theme_color === '#9E1B1B',
  'Manifest cài đặt web app chưa đủ thông tin hoặc sai nhận diện.');
const logo = fs.readFileSync('assets/logo.svg', 'utf8');
assert(logo.includes('<svg') && logo.includes('viewBox="0 0 1024 1024"') &&
  logo.includes('#9E1B1B') && logo.includes('#C9A227'),
  'Thiếu logo vector nguồn hoặc màu nhận diện không đồng bộ.');
const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
assert(packageJson.devDependencies && packageJson.devDependencies['@capawesome/capacitor-assets'] === '5.0.1',
  'Thiếu phiên bản cố định của công cụ tạo icon/splash.');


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
  '\nreturn { jdFromDate, jdToDate, convertSolar2Lunar, convertLunar2Solar, getLeapMonthForLunarYear };'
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
const tangMatch = html.match(/const NGOC_HAP_TRUNG_TANG = (\[[^\n]+\]);/);
const phucMatch = html.match(/const NGOC_HAP_TRUNG_PHUC = (\[[^\n]+\]);/);
assert(tangMatch && JSON.parse(tangMatch[1]).length === 12, 'Trùng Tang phải có đủ 12 Can ngày.');
assert(phucMatch && JSON.parse(phucMatch[1]).length === 12, 'Trùng Phục phải có đủ 12 Can ngày.');

// Kiểm tra các bảng lịch độc lập và các mốc chuyển chu kỳ.
function readArray(name) {
  const declaration = html.indexOf('const ' + name + ' = ');
  assert(declaration >= 0, 'Không tìm thấy bảng ' + name + '.');
  const open = html.indexOf('[', declaration);
  const close = html.indexOf('];', open);
  assert(open >= 0 && close > open, 'Không đọc được bảng ' + name + '.');
  return new Function('return (' + html.slice(open, close + 1) + ');')();
}
const goodHours = readArray('GOOD_HOURS_BY_CHI');
const hourStarts = readArray('HOUR_START_BY_DAY_CHI');
const hoangDaoStarts = readArray('HOANG_DAO_START_BY_MONTH');
const offsetDeclaration = html.indexOf('const HOANG_DAO_OFFSETS = new Set(');
const offsetOpen = html.indexOf('[', offsetDeclaration);
const offsetClose = html.indexOf(']', offsetOpen);
const hoangDaoOffsets = new Function('return ' + html.slice(offsetOpen, offsetClose + 1) + ';')();
const batTu = readArray('BAT_TU');
const napAm = readArray('NAP_AM_30');
const trucList = readArray('TRUC_LIST');
const dayStars = readArray('DAY_STARS_12');
const hourMnemonics = readArray('HOUR_MNEMONICS');
const hyThan = readArray('HY_THAN');
const taiThanTable = readArray('TAI_THAN');
const pengZuCan = readArray('PENG_ZU_CAN');
const pengZuChi = readArray('PENG_ZU_CHI');

assert(goodHours.length === 6 && goodHours.every(row =>
  row.length === 6 && new Set(row).size === 6 && row.every(hour => Number.isInteger(hour) && hour >= 0 && hour < 12)),
  'Mỗi nhóm ngày Chi phải có đúng 6 giờ tốt khác nhau trong 12 giờ.');
assert(hourStarts.length === 12 && hourStarts.every(hour => Number.isInteger(hour) && hour >= 0 && hour < 12),
  'Bảng khởi giờ Hoàng Đạo phải có đủ 12 vị trí hợp lệ.');
assert(hoangDaoStarts.length === 6 && hoangDaoOffsets.length === 6,
  'Bảng Hoàng Đạo phải có đủ 6 mốc tháng và 6 vị trí thần.');
assert(batTu.length === 28 && new Set(batTu.map(row => row[0])).size === 28,
  'Bảng Nhị Thập Bát Tú phải có đúng 28 tên sao khác nhau.');
assert(napAm.length === 30, 'Bảng Nạp âm phải có đủ 30 cặp Hoa Giáp.');
assert(trucList.length === 12 && new Set(trucList).size === 12 &&
  trucList.every(name => Object.prototype.hasOwnProperty.call(ratings, name)),
  'Bảng 12 Trực phải đủ 12 tên và mỗi tên có phân loại.');
assert(dayStars.length === 12 && dayStars.filter(star => star.type === 'Hoàng Đạo').length === 6,
  'Bảng 12 thần phải đủ 12 tên, trong đó có 6 Hoàng Đạo.');
assert(hourMnemonics.length === 12 && goodHours.length === 6,
  'Bảng khẩu quyết giờ phải có đủ 12 chữ.');
assert(hyThan.length === 10 && taiThanTable.length === 10,
  'Bảng phương vị Hỷ Thần và Tài Thần phải đủ 10 Can.');
assert(pengZuCan.length === 10 && pengZuChi.length === 12,
  'Bảng Bành Tổ phải có đủ 10 Can và 12 Chi.');

assert(html.includes('"Bích", "Thủy Du", "Tốt"') && html.includes('"Tỉnh", "Mộc Hãn", "Tốt"'),
  'Tên sao Bích Thủy Du / Tỉnh Mộc Hãn phải thống nhất với bảng đối chiếu.');
assert(html.includes('8/7 & 29/7') && !html.includes('1/7 & 29/7'),
  'Cẩm nang Dương Công phải thống nhất bản Tân Việt 2001: ngày 8 và 29 tháng 7.');
const getCurrentHourChiIndex = new Function(extractFunction('getCurrentHourChiIndex') + '; return getCurrentHourChiIndex;')();
assert([0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,0]
  .every((expected, hour) => getCurrentHourChiIndex(hour) === expected),
  'Bảng chuyển giờ sang địa chi không đúng.');
const solarLongitudeCrossed = new Function(extractFunction('solarLongitudeCrossed') + '; return solarLongitudeCrossed;')();
assert(solarLongitudeCrossed(10, 20, 15) && !solarLongitudeCrossed(10, 20, 20) &&
  solarLongitudeCrossed(359, 1, 0) && !solarLongitudeCrossed(359, 1, 2) &&
  solarLongitudeCrossed(350, 10, 355) && !solarLongitudeCrossed(350, 10, 25),
  'Hàm nhận diện tiết khí qua mốc 0° có lỗi.');
assert(html.includes('vnToday.hour = now.hour') && html.includes('previousHour !== now.hour') &&
  html.includes('hourChanged && wasViewingToday'),
  'Đánh dấu giờ hiện tại phải cập nhật cả khi đồng hồ đổi giờ và khi quay lại ứng dụng.');
assert(html.includes('clearTimeout(toastTimer)') && html.includes('toastTimer = null'),
  'Toast phải hủy bộ hẹn giờ cũ trước khi tạo bộ mới.');
assert(html.includes('background: var(--card-muted);') && html.includes('color: var(--ink);'),
  'Ô nhập liệu focus phải dùng màu tương thích giao diện sáng/tối.');
const hacThan = new Function(extractFunction('getHacThanDirection') + '; return getHacThanDirection;')();
const hacSegments = [
  [0, 5, 'Đông Bắc'], [6, 10, 'Đông'], [11, 16, 'Đông Nam'],
  [17, 21, 'Nam'], [22, 27, 'Tây Nam'], [28, 32, 'Tây'],
  [33, 38, 'Tây Bắc'], [39, 43, 'Bắc'], [44, 59, 'Trên trời (không hạ phương)']
];
for (let day = 0; day < 60; day++) {
  const expected = hacSegments.find(([start, end]) => day >= start && day <= end)[2];
  const actual = hacThan((45 + day) % 60);
  assert(actual === expected, 'Hạc Thần sai ở ngày thứ ' + day + ' tính từ Kỷ Dậu.');
}
const dayZero = calendar.convertSolar2Lunar(7, 1, 2000, 7);
assert(dayZero.jd === 2451551 && (dayZero.jd + 49) % 60 === 0 && napAm[0] === 'Hải Trung Kim',
  'Mốc 07/01/2000 phải khớp ngày Giáp Tý và Nạp âm Hải Trung Kim.');
const getCungNumber = new Function(extractFunction('getCungNumber') + '; return getCungNumber;')();
assert(getCungNumber(1984, 'nam') === 7 && getCungNumber(1984, 'nữ') === 8 &&
  getCungNumber(2000, 'nam') === 9 && getCungNumber(2000, 'nữ') === 6,
  'Các mốc kiểm tra Bát Trạch không khớp.');
assert(html.includes('const MIN_LUNAR_YEAR = 1899;') && html.includes('id="lYear" min="1899" max="2100"'),
  'Bộ chuyển đổi phải nhận diện năm âm 1899 ở đầu biên dương lịch 1900.');
assert(/solar.year < MIN_SUPPORTED_YEAR \|\| solar.year > MAX_SUPPORTED_YEAR/.test(html),
  'Phải chặn rõ ngày âm quy đổi ra ngoài phạm vi dương lịch ứng dụng.');


// Đối chiếu độc lập mốc sóc và ngày đầu tháng âm năm 2027 với
// Hong Kong Observatory Almanac 2027 (bảng ngày sóc; giờ HKO UTC+8).
// Các thời điểm sóc trong năm này khi quy về UTC+7 vẫn cùng ngày dân lịch Việt Nam.
const hko2027MonthStarts = [
  [6, 2], [8, 3], [7, 4], [6, 5], [5, 6], [4, 7],
  [2, 8], [1, 9], [30, 9], [29, 10], [28, 11], [28, 12]
];
for (let monthIndex = 0; monthIndex < hko2027MonthStarts.length; monthIndex++) {
  const [day, month] = hko2027MonthStarts[monthIndex];
  const lunar = calendar.convertSolar2Lunar(day, month, 2027, 7);
  assert(lunar.day === 1 && lunar.month === monthIndex + 1 &&
    lunar.year === 2027 && lunar.leap === 0,
    'Ngày đầu tháng âm 2027 không khớp bảng sóc HKO tại ' + day + '/' + month + '/2027.');
}
// Kiểm tra cả ngày liền trước để bắt lỗi lệch ranh giới mùng 1.
for (let monthIndex = 0; monthIndex < hko2027MonthStarts.length; monthIndex++) {
  const [day, month] = hko2027MonthStarts[monthIndex];
  const previous = new Date(Date.UTC(2027, month - 1, day - 1));
  const lunar = calendar.convertSolar2Lunar(
    previous.getUTCDate(), previous.getUTCMonth() + 1, previous.getUTCFullYear(), 7
  );
  const expectedMonth = monthIndex === 0 ? 12 : monthIndex;
  const expectedYear = monthIndex === 0 ? 2026 : 2027;
  assert(lunar.day >= 29 && lunar.day <= 30 &&
    lunar.month === expectedMonth && lunar.year === expectedYear && lunar.leap === 0,
    'Ngày trước mùng 1 tháng âm 2027 bị gán sai tại mốc ' + day + '/' + month + '/2027.');
}

// Đối chiếu độc lập toàn bộ năm 2025 với bảng Gregorian-Lunar của
// Hong Kong Observatory. Bảng HKO đánh dấu ngày đầu mỗi tháng; mốc tháng
// nhuận 6 xuất hiện hai lần (25/06 và 25/07/2025).
const hko2025MonthStarts = [
  ['2024-12-31', 12, 0, 2024],
  ['2025-01-29', 1, 0, 2025],
  ['2025-02-28', 2, 0, 2025],
  ['2025-03-29', 3, 0, 2025],
  ['2025-04-28', 4, 0, 2025],
  ['2025-05-27', 5, 0, 2025],
  ['2025-06-25', 6, 0, 2025],
  ['2025-07-25', 6, 1, 2025],
  ['2025-08-23', 7, 0, 2025],
  ['2025-09-22', 8, 0, 2025],
  ['2025-10-21', 9, 0, 2025],
  ['2025-11-20', 10, 0, 2025],
  ['2025-12-20', 11, 0, 2025]
].map(([date, month, leap, year]) => ({
  jd: calendar.jdFromDate(...date.split('-').reverse().map(Number)),
  month, leap, year, date
}));
for (let jd = calendar.jdFromDate(1, 1, 2025); jd <= calendar.jdFromDate(31, 12, 2025); jd++) {
  let expected = hko2025MonthStarts[0];
  for (const start of hko2025MonthStarts) {
    if (start.jd <= jd) expected = start;
    else break;
  }
  const actual = calendar.convertSolar2Lunar(...calendar.jdToDate(jd), 7);
  assert(actual.day === jd - expected.jd + 1 &&
    actual.month === expected.month && actual.year === expected.year &&
    actual.leap === expected.leap,
    'Sai đối chiếu HKO năm 2025 tại ngày dương ' +
      calendar.jdToDate(jd).join('/') + '; tháng âm dự kiến bắt đầu ' + expected.date + '.');
}

// Năm 2028 có tháng 5 nhuận. Đối chiếu đủ 366 ngày với bảng HKO,
// đặc biệt phân biệt tháng 5 thường (24/05) và tháng 5 nhuận (23/06).
const hko2028MonthStarts = [
  ['2027-12-28', 12, 0, 2027],
  ['2028-01-26', 1, 0, 2028],
  ['2028-02-25', 2, 0, 2028],
  ['2028-03-26', 3, 0, 2028],
  ['2028-04-25', 4, 0, 2028],
  ['2028-05-24', 5, 0, 2028],
  ['2028-06-23', 5, 1, 2028],
  ['2028-07-22', 6, 0, 2028],
  ['2028-08-20', 7, 0, 2028],
  ['2028-09-19', 8, 0, 2028],
  ['2028-10-18', 9, 0, 2028],
  ['2028-11-16', 10, 0, 2028],
  ['2028-12-16', 11, 0, 2028]
].map(([date, month, leap, year]) => ({
  jd: calendar.jdFromDate(...date.split('-').reverse().map(Number)),
  month, leap, year, date
}));
for (let jd = calendar.jdFromDate(1, 1, 2028); jd <= calendar.jdFromDate(31, 12, 2028); jd++) {
  let expected = hko2028MonthStarts[0];
  for (const start of hko2028MonthStarts) {
    if (start.jd <= jd) expected = start;
    else break;
  }
  const actual = calendar.convertSolar2Lunar(...calendar.jdToDate(jd), 7);
  assert(actual.day === jd - expected.jd + 1 &&
    actual.month === expected.month && actual.year === expected.year &&
    actual.leap === expected.leap,
    'Sai đối chiếu HKO năm 2028 tại ngày dương ' +
      calendar.jdToDate(jd).join('/') + '; tháng âm dự kiến bắt đầu ' + expected.date + '.');
}

// Kiểm thử khứ hồi toàn bộ ngày dương lịch trong phạm vi 1900–2100.
let solarRoundTrips = 0;
for (let year = 1900; year <= 2100; year++) {
  for (let month = 1; month <= 12; month++) {
    const days = new Date(year, month, 0).getDate();
    for (let day = 1; day <= days; day++) {
      const lunar = calendar.convertSolar2Lunar(day, month, year, 7);
      const solar = calendar.convertLunar2Solar(lunar.day, lunar.month, lunar.year, lunar.leap, 7);
      assert(solar && solar.day === day && solar.month === month && solar.year === year,
        'Sai chuyển đổi khứ hồi dương→âm→dương tại ' + day + '/' + month + '/' + year + '.');
      solarRoundTrips++;
    }
  }
}

// Kiểm thử khứ hồi mọi ngày âm có thể chuyển đổi, bao gồm hai năm biên 1899/2100.
let lunarRoundTrips = 0;
for (let year = 1899; year <= 2100; year++) {
  const leapMonth = calendar.getLeapMonthForLunarYear(year, 7);
  for (let month = 1; month <= 12; month++) {
    const leapFlags = leapMonth === month ? [0, 1] : [0];
    for (const leapFlag of leapFlags) {
      for (let day = 1; day <= 30; day++) {
        const solar = calendar.convertLunar2Solar(day, month, year, leapFlag, 7);
        if (!solar) continue;
        const lunar = calendar.convertSolar2Lunar(solar.day, solar.month, solar.year, 7);
        assert(lunar.day === day && lunar.month === month && lunar.year === year && lunar.leap === leapFlag,
          'Sai chuyển đổi khứ hồi âm→dương→âm tại ngày ' + day + '/' + month + '/' + year + (leapFlag ? ' nhuận' : '') + '.');
        lunarRoundTrips++;
      }
    }
  }
}

console.log(`Kiểm tra thành công: ${checked} script nội tuyến, ${ids.length} ID, ${domRefs.length} tham chiếu DOM; các kiểm tra bảng lịch, Hạc Thần, Bát Trạch và ${solarRoundTrips} ngày dương / ${lunarRoundTrips} ngày âm đều đạt.`);
