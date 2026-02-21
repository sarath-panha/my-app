"use client";

import { useEffect, useState, useCallback } from "react";
import dynamic from "next/dynamic";
import {
  X,
  Flashlight,
  FlashlightOff,
  ScanBarcode,
  RotateCcw,
  PackageSearch,
} from "lucide-react";
import { type IDetectedBarcode } from "@yudiel/react-qr-scanner";
import { PRODUCTS } from "@/types/product";

// Dynamically import scanner to avoid SSR issues
const Scanner = dynamic(
  () => import("@yudiel/react-qr-scanner").then((m) => m.Scanner),
  { ssr: false, loading: () => <ScannerPlaceholder /> },
);

function ScannerPlaceholder() {
  return (
    <div className="w-full aspect-square rounded-shape-lg bg-surface-container-high flex items-center justify-center">
      <div className="flex flex-col items-center gap-3 text-on-surface-variant">
        <ScanBarcode size={40} strokeWidth={1.2} />
        <p className="text-sm">Loading camera…</p>
      </div>
    </div>
  );
}

type ScanState = "scanning" | "found" | "not_found" | "denied";

type Props = {
  open: boolean;
  onClose: () => void;
  onProductFound: (productId: string) => void;
};

export default function BarcodeScannerSheet({
  open,
  onClose,
  onProductFound,
}: Props) {
  const [scanState, setScanState] = useState<ScanState>("scanning");
  const [torchOn, setTorchOn] = useState(false);
  const [scannedCode, setScannedCode] = useState("");
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);

  // Animate in/out
  useEffect(() => {
    if (open) {
      setVisible(true);
      setScanState("scanning");
      setPaused(false);
      setScannedCode("");
    } else {
      const t = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(t);
    }
  }, [open]);

  const handleScan = useCallback(
    (detectedCodes: IDetectedBarcode[]) => {
      if (paused || !detectedCodes.length) return;

      const raw = detectedCodes[0].rawValue;
      setScannedCode(raw);
      setPaused(true);

      // Match against product SKU or name
      const match = PRODUCTS.find(
        (p) =>
          p.sku.toLowerCase() === raw.toLowerCase() ||
          p.name.toLowerCase().includes(raw.toLowerCase()),
      );

      if (match) {
        setScanState("found");
        setTimeout(() => {
          onProductFound(match.id);
          onClose();
        }, 1500);
      } else {
        setScanState("not_found");
      }
    },
    [paused, onProductFound, onClose],
  );

  const handleError = useCallback((error: unknown) => {
    const msg = error instanceof Error ? error.message : String(error);
    if (
      msg.toLowerCase().includes("permission") ||
      msg.toLowerCase().includes("notallowed")
    ) {
      setScanState("denied");
    }
  }, []);

  const handleRetry = () => {
    setScanState("scanning");
    setPaused(false);
    setScannedCode("");
  };

  if (!visible) return null;

  return (
    <>
      {/* Scrim */}
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />

      {/* M3 Bottom Sheet */}
      <div
        className={`fixed inset-x-0 bottom-0 z-50 bg-surface-container-low rounded-t-[28px] shadow-elevation-3
          transition-transform duration-300 ease-out
          ${open ? "translate-y-0" : "translate-y-full"}
          max-h-[92dvh] overflow-y-auto
          md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-full md:max-w-md
          md:bottom-6 md:rounded-shape-xl
        `}
      >
        {/* Drag Handle */}
        <div className="flex justify-center pt-3 pb-1 md:hidden">
          <div className="w-8 h-1 rounded-full bg-on-surface-variant/30" />
        </div>

        {/* Sheet Header */}
        <div className="flex items-center justify-between px-6 py-4">
          <div>
            <h2 className="text-base font-medium text-on-surface">
              Barcode Scanner
            </h2>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Point your camera at a barcode or QR code
            </p>
          </div>
          <button
            onClick={onClose}
            className="w-9 h-9 rounded-shape-full flex items-center justify-center text-on-surface-variant hover:bg-on-surface/8 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Sheet Body */}
        <div className="px-6 pb-8 space-y-5">
          {/* ── Scanning State ── */}
          {scanState === "scanning" && (
            <>
              <div className="relative rounded-shape-lg overflow-hidden bg-black">
                <Scanner
                  formats={[
                    "qr_code",
                    "code_128",
                    "code_39",
                    "ean_13",
                    "ean_8",
                    "upc_a",
                    "upc_e",
                    "pdf417",
                    "data_matrix",
                  ]}
                  onScan={handleScan}
                  onError={handleError}
                  paused={paused}
                  components={{
                    finder: false, // we render our own finder overlay
                    torch: false,
                    zoom: false,
                  }}
                  styles={{
                    container: {
                      width: "100%",
                      aspectRatio: "1/1",
                      borderRadius: "16px",
                    },
                    video: {
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    },
                  }}
                />

                {/* Custom Finder Overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="relative w-52 h-52">
                    {/* Corner brackets */}
                    {[
                      "top-0 left-0 border-t-2 border-l-2 rounded-tl-shape-sm",
                      "top-0 right-0 border-t-2 border-r-2 rounded-tr-shape-sm",
                      "bottom-0 left-0 border-b-2 border-l-2 rounded-bl-shape-sm",
                      "bottom-0 right-0 border-b-2 border-r-2 rounded-br-shape-sm",
                    ].map((cls, i) => (
                      <div
                        key={i}
                        className={`absolute w-8 h-8 border-white ${cls}`}
                      />
                    ))}
                    {/* Scan line animation */}
                    <div className="absolute inset-x-0 h-px bg-primary/80 animate-scan-line" />
                  </div>
                </div>

                {/* Torch Button overlay */}
                <button
                  onClick={() => setTorchOn((v) => !v)}
                  className="absolute bottom-3 right-3 w-10 h-10 rounded-shape-full bg-black/50 text-white flex items-center justify-center hover:bg-black/70 transition-colors"
                >
                  {torchOn ? (
                    <Flashlight size={18} />
                  ) : (
                    <FlashlightOff size={18} />
                  )}
                </button>
              </div>

              {/* Hint */}
              <p className="text-center text-xs text-on-surface-variant">
                Supports QR · Code 128 · EAN-13 · PDF417 · Data Matrix
              </p>
            </>
          )}

          {/* ── Found State ── */}
          {scanState === "found" && (
            <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
              <div className="w-16 h-16 rounded-shape-full bg-tertiary-container flex items-center justify-center">
                <PackageSearch
                  size={28}
                  className="text-on-tertiary-container"
                />
              </div>
              <div>
                <p className="text-base font-medium text-on-surface">
                  Product Found!
                </p>
                <p className="text-sm text-on-surface-variant mt-1 font-mono">
                  {scannedCode}
                </p>
              </div>
              <p className="text-xs text-on-surface-variant">Redirecting…</p>
            </div>
          )}

          {/* ── Not Found State ── */}
          {scanState === "not_found" && (
            <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
              <div className="w-16 h-16 rounded-shape-full bg-error-container flex items-center justify-center">
                <ScanBarcode size={28} className="text-on-error-container" />
              </div>
              <div>
                <p className="text-base font-medium text-on-surface">
                  No product matched
                </p>
                <p className="text-sm text-on-surface-variant mt-1">
                  Code: <span className="font-mono">{scannedCode}</span>
                </p>
              </div>
              <button
                onClick={handleRetry}
                className="flex items-center gap-2 px-5 py-2.5 rounded-shape-full bg-primary-container text-on-primary-container text-sm font-medium hover:shadow-elevation-1 transition-all"
              >
                <RotateCcw size={15} />
                Scan again
              </button>
            </div>
          )}

          {/* ── Permission Denied State ── */}
          {scanState === "denied" && (
            <div className="flex flex-col items-center justify-center py-10 gap-4 text-center">
              <div className="w-16 h-16 rounded-shape-full bg-error-container flex items-center justify-center">
                <FlashlightOff size={28} className="text-on-error-container" />
              </div>
              <div>
                <p className="text-base font-medium text-on-surface">
                  Camera access denied
                </p>
                <p className="text-sm text-on-surface-variant mt-1 max-w-xs">
                  Please allow camera permission in your browser settings, then
                  try again.
                </p>
              </div>
              <button
                onClick={handleRetry}
                className="flex items-center gap-2 px-5 py-2.5 rounded-shape-full bg-surface-container border border-outline-variant text-on-surface text-sm font-medium hover:bg-surface-container-high transition-colors"
              >
                <RotateCcw size={15} />
                Try again
              </button>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
