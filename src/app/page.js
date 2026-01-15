"use client";
import AdminLayout from "@/components/layout/AdminLayout";
import StatCard from "@/components/dashboard/StatCard";
import PlatformUsageOverview from "@/components/dashboard/PlatformUsageOverview";
import SubscriptionHealth from "@/components/dashboard/SubscriptionHealth";
import SystemAlerts from "@/components/dashboard/SystemAlerts";
import RecentActivityFeed from "@/components/dashboard/RecentActivityFeed";
import { useDashboardStats, useRecentActivity, transformDashboardStats } from "@/hooks/admin/useDashboardStats";
import { useTranslation } from "@/i18n/context";

export default function Home() {
  const { t } = useTranslation();
  const { data: statsData, isLoading, isError, error } = useDashboardStats();
  const { data: recentActivityData, isLoading: isLoadingActivity } = useRecentActivity(15);
  
  // Transform API data to stat card format
  const stats = transformDashboardStats(statsData, t);

  // Show loading state
  if (isLoading) {
    return (
      <AdminLayout 
        title={t("dashboard.title")}
        subtitle={t("dashboard.subtitle")}
      >
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-primary/30 border-t-primary"></div>
            <p className="mt-4 text-gray-600 font-medium">{t("dashboard.loading.dashboardStats")}</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  // Show error state
  if (isError) {
    return (
      <AdminLayout 
        title={t("dashboard.title")}
        subtitle={t("dashboard.subtitle")}
      >
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="text-center max-w-md">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-red-100 mb-4">
              <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">{t("dashboard.error.failedToLoad")}</h2>
            <p className="text-gray-600 mb-6">{error?.message || t("dashboard.error.tryRefreshing")}</p>
            <button
              onClick={() => window.location.reload()}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              {t("dashboard.error.retry")}
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout 
      title={t("dashboard.title")}
      subtitle={t("dashboard.subtitle")}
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
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Recent Activity (2/3 width on large screens) */}
          <div className="lg:col-span-2">
            <RecentActivityFeed data={recentActivityData} isLoading={isLoadingActivity} />
          </div>

          {/* Right: Subscription Health (1/3 width on large screens) */}
          <div className="lg:col-span-1 space-y-6">
            <SubscriptionHealth activePlansCount={statsData?.activeSubscriptions?.count} />
            {/* If you want System Alerts here as well, uncomment this: */}
            {/* <SystemAlerts /> */}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
