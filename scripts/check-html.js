const fs = require('fs');
const html = fs.readFileSync('www/index.html', 'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
if (!scripts.length) {
  console.error('Không tìm thấy script nội tuyến.');
  process.exit(1);
}
let checked = 0;
for (const [i, match] of scripts.entries()) {
  const code = match[1].trim();
  if (!code) continue;
  try {
    new Function(code);
    checked++;
  } catch (error) {
    console.error(\`Lỗi cú pháp trong script #\${i + 1}:\`, error.message);
    process.exit(1);
  }
}
console.log(\`HTML đã đọc; \${checked} script nội tuyến kiểm tra cú pháp thành công.\`);
