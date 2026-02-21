import StatCard from "@/components/dashboard/StatCard";
import RecentOrders from "@/components/dashboard/RecentOrders";
import TopProducts from "@/components/dashboard/TopProducts";
import {
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  Bell,
  Search,
} from "lucide-react";

const stats = [
  {
    title: "Total Revenue",
    value: "$12,430",
    change: "+8.2%",
    positive: true,
    icon: DollarSign,
  },
  {
    title: "Total Orders",
    value: "348",
    change: "+5.1%",
    positive: true,
    icon: ShoppingCart,
  },
  {
    title: "Products",
    value: "89",
    change: "-2 items",
    positive: false,
    icon: Package,
  },
  {
    title: "Customers",
    value: "1,240",
    change: "+12.4%",
    positive: true,
    icon: Users,
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Desktop Page Header */}
      <div className="hidden md:flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-normal text-on-surface tracking-tight">
            Overview
          </h1>
          <p className="text-sm text-on-surface-variant mt-0.5">
            Saturday, February 21, 2026
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* M3 Search bar */}
          <button className="flex items-center gap-2 pl-4 pr-6 py-2 rounded-shape-full bg-surface-container border border-outline-variant text-sm text-on-surface-variant hover:bg-surface-container-high transition-colors">
            <Search size={16} />
            <span>Search</span>
          </button>

          {/* Notification Icon Button */}
          <button className="w-10 h-10 rounded-shape-full flex items-center justify-center hover:bg-on-surface/8 transition-colors relative">
            <Bell size={20} className="text-on-surface-variant" />
            <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-error border-2 border-surface" />
          </button>

          {/* Avatar */}
          <div className="w-9 h-9 rounded-shape-full bg-primary-container flex items-center justify-center cursor-pointer hover:shadow-elevation-1 transition-shadow">
            <span className="text-xs font-medium text-on-primary-container">
              SP
            </span>
          </div>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2">
          <RecentOrders />
        </div>
        <div>
          <TopProducts />
        </div>
      </div>
    </div>
  );
}
