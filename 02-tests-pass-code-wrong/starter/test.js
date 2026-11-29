const { addItem, cartTotal } = require("./app");

function check(name, got, expected) {
  if (got === expected) console.log("PASS  " + name);
  else console.log("FAIL  " + name + "  expected " + expected + ", got " + got);
}

check("cartTotal of two items", cartTotal(addItem(addItem([], "pen", 10), "book", 20)), 30);
