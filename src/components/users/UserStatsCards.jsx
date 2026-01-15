"use client";
import StatCard from "@/components/dashboard/StatCard";
import { useTranslation } from "@/i18n/context";

/**
 * UserStatsCards - Display user statistics in card format
 */
export default function UserStatsCards({ stats }) {
  const { t } = useTranslation();
  
  const statsData = [
    {
      title: t("users.stats.totalUsers"),
      value: stats?.total?.count?.toLocaleString() || "0",
      change: stats?.total?.growth,
      changeLabel: stats?.total?.comparison || t("users.stats.vsLastMonth"),
      chartData: [100, 120, 110, 140, 130, 150, 145, 160, 155],
      chartColor: "#3b82f6",
    },
    {
      title: t("users.stats.activeUsers"),
      value: stats?.active?.count?.toLocaleString() || "0",
      change: stats?.active?.growth,
      changeLabel: stats?.active?.comparison || t("users.stats.vsLastMonth"),
      chartData: [80, 85, 82, 90, 88, 92, 90, 95, 93],
      chartColor: "#10b981",
    },
    {
      title: t("users.stats.suspendedUsers"),
      value: stats?.suspended?.count?.toLocaleString() || "0",
      change: stats?.suspended?.growth,
      changeLabel: stats?.suspended?.comparison || t("users.stats.vsLastMonth"),
      chartData: [20, 18, 15, 12, 10, 8, 7, 6, 5],
      chartColor: "#ef4444",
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

