"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { addToCart, isInCart, type CartItem } from "../../../lib/cart";
import { Loader } from "../../../components/Loader";

interface Product {
  id: number;
  title: string;
  price: number;
  discont_price: number | null;
  image: string;
  description: string;
}

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await fetch(
          `http://localhost:3333/products/${params.id}`,
          { cache: "no-store" }
        );

        if (response.ok) {
          const data = await response.json();
          if (Array.isArray(data) && data.length > 0) {
            setProduct(data[0]);
            setIsAdded(isInCart(data[0].id));
          } else {
            router.push("/products");
          }
        } else {
          router.push("/products");
        }
      } catch (error) {
        console.error("Error fetching product:", error);
        router.push("/products");
      } finally {
        setLoading(false);
      }
    };

    if (params.id) {
      fetchProduct();
    }
  }, [params.id, router]);

  const handleQuantityChange = (delta: number) => {
    const newQuantity = quantity + delta;
    if (newQuantity >= 1) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = () => {
    if (!product) return;

    const cartItem: Omit<CartItem, 'quantity'> = {
      id: product.id,
      title: product.title,
      price: product.price,
      discont_price: product.discont_price,
      image: product.image,
    };

    for (let i = 0; i < quantity; i++) {
      addToCart(cartItem);
    }

    setIsAdded(true);
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Loader />
        </div>
      </main>
    );
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <p className="text-gray-500 text-[24px] mb-4">Product not found</p>
            <Link
              href="/products"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold text-[20px] px-6 py-3 rounded-lg transition-colors"
            >
              Back to Products
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const hasDiscount = product.discont_price !== null && product.discont_price < product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.price - product.discont_price!) / product.price) * 100)
    : 0;
  const displayPrice = hasDiscount ? product.discont_price! : product.price;

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
          <div className="flex-1">
            <div className="relative w-full aspect-square bg-white rounded-lg overflow-hidden border border-gray-300">
              <Image
                src={`http://localhost:3333${product.image.startsWith('/') ? product.image : '/' + product.image}`}
                alt={product.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <h1 className="text-[48px] sm:text-[56px] md:text-[64px] font-bold text-gray-900 mb-6">
              {product.title}
            </h1>

            <div className="flex items-end gap-4 mb-6">
              <span className="text-gray-900 font-semibold text-[64px] leading-none">
                ${displayPrice}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-gray-500 font-medium text-[40px] line-through leading-none mb-2">
                    ${product.price}
                  </span>
                  <span className="bg-green-600 text-white font-semibold text-[28px] px-3 py-1 rounded mb-2">
                    -{discountPercent}%
                  </span>
                </>
              )}
            </div>

            <div className="flex items-center gap-4 mb-8">
              <div className="flex items-center shadow-sm" style={{ width: '200px', height: '58px' }}>
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="h-full flex items-center justify-center bg-white border border-gray-300 rounded-l-lg border-r-0 text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ width: '58px' }}
                >
                  <span className="text-[20px] font-normal">−</span>
                </button>
                <div className="h-full flex items-center justify-center bg-white border-t border-b border-gray-300 text-gray-900 font-medium text-[20px]"
                  style={{ flex: 1 }}
                >
                  {quantity}
                </div>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="h-full flex items-center justify-center bg-white border border-gray-300 rounded-r-lg border-l-0 text-gray-600 hover:bg-gray-50 transition-colors"
                  style={{ width: '58px' }}
                >
                  <span className="text-[20px] font-normal">+</span>
                </button>
              </div>

              {isAdded ? (
                <button
                  className="bg-white border-2 border-gray-300 text-gray-900 font-medium text-[20px] rounded-lg transition-colors duration-200"
                  style={{ width: '316px', height: '58px' }}
                  disabled
                >
                  Added
                </button>
              ) : (
                <button
                  onClick={handleAddToCart}
                  className="bg-green-600 text-white font-medium text-[20px] rounded-lg hover:bg-black transition-colors duration-200"
                  style={{ width: '316px', height: '58px' }}
                >
                  Add to cart
                </button>
              )}
            </div>

            <div className="mt-auto">
              <h2 className="text-gray-900 font-bold text-[28px] mb-4">Description</h2>
              <p className="text-gray-700 text-[20px] leading-relaxed whitespace-pre-line">
                {product.description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

