import NavRail from "@/components/dashboard/NavRail";
import BottomNav from "@/components/dashboard/BottomNav";
import TopAppBar from "@/components/dashboard/TopAppBar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-surface">
      {/* Desktop: M3 Navigation Rail */}
      <NavRail />

      {/* Mobile: M3 Top App Bar */}
      <TopAppBar />

      {/* Page Content */}
      <main className="flex-1 overflow-y-auto pt-16 md:pt-0 pb-24 md:pb-0">
        <div className="max-w-7xl mx-auto px-4 py-6 md:px-6 lg:px-8">
          {children}
        </div>
      </main>

      {/* Mobile: M3 Navigation Bar */}
      <BottomNav />
    </div>
  );
}
