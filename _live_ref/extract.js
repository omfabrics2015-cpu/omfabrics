const fs = require("fs");
const css = fs.readFileSync("main.css", "utf8");
fs.writeFileSync(
  "main.pretty.css",
  css
    .replace(/\{/g, "{\n")
    .replace(/\}/g, "\n}\n")
    .replace(/;/g, ";\n")
);
console.log("css chars", css.length);

const js = fs.readFileSync("main.js", "utf8");

// Pull readable strings that look like content
const strings = [...js.matchAll(/"((?:[^"\\]|\\.){12,220})"/g)]
  .map((m) => m[1].replace(/\\n/g, "\n").replace(/\\"/g, '"'))
  .filter(
    (s) =>
      /[A-Za-z]{4}/.test(s) &&
      !s.includes("function") &&
      !s.includes("prototype") &&
      !s.startsWith("data:") &&
      !s.includes("webpack") &&
      !s.includes("react")
  );

const interesting = strings.filter((s) =>
  /Om Fabrics|Warp|Fabric|Quality|Contact|Catalogue|WhatsApp|tonnes|Bipin|Surat|OEKO|Licensing|Products|Infrastructure|Kids|Women|Menswear|Dispatch|Yarn|hero|slider|Premium/i.test(
    s
  )
);

fs.writeFileSync("content-strings.txt", [...new Set(interesting)].join("\n---\n"));
console.log("interesting strings", interesting.length);
