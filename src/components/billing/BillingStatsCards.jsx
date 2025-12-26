"use client";
import StatCard from "@/components/dashboard/StatCard";

/**
 * BillingStatsCards - Display billing statistics in card format
 */
export default function BillingStatsCards({ stats }) {
  const statsData = [
    {
      title: "Total Subscriptions",
      value: stats?.total?.toLocaleString() || "0",
      change: 8.5,
      changeLabel: "vs last month",
      chartData: [100, 105, 102, 108, 106, 110, 108, 112, 110],
      chartColor: "#3b82f6",
    },
    {
      title: "Active Subscriptions",
      value: stats?.active?.toLocaleString() || "0",
      change: 12.3,
      changeLabel: "vs last month",
      chartData: [80, 85, 82, 90, 88, 92, 90, 95, 93],
      chartColor: "#10b981",
    },
    {
      title: "Total Revenue",
      value: stats?.totalRevenue ? `$${(stats.totalRevenue / 1000).toFixed(1)}k` : "$0",
      change: 15.7,
      changeLabel: "vs last month",
      chartData: [50, 55, 52, 60, 58, 65, 62, 70, 68],
      chartColor: "#8b5cf6",
    },
    {
      title: "Failed Payments",
      value: stats?.failedPayments?.toLocaleString() || "0",
      change: -25.0,
      changeLabel: "vs last month",
      chartData: [20, 18, 15, 12, 10, 8, 7, 6, 5],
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


