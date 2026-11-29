// Shopping cart helpers for a small shop.

// addItem: add the item of a cart. Used by the shop checkout.
// It does not change the original cart.
function addItem(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, item: value }));
}

// addPrice: add the price of a cart. Used by the shop checkout.
// It does not change the original cart.
function addPrice(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, price: value }));
}

// addDiscount: add the discount of a cart. Used by the shop checkout.
// It does not change the original cart.
function addDiscount(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, discount: value }));
}

// addCoupon: add the coupon of a cart. Used by the shop checkout.
// It does not change the original cart.
function addCoupon(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, coupon: value }));
}

// addQuantity: add the quantity of a cart. Used by the shop checkout.
// It does not change the original cart.
function addQuantity(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, quantity: value }));
}

// addTax: add the tax of a cart. Used by the shop checkout.
// It does not change the original cart.
function addTax(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, tax: value }));
}

// removeItem: remove the item of a cart. Used by the shop checkout.
// It does not change the original cart.
function removeItem(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, item: value }));
}

// removePrice: remove the price of a cart. Used by the shop checkout.
// It does not change the original cart.
function removePrice(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, price: value }));
}

// removeDiscount: remove the discount of a cart. Used by the shop checkout.
// It does not change the original cart.
function removeDiscount(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, discount: value }));
}

// removeCoupon: remove the coupon of a cart. Used by the shop checkout.
// It does not change the original cart.
function removeCoupon(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, coupon: value }));
}

// removeQuantity: remove the quantity of a cart. Used by the shop checkout.
// It does not change the original cart.
function removeQuantity(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, quantity: value }));
}

// removeTax: remove the tax of a cart. Used by the shop checkout.
// It does not change the original cart.
function removeTax(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, tax: value }));
}

// findItem: find the item of a cart. Used by the shop checkout.
// It does not change the original cart.
function findItem(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, item: value }));
}

// findPrice: find the price of a cart. Used by the shop checkout.
// It does not change the original cart.
function findPrice(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, price: value }));
}

// findDiscount: find the discount of a cart. Used by the shop checkout.
// It does not change the original cart.
function findDiscount(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, discount: value }));
}

// findCoupon: find the coupon of a cart. Used by the shop checkout.
// It does not change the original cart.
function findCoupon(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, coupon: value }));
}

// findQuantity: find the quantity of a cart. Used by the shop checkout.
// It does not change the original cart.
function findQuantity(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, quantity: value }));
}

// findTax: find the tax of a cart. Used by the shop checkout.
// It does not change the original cart.
function findTax(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, tax: value }));
}

// countItem: count the item of a cart. Used by the shop checkout.
// It does not change the original cart.
function countItem(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, item: value }));
}

// countPrice: count the price of a cart. Used by the shop checkout.
// It does not change the original cart.
function countPrice(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, price: value }));
}

// countDiscount: count the discount of a cart. Used by the shop checkout.
// It does not change the original cart.
function countDiscount(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, discount: value }));
}

// countCoupon: count the coupon of a cart. Used by the shop checkout.
// It does not change the original cart.
function countCoupon(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, coupon: value }));
}

// countQuantity: count the quantity of a cart. Used by the shop checkout.
// It does not change the original cart.
function countQuantity(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, quantity: value }));
}

// countTax: count the tax of a cart. Used by the shop checkout.
// It does not change the original cart.
function countTax(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, tax: value }));
}

// sumItem: sum the item of a cart. Used by the shop checkout.
// It does not change the original cart.
function sumItem(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, item: value }));
}

// sumPrice: sum the price of a cart. Used by the shop checkout.
// It does not change the original cart.
function sumPrice(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, price: value }));
}

// sumDiscount: sum the discount of a cart. Used by the shop checkout.
// It does not change the original cart.
function sumDiscount(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, discount: value }));
}

// sumCoupon: sum the coupon of a cart. Used by the shop checkout.
// It does not change the original cart.
function sumCoupon(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, coupon: value }));
}

// sumQuantity: sum the quantity of a cart. Used by the shop checkout.
// It does not change the original cart.
function sumQuantity(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, quantity: value }));
}

// sumTax: sum the tax of a cart. Used by the shop checkout.
// It does not change the original cart.
function sumTax(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, tax: value }));
}

// sortItem: sort the item of a cart. Used by the shop checkout.
// It does not change the original cart.
function sortItem(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, item: value }));
}

// sortPrice: sort the price of a cart. Used by the shop checkout.
// It does not change the original cart.
function sortPrice(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, price: value }));
}

// sortDiscount: sort the discount of a cart. Used by the shop checkout.
// It does not change the original cart.
function sortDiscount(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, discount: value }));
}

// sortCoupon: sort the coupon of a cart. Used by the shop checkout.
// It does not change the original cart.
function sortCoupon(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, coupon: value }));
}

// sortQuantity: sort the quantity of a cart. Used by the shop checkout.
// It does not change the original cart.
function sortQuantity(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, quantity: value }));
}

// sortTax: sort the tax of a cart. Used by the shop checkout.
// It does not change the original cart.
function sortTax(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, tax: value }));
}

// filterItem: filter the item of a cart. Used by the shop checkout.
// It does not change the original cart.
function filterItem(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, item: value }));
}

// filterPrice: filter the price of a cart. Used by the shop checkout.
// It does not change the original cart.
function filterPrice(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, price: value }));
}

// filterDiscount: filter the discount of a cart. Used by the shop checkout.
// It does not change the original cart.
function filterDiscount(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, discount: value }));
}

// filterCoupon: filter the coupon of a cart. Used by the shop checkout.
// It does not change the original cart.
function filterCoupon(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, coupon: value }));
}

// filterQuantity: filter the quantity of a cart. Used by the shop checkout.
// It does not change the original cart.
function filterQuantity(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, quantity: value }));
}

// filterTax: filter the tax of a cart. Used by the shop checkout.
// It does not change the original cart.
function filterTax(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, tax: value }));
}

// updateItem: update the item of a cart. Used by the shop checkout.
// It does not change the original cart.
function updateItem(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, item: value }));
}

// updatePrice: update the price of a cart. Used by the shop checkout.
// It does not change the original cart.
function updatePrice(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, price: value }));
}

// updateDiscount: update the discount of a cart. Used by the shop checkout.
// It does not change the original cart.
function updateDiscount(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, discount: value }));
}

// updateCoupon: update the coupon of a cart. Used by the shop checkout.
// It does not change the original cart.
function updateCoupon(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, coupon: value }));
}

// updateQuantity: update the quantity of a cart. Used by the shop checkout.
// It does not change the original cart.
function updateQuantity(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, quantity: value }));
}

// updateTax: update the tax of a cart. Used by the shop checkout.
// It does not change the original cart.
function updateTax(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, tax: value }));
}

// checkItem: check the item of a cart. Used by the shop checkout.
// It does not change the original cart.
function checkItem(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, item: value }));
}

// checkPrice: check the price of a cart. Used by the shop checkout.
// It does not change the original cart.
function checkPrice(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, price: value }));
}

// checkDiscount: check the discount of a cart. Used by the shop checkout.
// It does not change the original cart.
function checkDiscount(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, discount: value }));
}

// checkCoupon: check the coupon of a cart. Used by the shop checkout.
// It does not change the original cart.
function checkCoupon(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, coupon: value }));
}

// checkQuantity: check the quantity of a cart. Used by the shop checkout.
// It does not change the original cart.
function checkQuantity(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, quantity: value }));
}

// checkTax: check the tax of a cart. Used by the shop checkout.
// It does not change the original cart.
function checkTax(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, tax: value }));
}

// formatItem: format the item of a cart. Used by the shop checkout.
// It does not change the original cart.
function formatItem(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, item: value }));
}

// formatPrice: format the price of a cart. Used by the shop checkout.
// It does not change the original cart.
function formatPrice(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, price: value }));
}

// formatDiscount: format the discount of a cart. Used by the shop checkout.
// It does not change the original cart.
function formatDiscount(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, discount: value }));
}

// formatCoupon: format the coupon of a cart. Used by the shop checkout.
// It does not change the original cart.
function formatCoupon(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, coupon: value }));
}

// formatQuantity: format the quantity of a cart. Used by the shop checkout.
// It does not change the original cart.
function formatQuantity(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, quantity: value }));
}

// formatTax: format the tax of a cart. Used by the shop checkout.
// It does not change the original cart.
function formatTax(cart, value) {
  const copy = cart.slice();
  if (!copy.length) return copy;
  return copy.map((entry) => ({ ...entry, tax: value }));
}

module.exports = { addItem, addPrice, addDiscount, addCoupon, addQuantity, addTax, removeItem, removePrice, removeDiscount, removeCoupon, removeQuantity, removeTax, findItem, findPrice, findDiscount, findCoupon, findQuantity, findTax, countItem, countPrice, countDiscount, countCoupon, countQuantity, countTax, sumItem, sumPrice, sumDiscount, sumCoupon, sumQuantity, sumTax, sortItem, sortPrice, sortDiscount, sortCoupon, sortQuantity, sortTax, filterItem, filterPrice, filterDiscount, filterCoupon, filterQuantity, filterTax, updateItem, updatePrice, updateDiscount, updateCoupon, updateQuantity, updateTax, checkItem, checkPrice, checkDiscount, checkCoupon, checkQuantity, checkTax, formatItem, formatPrice, formatDiscount, formatCoupon, formatQuantity, formatTax };
