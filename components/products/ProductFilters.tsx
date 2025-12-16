"use client";

import { useState } from "react";

interface ProductFiltersProps {
  onPriceChange: (from: number | null, to: number | null) => void;
  onDiscountChange: (checked: boolean) => void;
  onSortChange: (sort: string) => void;
}

export function ProductFilters({
  onPriceChange,
  onDiscountChange,
  onSortChange,
}: ProductFiltersProps) {
  const [priceFrom, setPriceFrom] = useState<string>("");
  const [priceTo, setPriceTo] = useState<string>("");
  const [discountChecked, setDiscountChecked] = useState(false);
  const [sortValue, setSortValue] = useState("default");

  const handlePriceFromChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPriceFrom(value);
    onPriceChange(value ? Number(value) : null, priceTo ? Number(priceTo) : null);
  };

  const handlePriceToChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPriceTo(value);
    onPriceChange(priceFrom ? Number(priceFrom) : null, value ? Number(value) : null);
  };

  const handleDiscountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setDiscountChecked(checked);
    onDiscountChange(checked);
  };

  const handleSortChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSortValue(value);
    onSortChange(value);
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-6 mb-8">
      <div className="flex items-center gap-2">
        <label className="text-gray-900 font-medium text-[20px] whitespace-nowrap">
          Price
        </label>
        <input
          type="number"
          placeholder="from"
          value={priceFrom}
          onChange={handlePriceFromChange}
          className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <input
          type="number"
          placeholder="to"
          value={priceTo}
          onChange={handlePriceToChange}
          className="w-24 border border-gray-300 rounded-lg px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="discount"
          checked={discountChecked}
          onChange={handleDiscountChange}
          className="w-5 h-5 border-gray-300 rounded text-green-600 focus:ring-green-500"
        />
        <label
          htmlFor="discount"
          className="text-gray-900 font-medium text-[20px] cursor-pointer"
        >
          Discounted items
        </label>
      </div>

      <div className="flex items-center gap-2 ml-auto">
        <label className="text-gray-900 font-medium text-[20px] whitespace-nowrap">
          Sorted
        </label>
        <select
          value={sortValue}
          onChange={handleSortChange}
          className="border border-gray-300 rounded-lg px-4 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-green-500 min-w-[180px]"
        >
          <option value="default">by default</option>
          <option value="price-high-low">price: high-low</option>
          <option value="price-low-high">price: low-high</option>
          <option value="discount">first with discount</option>
          <option value="newest">newest</option>
        </select>
      </div>
    </div>
  );
}
