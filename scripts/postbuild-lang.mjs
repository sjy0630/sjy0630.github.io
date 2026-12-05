import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "out");

function walkHtmlFiles(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtmlFiles(full, list);
    else if (entry.isFile() && entry.name.endsWith(".html")) list.push(full);
  }
  return list;
}

let updated = 0;
for (const file of walkHtmlFiles(OUT_DIR)) {
  const html = fs.readFileSync(file, "utf8");
  if (/<div\b[^>]*\blang="zh-CN"/.test(html) && html.includes('<html lang="en"')) {
    fs.writeFileSync(file, html.replace('<html lang="en"', '<html lang="zh-CN"'), "utf8");
    updated += 1;
  }
}
console.log(`✓ Synced <html lang="zh-CN"> on ${updated} static HTML file(s).`);
