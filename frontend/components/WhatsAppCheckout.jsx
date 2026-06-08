'use client';

import { MessageCircle } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { WHATSAPP_NUMBER, cartTotal, formatPrice, readCart } from '../lib/cart';

export default function WhatsAppCheckout() {
  const [cart, setCart] = useState([]);
  const [form, setForm] = useState({ name: '', phone: '', city: '', address: '' });

  useEffect(() => {
    setCart(readCart());
  }, []);

  const update = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const orderText = [
    'Assalam o Alaikum, I want to place an order from Mahosh Fragrance.',
    '',
    ...cart.map((item) => `${item.name} x ${item.quantity} - ${formatPrice(item.price * item.quantity)}`),
    '',
    `Total: ${formatPrice(cartTotal(cart))}`,
    '',
    `Name: ${form.name}`,
    `Phone: ${form.phone}`,
    `City: ${form.city}`,
    `Address: ${form.address}`
  ].join('\n');

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(orderText)}`;

  if (cart.length === 0) {
    return (
      <div className="utilityPanel">
        <h1>Checkout</h1>
        <p>Your cart is empty. Add products first, then checkout.</p>
        <Link href="/#shop" className="button primary">
          Shop Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="cartPanel">
      <h1>Checkout</h1>
      <p>Fill your delivery details. Your order will be sent to Mahosh Fragrance on WhatsApp.</p>
      <form className="contactForm checkoutForm">
        <input name="name" value={form.name} onChange={update} placeholder="Full name" required />
        <input name="phone" value={form.phone} onChange={update} placeholder="Phone number" required />
        <input name="city" value={form.city} onChange={update} placeholder="City" required />
        <textarea name="address" value={form.address} onChange={update} placeholder="Complete address" rows="4" required />
        <div className="cartSummary">
          <span>Total</span>
          <strong>{formatPrice(cartTotal(cart))}</strong>
        </div>
        <a className="button primary full" href={whatsappUrl} target="_blank" rel="noopener noreferrer">
          <MessageCircle size={18} /> Send Order on WhatsApp
        </a>
      </form>
    </div>
  );
}
