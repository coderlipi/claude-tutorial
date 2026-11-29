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

module.exports = { addItem, cartTotal };
