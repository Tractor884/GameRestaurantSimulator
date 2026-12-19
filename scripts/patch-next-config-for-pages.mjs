// Включает статический экспорт (папка out/) в next.config.ts для сборки на GitHub Pages.
import { readFileSync, writeFileSync } from "node:fs";

const file = "next.config.ts";
let src = readFileSync(file, "utf8");

if (!src.includes("output:")) {
  const marker = "const nextConfig";
  const at = src.indexOf(marker);
  if (at === -1) {
    console.error("patch-next-config: not found nextConfig in " + file);
    process.exit(1);
  }
  const brace = src.indexOf("{", at);
  src = src.slice(0, brace + 1) + "\n  output: \"export\"," + src.slice(brace + 1);
}

src = src.replace(/unoptimized:\s*false/g, "unoptimized: true");

writeFileSync(file, src);
console.log(src);
