"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart2,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/dashboard/products", icon: Package },
  { label: "Customers", href: "/dashboard/customers", icon: Users },
  { label: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart2 },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 h-20 bg-surface-container border-t border-outline-variant flex items-end justify-around px-2 pb-2">
      {navItems.map(({ label, href, icon: Icon }) => {
        const isActive = pathname === href;
        return (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center gap-1 flex-1 pt-2"
          >
            {/* M3 Active Indicator pill */}
            <div
              className={`w-16 h-8 rounded-shape-full flex items-center justify-center transition-colors duration-200
              ${isActive ? "bg-secondary-container" : ""}`}
            >
              <Icon
                size={20}
                strokeWidth={isActive ? 2.5 : 1.5}
                className={
                  isActive
                    ? "text-on-secondary-container"
                    : "text-on-surface-variant"
                }
              />
            </div>
            <span
              className={`text-[10px] font-medium transition-colors
              ${isActive ? "text-on-surface" : "text-on-surface-variant"}`}
            >
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
