'use client';

import { Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { cartTotal, formatPrice, readCart, writeCart } from '../lib/cart';

export default function CartClient() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    setCart(readCart());
  }, []);

  const updateQuantity = (name, quantity) => {
    const nextCart = cart
      .map((item) => (item.name === name ? { ...item, quantity } : item))
      .filter((item) => item.quantity > 0);
    setCart(nextCart);
    writeCart(nextCart);
  };

  const removeItem = (name) => updateQuantity(name, 0);

  if (cart.length === 0) {
    return (
      <div className="utilityPanel">
        <ShoppingBag size={42} />
        <h1>Your Cart</h1>
        <p>Your cart is empty. Add your favorite Mahosh perfume to place an order.</p>
        <Link href="/#shop" className="button primary">
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="cartPanel">
      <h1>Your Cart</h1>
      <div className="cartItems">
        {cart.map((item) => (
          <article className="cartItem" key={item.name}>
            <div>
              <strong>{item.name}</strong>
              <span>{formatPrice(item.price)}</span>
            </div>
            <div className="quantityControls">
              <button onClick={() => updateQuantity(item.name, item.quantity - 1)} type="button" aria-label="Decrease">
                <Minus size={16} />
              </button>
              <span>{item.quantity}</span>
              <button onClick={() => updateQuantity(item.name, item.quantity + 1)} type="button" aria-label="Increase">
                <Plus size={16} />
              </button>
              <button onClick={() => removeItem(item.name)} type="button" aria-label="Remove">
                <Trash2 size={16} />
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="cartSummary">
        <span>Total</span>
        <strong>{formatPrice(cartTotal(cart))}</strong>
      </div>
      <div className="cartActions">
        <Link href="/#shop" className="button ghost">
          Continue Shopping
        </Link>
        <Link href="/checkout" className="button primary">
          Checkout
        </Link>
      </div>
    </div>
  );
}
