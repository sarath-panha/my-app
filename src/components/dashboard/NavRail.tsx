"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingCart,
  Package,
  Users,
  BarChart2,
  Settings,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/dashboard/products", icon: Package },
  { label: "Customers", href: "/dashboard/customers", icon: Users },
  { label: "Orders", href: "/dashboard/orders", icon: ShoppingCart },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart2 },
];

export default function NavRail() {
  const pathname = usePathname();

  return (
    <nav className="hidden md:flex flex-col items-center w-20 min-h-screen bg-surface-container-low border-r border-outline-variant py-4 flex-shrink-0">
      {/* App Logo Mark */}
      <div className="w-10 h-10 rounded-shape-sm bg-primary flex items-center justify-center mb-8">
        <span className="text-on-primary font-medium text-base">M</span>
      </div>

      {/* Destinations */}
      <div className="flex flex-col items-center gap-2 flex-1 w-full px-2">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-1 w-full group"
            >
              {/* M3 Active Indicator — pill shape */}
              <div
                className={`w-14 h-8 rounded-shape-full flex items-center justify-center transition-colors duration-200
                ${isActive ? "bg-primary-container" : "hover:bg-on-surface/8"}`}
              >
                <Icon
                  size={20}
                  strokeWidth={isActive ? 2.5 : 1.5}
                  className={
                    isActive
                      ? "text-on-primary-container"
                      : "text-on-surface-variant"
                  }
                />
              </div>
              <span
                className={`text-[10px] font-medium text-center leading-tight transition-colors
                ${isActive ? "text-on-surface" : "text-on-surface-variant"}`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>

      {/* Settings pinned bottom */}
      <Link
        href="/dashboard/settings"
        className="flex flex-col items-center gap-1 w-full px-2 mb-2 group"
      >
        <div
          className={`w-14 h-8 rounded-shape-full flex items-center justify-center transition-colors
          ${pathname === "/dashboard/settings" ? "bg-primary-container" : "hover:bg-on-surface/8"}`}
        >
          <Settings
            size={20}
            strokeWidth={1.5}
            className={
              pathname === "/dashboard/settings"
                ? "text-on-primary-container"
                : "text-on-surface-variant"
            }
          />
        </div>
        <span className="text-[10px] font-medium text-on-surface-variant">
          Settings
        </span>
      </Link>
    </nav>
  );
}
