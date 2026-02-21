import {
  StockAdjustment,
  AdjustmentReason,
  AdjustmentType,
} from "@/types/stock";

// In-memory log for demo — replace with DB calls
const adjustmentLog: StockAdjustment[] = [];

// Mock product stock map — replace with DB/state
const stockMap: Record<string, number> = {
  P001: 42,
  P002: 18,
  P003: 5,
  P004: 67,
  P005: 0,
  P006: 23,
  P007: 88,
  P008: 3,
};

async function simulateDbWrite(adjustment: StockAdjustment): Promise<void> {
  // 🔌 Replace with your real DB call, e.g.:
  // await prisma.stockAdjustment.create({ data: adjustment });
  // await supabase.from("stock_adjustments").insert(adjustment);
  // await fetch("/api/stock/adjust", { method: "POST", body: JSON.stringify(adjustment) });
  return new Promise((res) => setTimeout(res, 600));
}

export async function adjustStock(params: {
  productId: string;
  type: AdjustmentType;
  qty: number;
  reason: AdjustmentReason;
  note: string;
  createdBy?: string;
}): Promise<{
  success: boolean;
  newStock: number;
  adjustment: StockAdjustment;
}> {
  const { productId, type, qty, reason, note, createdBy = "Admin" } = params;

  const before = stockMap[productId] ?? 0;
  const after = type === "add" ? before + qty : Math.max(0, before - qty);

  const adjustment: StockAdjustment = {
    id: `ADJ-${Date.now()}`,
    productId,
    type,
    qty,
    reason,
    note,
    before,
    after,
    createdAt: new Date(),
    createdBy,
  };

  await simulateDbWrite(adjustment);

  // Update in-memory stock
  stockMap[productId] = after;
  adjustmentLog.unshift(adjustment);

  return { success: true, newStock: after, adjustment };
}

export function getAdjustmentHistory(productId: string): StockAdjustment[] {
  return adjustmentLog.filter((a) => a.productId === productId);
}

export function getCurrentStock(productId: string): number {
  return stockMap[productId] ?? 0;
}
