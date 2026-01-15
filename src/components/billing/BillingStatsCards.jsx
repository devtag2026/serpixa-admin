"use client";
import StatCard from "@/components/dashboard/StatCard";
import { useTranslation } from "@/i18n/context";

/**
 * BillingStatsCards - Display billing statistics in card format
 */
export default function BillingStatsCards({ stats }) {
  const { t } = useTranslation();
  // Format revenue: convert from cents to dollars, then format
  const formatRevenue = (revenueInCents) => {
    if (!revenueInCents && revenueInCents !== 0) return "$0";
    const dollars = revenueInCents / 100;
    if (dollars >= 1000) {
      return `$${(dollars / 1000).toFixed(1)}k`;
    }
    return `$${dollars.toLocaleString()}`;
  };

  const statsData = [
    {
      title: t("billing.stats.totalSubscriptions"),
      value: stats?.total?.count?.toLocaleString() || "0",
      change: stats?.total?.growth,
      changeLabel: stats?.total?.comparison || t("billing.stats.vsLastMonth"),
      chartData: [100, 105, 102, 108, 106, 110, 108, 112, 110],
      chartColor: "#3b82f6",
    },
    {
      title: t("billing.stats.activeSubscriptions"),
      value: stats?.active?.count?.toLocaleString() || "0",
      change: stats?.active?.growth,
      changeLabel: stats?.active?.comparison || t("billing.stats.vsLastMonth"),
      chartData: [80, 85, 82, 90, 88, 92, 90, 95, 93],
      chartColor: "#10b981",
    },
    {
      title: t("billing.stats.monthlyRecurringRevenue"),
      value: formatRevenue(stats?.totalRevenue?.count),
      change: stats?.totalRevenue?.growth,
      changeLabel: stats?.totalRevenue?.comparison || t("billing.stats.vsLastMonth"),
      chartData: [50, 55, 52, 60, 58, 65, 62, 70, 68],
      chartColor: "#8b5cf6",
    },
    {
      title: t("billing.stats.cancelledSubscriptions"),
      value: stats?.cancelled?.count?.toLocaleString() || "0",
      change: stats?.cancelled?.growth,
      changeLabel: stats?.cancelled?.comparison || t("billing.stats.vsLastMonth"),
      chartData: [10, 12, 8, 15, 14, 18, 16, 20, 19],
      chartColor: "#ef4444",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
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


