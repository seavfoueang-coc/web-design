const products = [
  { id: 1, name: "Apple", price: 2.5 },
  { id: 2, name: "Banana", price: 1.5 },
  { id: 3, name: "Orange", price: 3 },
  { id: 4, name: "Rice", price: 1.5 },
  { id: 5, name: "Chocolate", price: 3 },
];

const shoppingCart = [
  { id: 1, quantity: 2 },
  { id: 3, quantity: 1 },
];

function getCartTotalAmount() {
  return shoppingCart.reduce((total, item) => {
    const product = products.find((entry) => entry.id === item.id);
    return product ? total + product.price * item.quantity : total;
  }, 0);
}

function addProductToCart(productId) {
  const productExists = products.some((product) => product.id === productId);

  if (!productExists) {
    return false;
  }

  const cartItem = shoppingCart.find((item) => item.id === productId);

  if (cartItem) {
    cartItem.quantity += 1;
  } else {
    shoppingCart.push({ id: productId, quantity: 1 });
  }

  return true;
}

function removeProductFromCart(productId) {
  const cartIndex = shoppingCart.findIndex((item) => item.id === productId);

  if (cartIndex === -1) {
    return false;
  }

  if (shoppingCart[cartIndex].quantity > 1) {
    shoppingCart[cartIndex].quantity -= 1;
  } else {
    shoppingCart.splice(cartIndex, 1);
  }

  return true;
}

console.log(getCartTotalAmount());
addProductToCart(1);
console.log(JSON.stringify(shoppingCart));
addProductToCart(2);
console.log(JSON.stringify(shoppingCart));
removeProductFromCart(1);
console.log(JSON.stringify(shoppingCart));
removeProductFromCart(2);
console.log(JSON.stringify(shoppingCart));
