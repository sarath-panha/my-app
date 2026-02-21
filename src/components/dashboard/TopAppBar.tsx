"use client";

import { usePathname } from "next/navigation";
import { Bell, Search } from "lucide-react";

const titles: Record<string, string> = {
  "/dashboard": "Dashboard",
  "/dashboard/orders": "Orders",
  "/dashboard/products": "Products",
  "/dashboard/customers": "Customers",
  "/dashboard/analytics": "Analytics",
  "/dashboard/settings": "Settings",
};

export default function TopAppBar() {
  const title = titles[usePathname()] ?? "MiniShop";

  return (
    <header className="md:hidden fixed top-0 inset-x-0 z-50 h-16 bg-surface-container-low border-b border-outline-variant flex items-center justify-between px-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-shape-sm bg-primary flex items-center justify-center">
          <span className="text-on-primary text-xs font-medium">M</span>
        </div>
        <span className="text-base font-medium text-on-surface">{title}</span>
      </div>

      <div className="flex items-center gap-1">
        <button className="w-10 h-10 rounded-shape-full flex items-center justify-center hover:bg-on-surface/8 transition-colors">
          <Search size={20} className="text-on-surface-variant" />
        </button>
        <button className="w-10 h-10 rounded-shape-full flex items-center justify-center hover:bg-on-surface/8 transition-colors relative">
          <Bell size={20} className="text-on-surface-variant" />
          <span className="absolute top-2.5 right-2.5 w-2 h-2 rounded-full bg-error border-2 border-surface-container-low" />
        </button>
        <div className="w-8 h-8 rounded-shape-full bg-primary-container flex items-center justify-center ml-1 cursor-pointer">
          <span className="text-xs font-medium text-on-primary-container">
            SP
          </span>
        </div>
      </div>
    </header>
  );
}
