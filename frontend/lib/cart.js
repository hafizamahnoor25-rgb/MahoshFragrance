export const CART_KEY = 'mahosh-cart';
export const WHATSAPP_NUMBER = '923054557872';

export function formatPrice(price) {
  return `Rs ${Number(price).toLocaleString('en-PK')}`;
}

export function readCart() {
  if (typeof window === 'undefined') return [];

  try {
    return JSON.parse(window.localStorage.getItem(CART_KEY)) || [];
  } catch (_error) {
    return [];
  }
}

export function writeCart(cart) {
  window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
  window.dispatchEvent(new Event('mahosh-cart-updated'));
}

export function addToCart(product) {
  const cart = readCart();
  const existing = cart.find((item) => item.name === product.name);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  writeCart(cart);
  return cart;
}

export function cartTotal(cart) {
  return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
