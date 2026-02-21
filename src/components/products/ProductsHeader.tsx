"use client";

import { Search, ScanBarcode } from "lucide-react";

type Props = {
  search: string;
  onSearch: (v: string) => void;
  category: string;
  onCategory: (v: string) => void;
  onOpenScanner: () => void;
  categories: string[];
  total: number;
};

export default function ProductsHeader({
  search,
  onSearch,
  category,
  onCategory,
  onOpenScanner,
  categories,
  total,
}: Props) {
  return (
    <div className="space-y-4">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-normal tracking-tight text-on-surface">
          Products
        </h1>
        <p className="text-sm text-on-surface-variant mt-0.5">
          {total} items total
        </p>
      </div>

      {/* Search Field with inline Barcode Scanner Button */}
      <div className="flex items-center gap-2 h-12 pl-4 pr-1.5 rounded-shape-full bg-surface-container border border-outline-variant focus-within:border-primary focus-within:bg-surface-container-lowest transition-colors">
        <Search size={18} className="text-on-surface-variant flex-shrink-0" />
        <input
          type="text"
          placeholder="Search products…"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
          className="flex-1 bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant outline-none"
        />

        {/* Divider */}
        <div className="w-px h-5 bg-outline-variant flex-shrink-0" />

        {/* Barcode Scanner Trigger */}
        <button
          onClick={onOpenScanner}
          className="w-9 h-9 rounded-shape-full flex items-center justify-center text-on-surface-variant hover:bg-on-surface/8 active:bg-on-surface/12 transition-colors flex-shrink-0"
          aria-label="Open barcode scanner"
        >
          <ScanBarcode size={18} />
        </button>
      </div>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {categories.map((cat) => {
          const isActive = category === cat;
          return (
            <button
              key={cat}
              onClick={() => onCategory(cat)}
              className={`flex-shrink-0 h-8 px-4 rounded-shape-full text-sm font-medium transition-colors duration-200
                ${
                  isActive
                    ? "bg-secondary-container text-on-secondary-container"
                    : "border border-outline-variant text-on-surface-variant hover:bg-surface-container"
                }`}
            >
              {cat}
            </button>
          );
        })}
      </div>
    </div>
  );
}
