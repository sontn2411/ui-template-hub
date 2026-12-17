/**
 * Group repeated cart product entries by product id and count quantities.
 * @param {Array} cartProducts
 */
export function groupCartItems(cartProducts) {
  const grouped = cartProducts.reduce((acc, product) => {
    if (acc[product.id]) {
      acc[product.id].quantity += 1;
    } else {
      acc[product.id] = { ...product, quantity: 1 };
    }
    return acc;
  }, {});

  return Object.values(grouped);
}

/**
 * Sum the rupee total across grouped cart items.
 * @param {Array} items
 */
export function calculateCartTotal(items) {
  return items.reduce(
    (total, item) => total + parseInt(item.price.replace('₹', ''), 10) * item.quantity,
    0
  );
}
