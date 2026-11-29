// A tiny shop helper.

function addItem(cart, name, price) {
  cart.push({ name: name, price: price });
  return cart;
}

function cartTotal(cart) {
  let total = 0;
  for (const item of cart) {
    total += item.price;
  }
  return total;
}

function freeShipping(total) {
  return total >= 50;
}

module.exports = { addItem, cartTotal, freeShipping };
