"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useRef } from "react";

export function SalesFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [priceFrom, setPriceFrom] = useState(searchParams.get("priceFrom") || "");
  const [priceTo, setPriceTo] = useState(searchParams.get("priceTo") || "");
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
      
      if (priceFrom) {
        params.set("priceFrom", priceFrom);
      }
      
      if (priceTo) {
        params.set("priceTo", priceTo);
      }
      
      if (sortBy !== "default") {
        params.set("sort", sortBy);
      }

      const newURL = params.toString() ? `/sales?${params.toString()}` : "/sales";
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
  }, [priceFrom, priceTo, sortBy, router]);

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

