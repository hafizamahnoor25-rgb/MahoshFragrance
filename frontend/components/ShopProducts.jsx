'use client';

import { Heart, ShoppingBag, Star } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { addToCart, formatPrice } from '../lib/cart';

export default function ShopProducts({ products }) {
  const [addedProduct, setAddedProduct] = useState('');

  const handleAdd = (product) => {
    addToCart(product);
    setAddedProduct(product.name);
    window.setTimeout(() => setAddedProduct(''), 1600);
  };

  return (
    <>
      <div className="container productGrid">
        {products.map((product) => (
          <article className="productCard" key={product.name}>
            <div className="productImage">
              <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 33vw" />
              <button className="wishlist" aria-label={`Save ${product.name}`}>
                <Heart size={18} />
              </button>
            </div>
            <div className="productBody">
              <div>
                <p className="productCategory">{product.category}</p>
                <h3>{product.name}</h3>
              </div>
              <p>{product.description}</p>
              <div className="notes">
                {product.notes.map((note) => (
                  <span key={note}>{note}</span>
                ))}
              </div>
              <div className="productMeta">
                <strong>{formatPrice(product.price)}</strong>
                <span>
                  <Star size={16} fill="currentColor" /> {product.rating}
                </span>
              </div>
              <button className="button full" onClick={() => handleAdd(product)} type="button">
                <ShoppingBag size={18} /> {addedProduct === product.name ? 'Added' : 'Add to Cart'}
              </button>
            </div>
          </article>
        ))}
      </div>
      <div className="container cartCta">
        <Link href="/cart" className="button primary">
          View Cart <ShoppingBag size={18} />
        </Link>
      </div>
    </>
  );
}
