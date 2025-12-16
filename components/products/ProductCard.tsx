"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { addToCart, isInCart, type CartItem } from "../../lib/cart";

interface ProductCardProps {
  id: number;
  title: string;
  price: number;
  discont_price: number | null;
  image: string;
  showAddToCart?: boolean;
}

export function ProductCard({
  id,
  title,
  price,
  discont_price,
  image,
  showAddToCart = false,
}: ProductCardProps) {
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    setIsAdded(isInCart(id));
  }, [id]);

  const hasDiscount = discont_price !== null && discont_price < price;
  const discountPercent = hasDiscount
    ? Math.round(((price - discont_price!) / price) * 100)
    : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const product: Omit<CartItem, 'quantity'> = {
      id,
      title,
      price,
      discont_price,
      image,
    };
    
    addToCart(product);
    setIsAdded(true);
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  };

  return (
    <div className="group bg-white rounded-lg overflow-hidden border border-gray-300 hover:shadow-md transition-shadow flex flex-col">
      <Link href={`/products/${id}`} className="flex-1 flex flex-col">
        <div className="relative w-full aspect-square overflow-hidden border-b border-gray-300">
          <Image
            src={`http://localhost:3333${image.startsWith('/') ? image : '/' + image}`}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            unoptimized
          />
          {hasDiscount && (
            <div className="absolute top-2 right-2 bg-green-600 text-white font-semibold text-[20px] px-2 py-1 rounded">
              -{discountPercent}%
            </div>
          )}
        </div>
        <div className="p-4 flex-1 flex flex-col">
          <h3 className="text-gray-900 font-medium text-[20px] mb-2 line-clamp-2">
            {title}
          </h3>
          <div className="flex items-end gap-2 mb-3">
            <span className="text-gray-900 font-semibold text-[40px] leading-none">
              ${hasDiscount ? discont_price : price}
            </span>
            {hasDiscount && (
              <span className="text-gray-500 font-medium text-[20px] line-through leading-none mb-1">
                ${price}
              </span>
            )}
          </div>
        </div>
      </Link>
      {showAddToCart && (
        <div className="px-4 pb-4">
          {isAdded ? (
            <button
              className="w-full bg-white border-2 border-gray-300 text-gray-900 font-medium text-[20px] py-3 px-4 rounded-lg transition-colors duration-200"
              disabled
            >
              Added
            </button>
          ) : (
            <button
              onClick={handleAddToCart}
              className="w-full bg-green-600 text-white font-medium text-[20px] py-3 px-4 rounded-lg hover:bg-black transition-colors duration-200"
            >
              Add to cart
            </button>
          )}
        </div>
      )}
    </div>
  );
}
