const { average, isAdult, getCity } = require("./app");

function check(name, fn, expected) {
  try {
    const got = fn();
    if (got === expected) console.log("PASS  " + name);
    else console.log("FAIL  " + name + "  expected " + expected + ", got " + got);
  } catch (e) {
    console.log("FAIL  " + name + "  crashed: " + e.message);
  }
}

check("average([2, 4, 6]) is 4", () => average([2, 4, 6]), 4);
check("average([10]) is 10", () => average([10]), 10);
check("isAdult(30) is true", () => isAdult(30), true);
check("isAdult(18) is true", () => isAdult(18), true);
check("getCity with an address", () => getCity({ address: { city: "Pune" } }), "Pune");
check("getCity without an address", () => getCity({ name: "Jane Doe" }), "Unknown");
