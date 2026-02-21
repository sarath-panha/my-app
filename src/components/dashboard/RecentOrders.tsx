import { Package, ChevronRight } from "lucide-react";

const orders = [
  {
    id: "ORD-001",
    customer: "Alice Johnson",
    initials: "AJ",
    product: "Running Shoes",
    amount: "$89.00",
    status: "Delivered",
    date: "Feb 21, 2026",
  },
  {
    id: "ORD-002",
    customer: "Bob Smith",
    initials: "BS",
    product: "Wireless Earbuds",
    amount: "$45.00",
    status: "Pending",
    date: "Feb 20, 2026",
  },
  {
    id: "ORD-003",
    customer: "Carol White",
    initials: "CW",
    product: "Yoga Mat",
    amount: "$30.00",
    status: "Processing",
    date: "Feb 20, 2026",
  },
  {
    id: "ORD-004",
    customer: "David Lee",
    initials: "DL",
    product: "Water Bottle",
    amount: "$22.00",
    status: "Delivered",
    date: "Feb 19, 2026",
  },
  {
    id: "ORD-005",
    customer: "Eva Green",
    initials: "EG",
    product: "Backpack",
    amount: "$65.00",
    status: "Cancelled",
    date: "Feb 19, 2026",
  },
];

const statusStyles: Record<string, string> = {
  Delivered: "bg-tertiary-container text-on-tertiary-container",
  Pending: "bg-secondary-container text-on-secondary-container",
  Processing: "bg-primary-container text-on-primary-container",
  Cancelled: "bg-error-container text-on-error-container",
};

const statusDot: Record<string, string> = {
  Delivered: "bg-tertiary",
  Pending: "bg-secondary",
  Processing: "bg-primary",
  Cancelled: "bg-error",
};

export default function RecentOrders() {
  return (
    <div className="bg-surface-container-lowest rounded-shape-lg border border-outline-variant overflow-hidden">
      {/* Card Header */}
      <div className="px-6 py-4 border-b border-outline-variant flex items-center justify-between">
        <div>
          <h2 className="text-base font-medium text-on-surface">
            Recent Orders
          </h2>
          <p className="text-xs text-on-surface-variant mt-0.5">
            5 most recent transactions
          </p>
        </div>
        <button className="text-sm font-medium text-primary px-3 py-1.5 rounded-shape-full hover:bg-primary/8 transition-colors">
          View all
        </button>
      </div>

      {/* M3 List */}
      <ul className="divide-y divide-outline-variant">
        {orders.map((order) => (
          <li
            key={order.id}
            className="flex items-center gap-4 px-6 py-4 hover:bg-surface-container-low active:bg-surface-container transition-colors duration-150 cursor-pointer group"
          >
            {/* Leading Avatar */}
            <div className="w-10 h-10 rounded-shape-full bg-secondary-container flex items-center justify-center flex-shrink-0">
              <span className="text-sm font-medium text-on-secondary-container">
                {order.initials}
              </span>
            </div>

            {/* Content — headline + supporting text */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-on-surface truncate">
                  {order.customer}
                </span>
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <Package
                  size={11}
                  className="text-on-surface-variant flex-shrink-0"
                />
                <span className="text-xs text-on-surface-variant truncate">
                  {order.product}
                </span>
                <span className="text-xs text-outline">·</span>
                <span className="text-xs text-on-surface-variant flex-shrink-0">
                  {order.date}
                </span>
              </div>
            </div>

            {/* Trailing — amount + status chip */}
            <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
              <span className="text-sm font-medium text-on-surface">
                {order.amount}
              </span>
              <span
                className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-shape-full text-[11px] font-medium ${statusStyles[order.status]}`}
              >
                <span
                  className={`w-1.5 h-1.5 rounded-full ${statusDot[order.status]}`}
                />
                {order.status}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
