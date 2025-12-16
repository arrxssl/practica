"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";

export function Filters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const categoryId = searchParams.get("categoryId");
  
  const [priceFrom, setPriceFrom] = useState(searchParams.get("priceFrom") || "");
  const [priceTo, setPriceTo] = useState(searchParams.get("priceTo") || "");
  const [discountedOnly, setDiscountedOnly] = useState(
    searchParams.get("discounted") === "true"
  );
  const [sortBy, setSortBy] = useState(searchParams.get("sort") || "default");
  
  const priceTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const isInitialMount = useRef(true);
  const prevPriceFromRef = useRef(priceFrom);
  const prevPriceToRef = useRef(priceTo);

  useEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;
      prevPriceFromRef.current = priceFrom;
      prevPriceToRef.current = priceTo;
      return;
    }

    const updateURL = () => {
      const params = new URLSearchParams();
      
      if (categoryId) {
        params.set("categoryId", categoryId);
      }
      
      if (priceFrom) {
        params.set("priceFrom", priceFrom);
      }
      
      if (priceTo) {
        params.set("priceTo", priceTo);
      }
      
      if (discountedOnly) {
        params.set("discounted", "true");
      }
      
      if (sortBy !== "default") {
        params.set("sort", sortBy);
      }

      const newURL = params.toString() ? `/products?${params.toString()}` : "/products";
      router.replace(newURL, { scroll: false });
    };

    const priceChanged = 
      priceFrom !== prevPriceFromRef.current ||
      priceTo !== prevPriceToRef.current;

    if (priceTimeoutRef.current) {
      clearTimeout(priceTimeoutRef.current);
    }

    if (priceChanged) {
      prevPriceFromRef.current = priceFrom;
      prevPriceToRef.current = priceTo;
      priceTimeoutRef.current = setTimeout(updateURL, 500);
    } else {
      updateURL();
    }

    return () => {
      if (priceTimeoutRef.current) {
        clearTimeout(priceTimeoutRef.current);
      }
    };
  }, [priceFrom, priceTo, discountedOnly, sortBy, categoryId, router]);

  return (
    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 mb-8">
      <div className="flex items-center gap-2">
        <label className="text-gray-700 font-medium text-base whitespace-nowrap">
          Price
        </label>
        <input
          type="number"
          placeholder="from"
          value={priceFrom}
          onChange={(e) => setPriceFrom(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium text-base focus:outline-none focus:ring-2 focus:ring-green-400 w-24"
        />
        <input
          type="number"
          placeholder="to"
          value={priceTo}
          onChange={(e) => setPriceTo(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium text-base focus:outline-none focus:ring-2 focus:ring-green-400 w-24"
        />
      </div>

      {/* кастомный чекбокс */}
      <div className="flex items-center gap-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <div className="relative">
            <input
              type="checkbox"
              checked={discountedOnly}
              onChange={(e) => setDiscountedOnly(e.target.checked)}
              className="sr-only"
            />
            <div
              className={`w-9 h-9 rounded border-2 flex items-center justify-center transition-colors duration-200 ${
                discountedOnly
                  ? "bg-green-600 border-green-600"
                  : "bg-white border-gray-300"
              }`}
            >
              {discountedOnly && (
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              )}
            </div>
          </div>
          <span className="text-gray-700 font-medium text-base">
            Discounted items
          </span>
        </label>
      </div>

      {/* выпадающий список сортировки */}
      <div className="flex items-center gap-2 sm:ml-auto">
        <label className="text-gray-700 font-medium text-base whitespace-nowrap">
          Sorted
        </label>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-300 rounded-lg px-3 py-2 text-gray-900 font-medium text-base focus:outline-none focus:ring-2 focus:ring-green-400 cursor-pointer"
        >
          <option value="default">by default</option>
          <option value="price-high">price: high-low</option>
          <option value="price-low">price: low-high</option>
          <option value="discount">first with discount</option>
          <option value="newest">newest</option>
        </select>
      </div>
    </div>
  );
}
