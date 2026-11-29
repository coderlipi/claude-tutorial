const m = require("./app");
const fn = Object.values(m).find((x) => typeof x === "function");
console.log("result:", fn ? fn(new Date(2026, 2, 5)) : "no function yet");
