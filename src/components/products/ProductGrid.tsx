"use client";

import { useState } from "react";
import { Product } from "@/types/product";
import { SlidersHorizontal } from "lucide-react";
import StockAdjustmentSheet from "./StockAdjustmentSheet";

function StockBadge({ stock }: { stock: number }) {
  if (stock === 0)
    return (
      <span className="px-2 py-0.5 rounded-shape-full text-[11px] font-medium bg-error-container text-on-error-container">
        Out of stock
      </span>
    );
  if (stock <= 5)
    return (
      <span className="px-2 py-0.5 rounded-shape-full text-[11px] font-medium bg-tertiary-container text-on-tertiary-container">
        Low · {stock}
      </span>
    );
  // ✅ Always show stock qty for healthy stock levels
  return (
    <span className="px-2 py-0.5 rounded-shape-full text-[11px] font-medium bg-surface/80 text-on-surface backdrop-blur-sm">
      {stock} in stock
    </span>
  );
}

function ProductCard({
  p,
  onAdjust,
}: {
  p: Product;
  onAdjust: (product: Product) => void;
}) {
  return (
    <div className="bg-surface-container-lowest rounded-shape-lg border border-outline-variant overflow-hidden hover:shadow-elevation-2 transition-shadow duration-200 group">
      {/* Image Area */}
      <div className="h-40 bg-surface-container-low flex items-center justify-center relative">
        <span className="text-6xl">{p.emoji}</span>

        {/* ✅ Always visible stock badge — top right */}
        <div className="absolute top-2.5 right-2.5">
          <StockBadge stock={p.stock} />
        </div>
      </div>

      {/* Product Info */}
      <div className="p-4 space-y-3">
        <div>
          <p className="text-[11px] text-on-surface-variant font-medium uppercase tracking-wide">
            {p.category}
          </p>
          <p className="text-sm font-medium text-on-surface mt-0.5 truncate">
            {p.name}
          </p>
        </div>

        {/* Price + Adjust Button — same row */}
        <div className="flex items-center justify-between gap-2">
          <span className="text-base font-semibold text-on-surface">
            ${p.price}
          </span>

          {/* ✅ Renamed from "Stock" to "Adjust" */}
          <button
            onClick={() => onAdjust(p)}
            className="flex items-center gap-1.5 h-8 px-3 rounded-shape-full bg-surface-container border border-outline-variant text-on-surface-variant text-xs font-medium hover:bg-primary-container hover:text-on-primary-container hover:border-transparent transition-all duration-200"
          >
            <SlidersHorizontal size={13} strokeWidth={2} />
            <span>Adjust</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ProductGrid({ products }: { products: Product[] }) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [stockOverrides, setStockOverrides] = useState<Record<string, number>>(
    {},
  );

  const handleAdjust = (product: Product) => {
    setSelectedProduct(product);
    setSheetOpen(true);
  };

  const handleStockUpdated = (productId: string, newStock: number) => {
    setStockOverrides((prev) => ({ ...prev, [productId]: newStock }));
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {products.map((p) => (
          <ProductCard
            key={p.id}
            p={{ ...p, stock: stockOverrides[p.id] ?? p.stock }}
            onAdjust={handleAdjust}
          />
        ))}
      </div>

      <StockAdjustmentSheet
        open={sheetOpen}
        onClose={() => setSheetOpen(false)}
        product={selectedProduct}
        onStockUpdated={handleStockUpdated}
      />
    </>
  );
}
