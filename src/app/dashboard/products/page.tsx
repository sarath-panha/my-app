"use client";

import { useState, useMemo } from "react";
import { PRODUCTS, CATEGORIES } from "@/types/product";
import ProductsHeader from "@/components/products/ProductsHeader";
import ProductGrid from "@/components/products/ProductGrid";
import ProductFAB from "@/components/products/ProductFAB";
import BarcodeScannerSheet from "@/components/products/BarcodeScannerSheet";

export default function ProductsPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [scannerOpen, setScannerOpen] = useState(false);

  const filtered = useMemo(
    () =>
      PRODUCTS.filter((p) => {
        const matchesCategory = category === "All" || p.category === category;
        const matchesSearch =
          p.name.toLowerCase().includes(search.toLowerCase()) ||
          p.sku.toLowerCase().includes(search.toLowerCase());
        return matchesCategory && matchesSearch;
      }),
    [search, category],
  );

  // When scanner finds a product, highlight it via search
  const handleProductFound = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (product) {
      setSearch(product.name);
      setCategory("All");
    }
  };

  return (
    <div className="space-y-6 relative">
      <ProductsHeader
        search={search}
        onSearch={setSearch}
        category={category}
        onCategory={setCategory}
        onOpenScanner={() => setScannerOpen(true)}
        categories={CATEGORIES}
        total={PRODUCTS.length}
      />

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-3">
          <span className="text-5xl">📦</span>
          <p className="text-base font-medium text-on-surface">
            No products found
          </p>
          <p className="text-sm text-on-surface-variant">
            Try adjusting your search or scan a barcode
          </p>
          <button
            onClick={() => {
              setSearch("");
              setCategory("All");
            }}
            className="mt-2 text-sm font-medium text-primary px-4 py-2 rounded-shape-full hover:bg-primary/8 transition-colors"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <ProductGrid products={filtered} />
      )}

      <BarcodeScannerSheet
        open={scannerOpen}
        onClose={() => setScannerOpen(false)}
        onProductFound={handleProductFound}
      />

      <ProductFAB />
    </div>
  );
}
