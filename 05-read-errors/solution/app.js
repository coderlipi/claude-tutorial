// A tiny shopping cart.

function total(items) {
  let sum = 0;
  for (const item of items) {
    sum += item.price;
  }
  return sum;
}

const cart = [{ price: 5 }, { price: 7 }];
console.log("Total:", total(cart));
