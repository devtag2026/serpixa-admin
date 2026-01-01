"use client";
import AdminLayout from "@/components/layout/AdminLayout";
import StatCard from "@/components/dashboard/StatCard";
import PlatformUsageOverview from "@/components/dashboard/PlatformUsageOverview";
import SubscriptionHealth from "@/components/dashboard/SubscriptionHealth";
import SystemAlerts from "@/components/dashboard/SystemAlerts";
import RecentActivityFeed from "@/components/dashboard/RecentActivityFeed";
import { useDashboardStats, transformDashboardStats } from "@/hooks/admin/useDashboardStats";

export default function Home() {
  const { data: statsData, isLoading, isError, error } = useDashboardStats();
  
  // Transform API data to stat card format
  const stats = transformDashboardStats(statsData);

  // Show loading state
  if (isLoading) {
    return (
      <AdminLayout 
        title="Dashboard"
        subtitle="Welcome to admin panel"
      >
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary/30 border-t-primary"></div>
            <p className="mt-4 text-gray-600 font-medium">Loading dashboard stats...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  // Show error state
  if (isError) {
    return (
      <AdminLayout 
        title="Dashboard"
        subtitle="Welcome to admin panel"
      >
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center max-w-md">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Failed to Load Dashboard</h2>
            <p className="text-gray-600 mb-6">{error?.message || "Please try refreshing the page"}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Retry
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout 
      title="Dashboard"
      subtitle="Welcome to admin panel"
    >
      <div className="space-y-6">
        {/* Stat Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {stats.map((stat, index) => (
            <StatCard
              key={index}
              title={stat.title}
              value={stat.value}
              change={stat.change}
              changeLabel={stat.changeLabel}
              chartColor={stat.chartColor}
            />
          ))}
        </div>

        {/* Platform Usage Overview */}
        <PlatformUsageOverview />

        {/* Subscription Health & Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* First Column - Subscription Health & System Alerts */}
          <div className="space-y-6">
            <SubscriptionHealth activePlansCount={statsData?.activeSubscriptions?.count} />
            <SystemAlerts />
          </div>
          
          {/* Second Column - Recent Activity Feed */}
          <div>
            <RecentActivityFeed />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
