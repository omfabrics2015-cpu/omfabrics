const fs = require("fs");
const js = fs.readFileSync("main.js", "utf8");

function findAround(needle, radius = 400) {
  const i = js.indexOf(needle);
  if (i < 0) return null;
  return js.slice(Math.max(0, i - radius), Math.min(js.length, i + radius));
}

const keys = [
  "homeHeroSlides",
  "Premium Warp Knit Solutions",
  "Scale You Can Plan Around",
  "Surface, Structure",
  "Testing-Led Consistency",
  "Founded in 2015",
  "wa.me",
  "maps.app.goo.gl",
  "apparelGallerySections",
  "homeFabricShowcase",
  "Send Inquiry",
  "Mo. +91",
  "In-Line Checks",
  "Visual",
  "exibition",
];

for (const k of keys) {
  const chunk = findAround(k, 600);
  if (chunk) {
    fs.appendFileSync(
      "chunks.txt",
      `\n\n===== ${k} =====\n` + chunk.replace(/(.{1,120})/g, "$1\n")
    );
  }
}
console.log("wrote chunks", fs.existsSync("chunks.txt"));
