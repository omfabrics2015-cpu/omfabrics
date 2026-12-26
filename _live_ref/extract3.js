const fs = require("fs");
const js = fs.readFileSync("main.js", "utf8");

// Decode common unicode escapes in a slice
function decode(s) {
  return s
    .replace(/\\u2014/g, "—")
    .replace(/\\u2013/g, "–")
    .replace(/\\xa9/g, "©")
    .replace(/\\n/g, "\n")
    .replace(/\\"/g, '"');
}

function around(needle, before = 200, after = 2500) {
  const i = js.indexOf(needle);
  if (i < 0) return "";
  return decode(js.slice(Math.max(0, i - before), Math.min(js.length, i + after)));
}

const out = [];
out.push("=== HERO ===\n" + around('id:"manufacturing"', 50, 1800));
out.push("=== ABOUT ===\n" + around("Founded in 2015", 20, 3500));
out.push("=== QUALITY ===\n" + around("Integrated Quality Process", 100, 2500));
out.push("=== CONTACT ===\n" + around("Bipin Kathiriya", 100, 2200));
out.push("=== MAPS ===\n" + around("maps.app.goo.gl", 50, 1200));
out.push("=== GALLERY ===\n" + around("Featured Fabric Designs", 50, 1500));
out.push("=== FABRIC SHOWCASE ===\n" + around('title:"Jacquard Texture"', 20, 1500));
out.push("=== APPAREL ===\n" + around('title:"Menswear"', 20, 1200));
out.push("=== CATALOGUES ===\n" + around("Women & Kids Apparel", 20, 1200));
out.push("=== HOME ABOUT CARD ===\n" + around("Om Fabrics is committed", 20, 900));
fs.writeFileSync("sections.txt", out.join("\n\n"));
console.log("done", out.map((s) => s.length));
