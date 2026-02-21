"use client";

import { useState, useEffect } from "react";
import {
  X,
  Plus,
  Minus,
  PackagePlus,
  PackageMinus,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
} from "lucide-react";
import {
  ADJUSTMENT_REASONS,
  type AdjustmentReason,
  type AdjustmentType,
} from "@/types/stock";
import {
  adjustStock,
  getAdjustmentHistory,
  getCurrentStock,
} from "@/lib/stock-service";
import { type Product } from "@/types/product";

/* ── Helpers ─────────────────────────────────── */
function StockPill({ stock }: { stock: number }) {
  if (stock === 0)
    return (
      <span className="px-2.5 py-0.5 rounded-shape-full text-xs font-medium bg-error-container text-on-error-container">
        Out of stock
      </span>
    );
  if (stock <= 5)
    return (
      <span className="px-2.5 py-0.5 rounded-shape-full text-xs font-medium bg-tertiary-container text-on-tertiary-container">
        Low · {stock}
      </span>
    );
  return (
    <span className="px-2.5 py-0.5 rounded-shape-full text-xs font-medium bg-primary-container text-on-primary-container">
      {stock} in stock
    </span>
  );
}

function formatDate(d: Date) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(d);
}

/* ── Types ───────────────────────────────────── */
type SaveState = "idle" | "saving" | "success" | "error";

type Props = {
  open: boolean;
  onClose: () => void;
  product: Product | null;
  onStockUpdated?: (productId: string, newStock: number) => void;
};

/* ── Component ───────────────────────────────── */
export default function StockAdjustmentSheet({
  open,
  onClose,
  product,
  onStockUpdated,
}: Props) {
  const [visible, setVisible] = useState(false);
  const [type, setType] = useState<AdjustmentType>("add");
  const [qty, setQty] = useState(1);
  const [qtyInput, setQtyInput] = useState("1");
  const [reason, setReason] = useState<AdjustmentReason>("restock");
  const [note, setNote] = useState("");
  const [saveState, setSaveState] = useState<SaveState>("idle");
  const [currentStock, setCurrentStock] = useState(0);
  const [history, setHistory] = useState(
    getAdjustmentHistory(product?.id ?? ""),
  );
  const [activeTab, setActiveTab] = useState<"adjust" | "history">("adjust");

  // Animate in/out
  useEffect(() => {
    if (open) {
      setVisible(true);
      setType("add");
      setQty(1);
      setQtyInput("1");
      setReason("restock");
      setNote("");
      setSaveState("idle");
      setActiveTab("adjust");
      if (product) {
        setCurrentStock(getCurrentStock(product.id));
        setHistory(getAdjustmentHistory(product.id));
      }
    } else {
      const t = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(t);
    }
  }, [open, product]);

  if (!visible || !product) return null;

  // Reasons filtered by adjustment type
  const filteredReasons = ADJUSTMENT_REASONS.filter(
    (r) => r.type === type || r.type === "both",
  );

  // Auto-select first valid reason when type changes
  const handleTypeChange = (t: AdjustmentType) => {
    setType(t);
    const first = ADJUSTMENT_REASONS.find(
      (r) => r.type === t || r.type === "both",
    );
    if (first) setReason(first.value);
  };

  // Projected stock preview
  const projected =
    type === "add" ? currentStock + qty : Math.max(0, currentStock - qty);

  const handleQtyInput = (val: string) => {
    setQtyInput(val);
    const n = parseInt(val, 10);
    if (!isNaN(n) && n >= 1) setQty(n);
  };

  const handleSave = async () => {
    if (qty < 1 || saveState === "saving") return;
    setSaveState("saving");
    try {
      const { newStock, adjustment } = await adjustStock({
        productId: product.id,
        type,
        qty,
        reason,
        note,
      });
      setCurrentStock(newStock);
      setHistory((prev) => [adjustment, ...prev]);
      setSaveState("success");
      onStockUpdated?.(product.id, newStock);
      // Reset after 1.5s
      setTimeout(() => {
        setSaveState("idle");
        setQty(1);
        setQtyInput("1");
        setNote("");
        setActiveTab("history");
      }, 1500);
    } catch {
      setSaveState("error");
      setTimeout(() => setSaveState("idle"), 2500);
    }
  };

  return (
    <>
      {/* Scrim */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-60 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />

      {/* M3 Bottom Sheet */}
      <div
        className={`
        fixed inset-x-0 bottom-0 z-70
        bg-surface-container-low rounded-t-[28px] shadow-elevation-3
        transition-transform duration-300 ease-out
        ${open ? "translate-y-0" : "translate-y-full"}
        max-h-[92dvh] flex flex-col
        md:inset-x-auto md:left-1/2 md:-translate-x-1/2
        md:w-full md:max-w-lg
        md:bottom-6 md:rounded-shape-xl
      `}
      >
        {/* Drag Handle (mobile) */}
        <div className="flex justify-center pt-3 pb-1 md:hidden flex-shrink-0">
          <div className="w-8 h-1 rounded-full bg-on-surface-variant/30" />
        </div>

        {/* Sheet Header */}
        <div className="flex items-center justify-between px-6 py-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-shape-md bg-surface-container-low flex items-center justify-center text-2xl flex-shrink-0">
              {product.emoji}
            </div>
            <div>
              <h2 className="text-base font-medium text-on-surface leading-tight">
                {product.name}
              </h2>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-xs font-mono text-on-surface-variant">
                  {product.sku}
                </span>
                <StockPill stock={currentStock} />
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-shape-full flex items-center justify-center text-on-surface-variant hover:bg-on-surface/8 transition-colors flex-shrink-0"
          >
            <X size={20} />
          </button>
        </div>

        {/* M3 Tab Row */}
        <div className="flex border-b border-outline-variant flex-shrink-0 px-6">
          {(["adjust", "history"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 pb-3 text-sm font-medium transition-colors capitalize relative
                ${activeTab === tab ? "text-primary" : "text-on-surface-variant hover:text-on-surface"}`}
            >
              {tab === "history" && history.length > 0 && (
                <span className="inline-flex items-center justify-center w-4 h-4 rounded-full bg-primary text-on-primary text-[10px] mr-1.5">
                  {history.length}
                </span>
              )}
              {tab === "adjust" ? "Adjust Stock" : "History"}
              {activeTab === tab && (
                <span className="absolute bottom-0 inset-x-0 h-0.5 bg-primary rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto flex-1">
          {/* ── Adjust Tab ── */}
          {activeTab === "adjust" && (
            <div className="px-6 py-5 space-y-6">
              {/* Add / Remove Type Toggle */}
              <div className="flex gap-3">
                {(["add", "remove"] as AdjustmentType[]).map((t) => {
                  const isActive = type === t;
                  return (
                    <button
                      key={t}
                      onClick={() => handleTypeChange(t)}
                      className={`flex-1 flex items-center justify-center gap-2 h-11 rounded-shape-lg text-sm font-medium transition-all duration-200
                        ${isActive && t === "add" ? "bg-tertiary-container text-on-tertiary-container shadow-elevation-1" : ""}
                        ${isActive && t === "remove" ? "bg-error-container text-on-error-container shadow-elevation-1" : ""}
                        ${!isActive ? "bg-surface-container border border-outline-variant text-on-surface-variant hover:bg-surface-container-high" : ""}
                      `}
                    >
                      {t === "add" ? (
                        <>
                          <PackagePlus size={17} /> Add Stock
                        </>
                      ) : (
                        <>
                          <PackageMinus size={17} /> Remove Stock
                        </>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Quantity Input */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-on-surface-variant uppercase tracking-wide">
                  Quantity
                </label>
                <div className="flex items-center gap-3">
                  {/* Stepper minus */}
                  <button
                    onClick={() => {
                      const n = Math.max(1, qty - 1);
                      setQty(n);
                      setQtyInput(String(n));
                    }}
                    disabled={qty <= 1}
                    className="w-11 h-11 rounded-shape-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container disabled:opacity-30 disabled:cursor-not-allowed transition-colors flex-shrink-0"
                  >
                    <Minus size={16} strokeWidth={2.5} />
                  </button>

                  {/* Direct input */}
                  <input
                    type="number"
                    min={1}
                    value={qtyInput}
                    onChange={(e) => handleQtyInput(e.target.value)}
                    onBlur={() => {
                      if (qty < 1) {
                        setQty(1);
                        setQtyInput("1");
                      }
                    }}
                    className="flex-1 h-11 rounded-shape-lg bg-surface-container border border-outline-variant text-center text-xl font-semibold text-on-surface outline-none focus:border-primary transition-colors [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  />

                  {/* Stepper plus */}
                  <button
                    onClick={() => {
                      const n = qty + 1;
                      setQty(n);
                      setQtyInput(String(n));
                    }}
                    className="w-11 h-11 rounded-shape-full border border-outline-variant flex items-center justify-center text-on-surface-variant hover:bg-surface-container transition-colors flex-shrink-0"
                  >
                    <Plus size={16} strokeWidth={2.5} />
                  </button>
                </div>

                {/* Stock preview */}
                <div className="flex items-center justify-between px-1 text-xs text-on-surface-variant">
                  <span>
                    Current:{" "}
                    <strong className="text-on-surface">{currentStock}</strong>
                  </span>
                  <ChevronRight size={13} className="opacity-50" />
                  <span>
                    After:{" "}
                    <strong
                      className={
                        projected === 0
                          ? "text-error"
                          : projected <= 5
                            ? "text-tertiary"
                            : "text-on-surface"
                      }
                    >
                      {projected}
                    </strong>
                  </span>
                </div>
              </div>

              {/* Reason Selector */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-on-surface-variant uppercase tracking-wide">
                  Reason
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {filteredReasons.map((r) => {
                    const isSelected = reason === r.value;
                    return (
                      <button
                        key={r.value}
                        onClick={() => setReason(r.value)}
                        className={`flex items-center gap-2.5 h-11 px-4 rounded-shape-lg text-sm font-medium transition-all duration-150 text-left
                          ${
                            isSelected
                              ? "bg-primary-container text-on-primary-container shadow-elevation-1"
                              : "bg-surface-container border border-outline-variant text-on-surface-variant hover:bg-surface-container-high"
                          }`}
                      >
                        <span className="text-base leading-none">
                          {r.emoji}
                        </span>
                        <span className="truncate">{r.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Note Input */}
              <div className="space-y-2">
                <label className="text-xs font-medium text-on-surface-variant uppercase tracking-wide">
                  Note{" "}
                  <span className="normal-case font-normal">(optional)</span>
                </label>
                <textarea
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="e.g. Batch #2024-B received from supplier…"
                  className="w-full px-4 py-3 rounded-shape-lg bg-surface-container border border-outline-variant text-sm text-on-surface placeholder:text-on-surface-variant outline-none focus:border-primary resize-none transition-colors"
                />
              </div>

              {/* Save Button */}
              <button
                onClick={handleSave}
                disabled={saveState === "saving" || saveState === "success"}
                className={`w-full h-12 rounded-shape-full text-sm font-medium transition-all duration-200 flex items-center justify-center gap-2
                  ${saveState === "success" ? "bg-tertiary-container text-on-tertiary-container" : ""}
                  ${saveState === "error" ? "bg-error-container text-on-error-container" : ""}
                  ${saveState === "saving" ? "bg-primary-container text-on-primary-container opacity-70 cursor-wait" : ""}
                  ${saveState === "idle" ? "bg-primary text-on-primary hover:shadow-elevation-2 active:shadow-elevation-1" : ""}
                `}
              >
                {saveState === "idle" && (
                  <>
                    <PackagePlus size={18} /> Save Adjustment
                  </>
                )}
                {saveState === "saving" && (
                  <>
                    <span className="w-4 h-4 border-2 border-on-primary-container/40 border-t-on-primary-container rounded-full animate-spin" />{" "}
                    Saving…
                  </>
                )}
                {saveState === "success" && (
                  <>
                    <CheckCircle2 size={18} /> Saved Successfully
                  </>
                )}
                {saveState === "error" && (
                  <>
                    <AlertCircle size={18} /> Failed — Try Again
                  </>
                )}
              </button>
            </div>
          )}

          {/* ── History Tab ── */}
          {activeTab === "history" && (
            <div className="py-2">
              {history.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-16 gap-3 text-center px-6">
                  <Clock
                    size={36}
                    className="text-on-surface-variant/40"
                    strokeWidth={1.2}
                  />
                  <p className="text-sm font-medium text-on-surface">
                    No adjustments yet
                  </p>
                  <p className="text-xs text-on-surface-variant">
                    Adjustments you save will appear here
                  </p>
                </div>
              ) : (
                <ul className="divide-y divide-outline-variant">
                  {history.map((entry) => (
                    <li
                      key={entry.id}
                      className="flex items-start gap-4 px-6 py-4"
                    >
                      {/* Type Icon */}
                      <div
                        className={`w-9 h-9 rounded-shape-full flex items-center justify-center flex-shrink-0 mt-0.5
                        ${entry.type === "add" ? "bg-tertiary-container" : "bg-error-container"}`}
                      >
                        {entry.type === "add" ? (
                          <PackagePlus
                            size={16}
                            className="text-on-tertiary-container"
                          />
                        ) : (
                          <PackageMinus
                            size={16}
                            className="text-on-error-container"
                          />
                        )}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-medium text-on-surface capitalize">
                            {
                              ADJUSTMENT_REASONS.find(
                                (r) => r.value === entry.reason,
                              )?.emoji
                            }{" "}
                            {
                              ADJUSTMENT_REASONS.find(
                                (r) => r.value === entry.reason,
                              )?.label
                            }
                          </span>
                          <span
                            className={`text-sm font-semibold flex-shrink-0 ${entry.type === "add" ? "text-tertiary" : "text-error"}`}
                          >
                            {entry.type === "add" ? "+" : "−"}
                            {entry.qty}
                          </span>
                        </div>

                        {entry.note && (
                          <p className="text-xs text-on-surface-variant mt-0.5 truncate">
                            {entry.note}
                          </p>
                        )}

                        <div className="flex items-center gap-1.5 mt-1.5 text-xs text-on-surface-variant">
                          <span>
                            {entry.before} → {entry.after}
                          </span>
                          <span className="text-outline">·</span>
                          <span>{entry.createdBy}</span>
                          <span className="text-outline">·</span>
                          <span>{formatDate(entry.createdAt)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
