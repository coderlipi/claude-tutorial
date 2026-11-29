const m = require("./app");
const fn = Object.values(m).find((x) => typeof x === "function");
const out = fn ? fn("The quick brown fox jumps over the lazy dog") : "no function yet";
console.log("result:", out);
console.log("length:", out.length);
