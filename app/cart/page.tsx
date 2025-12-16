"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { 
  getCart, 
  updateCartItemQuantity, 
  removeFromCart, 
  getCartItemCount, 
  getCartTotal,
  clearCart,
  type CartItem 
} from "../../lib/cart";

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState({
    name: "",
    phone: "",
    email: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  useEffect(() => {
    setCart(getCart());
  }, []);

  const handleQuantityChange = (productId: number, newQuantity: number) => {
    if (newQuantity < 1) return;
    updateCartItemQuantity(productId, newQuantity);
    setCart(getCart());
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  };

  const handleRemove = (productId: number) => {
    removeFromCart(productId);
    setCart(getCart());
    window.dispatchEvent(new CustomEvent('cartUpdated'));
  };

  const validateForm = (): boolean => {
    const newErrors = {
      name: "",
      phone: "",
      email: "",
    };

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "Phone number is required";
    } else if (!/^[\d\s\-\+\(\)]+$/.test(formData.phone)) {
      newErrors.phone = "Invalid phone number format";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }

    setErrors(newErrors);
    return !newErrors.name && !newErrors.phone && !newErrors.email;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    setIsSubmitting(true);

    try {
      const orderData = {
        name: formData.name,
        phone: formData.phone,
        email: formData.email,
        items: cart.map(item => ({
          id: item.id,
          quantity: item.quantity,
        })),
        total: getCartTotal(),
      };

      const response = await fetch("http://localhost:3333/order/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(orderData),
      });

      if (response.ok) {
        clearCart();
        setCart([]);
        setShowSuccessModal(true);
        setFormData({ name: "", phone: "", email: "" });
        window.dispatchEvent(new CustomEvent('cartUpdated'));
      } else {
        alert("Failed to place order. Please try again.");
      }
    } catch (error) {
      console.error("Error placing order:", error);
      alert("Failed to place order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const totalItems = getCartItemCount();
  const totalPrice = getCartTotal();

  return (
    <main className="min-h-screen bg-white">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-[48px] sm:text-[56px] md:text-[64px] font-bold text-gray-900">
            Shopping cart
          </h1>
          <div className="flex items-center flex-1 ml-8">
            <div className="flex-1 border-t border-gray-300"></div>
            <Link
              href="/products"
              className="text-gray-500 hover:text-gray-900 font-medium text-[20px] transition-colors border border-gray-300 rounded-lg px-4 py-2 whitespace-nowrap"
            >
              Back to the store
            </Link>
          </div>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-500 text-[24px] mb-6">
              Looks like you have no items in your basket currently.
            </p>
            <Link
              href="/products"
              className="inline-block bg-green-600 hover:bg-green-700 text-white font-semibold text-[20px] px-6 py-3 rounded-lg transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1">
              <div className="space-y-4">
                {cart.map((item) => {
                  const hasDiscount = item.discont_price !== null && item.discont_price < item.price;
                  const displayPrice = hasDiscount ? item.discont_price! : item.price;
                  
                  return (
                    <div
                      key={item.id}
                      className="bg-white border border-gray-300 rounded-lg p-4 flex flex-col sm:flex-row gap-4 relative"
                    >
                      <div className="relative w-full sm:w-32 h-32 flex-shrink-0 rounded-lg overflow-hidden">
                        <Image
                          src={`http://localhost:3333${item.image.startsWith('/') ? item.image : '/' + item.image}`}
                          alt={item.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h3 className="text-gray-900 font-medium text-[20px] mb-2">
                            {item.title}
                          </h3>
                          <div className="flex items-end gap-2">
                            <span className="text-gray-900 font-semibold text-[40px] leading-none">
                              ${displayPrice}
                            </span>
                            {hasDiscount && (
                              <span className="text-gray-500 font-medium text-[20px] line-through leading-none mb-1">
                                ${item.price}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 mt-4">
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                            className="w-9 h-9 border border-gray-300 rounded flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors"
                          >
                            -
                          </button>
                          <span className="text-gray-900 font-medium text-[20px] min-w-[2rem] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                            className="w-9 h-9 border border-gray-300 rounded flex items-center justify-center text-gray-700 hover:bg-gray-100 transition-colors"
                          >
                            +
                          </button>
                        </div>
                      </div>

                      <button
                        onClick={() => handleRemove(item.id)}
                        className="absolute top-4 right-4 text-gray-400 hover:text-gray-900 transition-colors"
                        aria-label="Remove item"
                      >
                        <svg
                          className="w-6 h-6"
                          fill="none"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:w-96 flex-shrink-0">
              <div className="bg-gray-100 rounded-lg p-6 sticky top-4">
                <h2 className="text-gray-900 font-bold text-[28px] mb-6">
                  Order details
                </h2>

                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-700 font-medium text-[20px]">
                      {totalItems} {totalItems === 1 ? 'item' : 'items'}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-900 font-bold text-[28px]">Total</span>
                    <span className="text-gray-900 font-bold text-[40px]">
                      ${totalPrice.toFixed(2).replace('.', ',')}
                    </span>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <input
                      type="text"
                      placeholder="Name"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors({ ...errors, name: "" });
                      }}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.name ? "border-red-500" : "border-gray-300"
                      } text-gray-900 font-medium text-[20px] focus:outline-none focus:ring-2 focus:ring-green-400`}
                    />
                    {errors.name && (
                      <p className="text-red-500 text-sm mt-1">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="tel"
                      placeholder="Phone number"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors({ ...errors, phone: "" });
                      }}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.phone ? "border-red-500" : "border-gray-300"
                      } text-gray-900 font-medium text-[20px] focus:outline-none focus:ring-2 focus:ring-green-400`}
                    />
                    {errors.phone && (
                      <p className="text-red-500 text-sm mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => {
                        setFormData({ ...formData, email: e.target.value });
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      className={`w-full px-4 py-3 rounded-lg border ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      } text-gray-900 font-medium text-[20px] focus:outline-none focus:ring-2 focus:ring-green-400`}
                    />
                    {errors.email && (
                      <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white font-semibold text-[20px] py-3 px-4 rounded-lg transition-colors"
                  >
                    {isSubmitting ? "Processing..." : "Order"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>

      {showSuccessModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-green-600 rounded-lg p-8 max-w-md w-full relative">
            <button
              onClick={() => {
                setShowSuccessModal(false);
                router.push("/");
              }}
              className="absolute top-4 right-4 text-white hover:text-gray-200 transition-colors"
              aria-label="Close"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <h2 className="text-white font-bold text-[32px] mb-4">Congratulations!</h2>
            <p className="text-white text-[20px] mb-2">
              Your order has been successfully placed on the website.
            </p>
            <p className="text-white text-[20px]">
              A manager will contact you shortly to confirm your order.
            </p>
          </div>
        </div>
      )}
    </main>
  );
}

