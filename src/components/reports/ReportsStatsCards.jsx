"use client";
import StatCard from "@/components/dashboard/StatCard";
import { useTranslation } from "@/i18n/context";

/**
 * ReportsStatsCards - Display platform statistics in card format
 */
export default function ReportsStatsCards({ stats, isLoading = false }) {
  const { t } = useTranslation();
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-white/60 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 p-6 animate-pulse">
            <div className="h-4 bg-gray-200 rounded w-24 mb-4"></div>
            <div className="h-8 bg-gray-200 rounded w-32 mb-2"></div>
            <div className="h-3 bg-gray-200 rounded w-20"></div>
          </div>
        ))}
      </div>
    );
  }

  const statsData = [
    {
      title: t("reports.stats.totalAudits"),
      value: stats?.totalAudits?.toLocaleString() || "0",
      change: null, // No real data available from backend
      changeLabel: t("reports.stats.vsLastMonth"),
      chartData: [720, 750, 780, 800, 820, 850, 880, 900, 1175],
      chartColor: "#3b82f6",
    },
    {
      title: t("reports.stats.totalUsers"),
      value: stats?.totalUsers?.toLocaleString() || "0",
      change: null, // No real data available from backend
      changeLabel: t("reports.stats.vsLastMonth"),
      chartData: [4, 5, 5, 6, 6, 6, 6, 6, 6],
      chartColor: "#10b981",
    },
    {
      title: t("reports.stats.totalRevenue"),
      value: stats?.totalRevenue ? `$${stats.totalRevenue.toLocaleString()}` : "$0",
      change: stats?.revenueGrowth ?? null, // Real data from backend (use null if undefined)
      changeLabel: t("reports.stats.vsLastMonth"),
      chartData: [250, 280, 290, 295, 297, 300, 305, 310, 6335],
      chartColor: "#8b5cf6",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {statsData.map((stat, index) => (
        <StatCard
          key={index}
          title={stat.title}
          value={stat.value}
          change={stat.change}
          changeLabel={stat.changeLabel}
          chartData={stat.chartData}
          chartColor={stat.chartColor}
        />
      ))}
    </div>
  );
}

