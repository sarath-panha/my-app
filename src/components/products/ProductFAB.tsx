import { Plus } from "lucide-react";

export default function ProductFAB() {
  return (
    <button
      className="
        fixed bottom-24 right-4
        md:bottom-6 md:right-6
        w-14 h-14
        rounded-shape-full
        bg-primary-container text-on-primary-container
        shadow-elevation-3
        hover:shadow-elevation-2
        active:shadow-elevation-1
        flex items-center justify-center
        transition-all duration-200
      "
      aria-label="Add product"
    >
      <Plus size={24} strokeWidth={2} />
    </button>
  );
}
