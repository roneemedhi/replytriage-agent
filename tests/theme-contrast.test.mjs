import assert from "node:assert";
// WCAG AA contrast for the semantic pairs used in both themes.
function lum(hex) {
  const c = hex.replace('#','').match(/../g).map((v) => { v = parseInt(v,16)/255;
    return v <= 0.03928 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4); });
  return 0.2126*c[0] + 0.7152*c[1] + 0.0722*c[2];
}
function ratio(a,b) { const x=lum(a), y=lum(b); return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05); }
const pairs = [
  ["#17202a", "#eef4ff"],
  ["#17202a", "#ffffff"],
  ["#3d4f6b", "#eef4ff"],
  ["#3d4f6b", "#ffffff"],
  ["#1d4ed8", "#eef4ff"],
  ["#1d4ed8", "#ffffff"],
  ["#ffffff", "#1d4ed8"],
  ["#eef4ff", "#0b1220"],
  ["#eef4ff", "#16213a"],
  ["#c3d2ee", "#0b1220"],
  ["#c3d2ee", "#16213a"],
  ["#93c5fd", "#0b1220"],
  ["#93c5fd", "#16213a"],
  ["#0b1220", "#93c5fd"]
];
for (const [fg,bg] of pairs) assert.ok(ratio(fg,bg) >= 4.5, `${fg} on ${bg} = ${ratio(fg,bg).toFixed(2)}`);
console.log("replytriage-agent theme contrast tests passed");
