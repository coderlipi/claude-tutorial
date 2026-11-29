const { addItem, cartTotal, freeShipping } = require("./app");

function check(name, got, expected) {
  if (got === expected) console.log("PASS  " + name);
  else console.log("FAIL  " + name + "  expected " + expected + ", got " + got);
}

check("cartTotal of two items", cartTotal(addItem(addItem([], "pen", 10), "book", 20)), 30);
check("freeShipping over 50", freeShipping(50.01), true);
check("freeShipping at exactly 50", freeShipping(50), true);
check("freeShipping under 50", freeShipping(20), false);
check("a 50 dollar order ships free", freeShipping(50), true);