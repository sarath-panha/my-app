export type AdjustmentReason =
  | "restock"
  | "sale"
  | "damaged"
  | "returned"
  | "correction"
  | "transferred"
  | "expired";

export type AdjustmentType = "add" | "remove";

export type StockAdjustment = {
  id: string;
  productId: string;
  type: AdjustmentType;
  qty: number;
  reason: AdjustmentReason;
  note: string;
  before: number;
  after: number;
  createdAt: Date;
  createdBy: string;
};

export const ADJUSTMENT_REASONS: {
  value: AdjustmentReason;
  label: string;
  type: AdjustmentType | "both";
  emoji: string;
}[] = [
  { value: "restock", label: "Restock", type: "add", emoji: "📦" },
  { value: "returned", label: "Customer Return", type: "add", emoji: "↩️" },
  { value: "sale", label: "Manual Sale", type: "remove", emoji: "🛒" },
  { value: "damaged", label: "Damaged / Lost", type: "remove", emoji: "⚠️" },
  { value: "expired", label: "Expired", type: "remove", emoji: "🗓️" },
  { value: "transferred", label: "Transferred", type: "both", emoji: "🔄" },
  { value: "correction", label: "Stock Correction", type: "both", emoji: "✏️" },
];
