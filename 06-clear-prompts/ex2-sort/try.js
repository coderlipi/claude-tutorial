const m = require("./app");
const fn = Object.values(m).find((x) => typeof x === "function");
const out = fn ? fn(m.products) : null;
const list = out || m.products;
console.log("prices:", list.map((p) => p.price).join(", "));
