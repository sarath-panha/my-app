const products = [
  { name: "Running Shoes", sales: 120, revenue: "$10,680", trend: "+12%" },
  { name: "Wireless Earbuds", sales: 95, revenue: "$4,275", trend: "+8%" },
  { name: "Yoga Mat", sales: 80, revenue: "$2,400", trend: "+5%" },
  { name: "Backpack", sales: 60, revenue: "$3,900", trend: "-2%" },
];

export default function TopProducts() {
  const max = Math.max(...products.map((p) => p.sales));

  return (
    <div className="bg-surface-container-lowest rounded-shape-lg border border-outline-variant overflow-hidden">
      <div className="px-6 py-4 border-b border-outline-variant">
        <h2 className="text-base font-medium text-on-surface">Top Products</h2>
        <p className="text-xs text-on-surface-variant mt-0.5">
          By units sold this month
        </p>
      </div>

      <ul className="divide-y divide-outline-variant">
        {products.map((product, i) => (
          <li
            key={product.name}
            className="px-6 py-4 hover:bg-surface-container-low transition-colors duration-150"
          >
            <div className="flex items-start gap-4">
              {/* Rank */}
              <span className="text-xs font-medium text-on-surface-variant w-4 mt-0.5 flex-shrink-0">
                {i + 1}
              </span>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-on-surface">
                    {product.name}
                  </span>
                  <span className="text-xs text-on-surface-variant ml-4 flex-shrink-0">
                    {product.revenue}
                  </span>
                </div>

                {/* M3 Linear Progress Track */}
                <div className="h-1.5 rounded-shape-full bg-surface-container overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-shape-full transition-all duration-700 ease-out"
                    style={{ width: `${(product.sales / max) * 100}%` }}
                  />
                </div>

                <div className="flex items-center justify-between mt-1.5">
                  <span className="text-xs text-on-surface-variant">
                    {product.sales} sold
                  </span>
                  <span
                    className={`text-xs font-medium ${product.trend.startsWith("+") ? "text-tertiary" : "text-error"}`}
                  >
                    {product.trend}
                  </span>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
