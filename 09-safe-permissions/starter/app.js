// A tiny cart.
const cart = [{ price: 5 }, { price: 7 }];
const total = cart.reduce((sum, item) => sum + item.price, 0);
console.log("Total:", total);
