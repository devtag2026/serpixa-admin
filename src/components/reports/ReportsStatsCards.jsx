"use client";
import StatCard from "@/components/dashboard/StatCard";

/**
 * ReportsStatsCards - Display platform statistics in card format
 */
export default function ReportsStatsCards({ stats }) {
  const statsData = [
    {
      title: "Total Audits",
      value: stats?.totalAudits?.toLocaleString() || "0",
      change: stats?.auditGrowth || 0,
      changeLabel: "vs last month",
      chartData: [720, 750, 780, 800, 820, 850, 880, 900, 1175],
      chartColor: "#3b82f6",
    },
    {
      title: "Active Users",
      value: `${stats?.activeUsers || 0} / ${stats?.totalUsers || 0}`,
      change: 12.5,
      changeLabel: "vs last month",
      chartData: [4, 5, 5, 6, 6, 6, 6, 6, 6],
      chartColor: "#10b981",
    },
    {
      title: "Total Revenue",
      value: stats?.totalRevenue ? `$${stats.totalRevenue.toLocaleString()}` : "$0",
      change: stats?.revenueGrowth || 0,
      changeLabel: "vs last month",
      chartData: [250, 280, 290, 295, 297, 300, 305, 310, 6335],
      chartColor: "#8b5cf6",
    },
    {
      title: "Avg Audit Score",
      value: stats?.avgAuditScore ? `${stats.avgAuditScore}/100` : "0/100",
      change: 2.3,
      changeLabel: "vs last month",
      chartData: [82, 83, 84, 85, 85.2, 85.4, 85.5, 85.6, 85.5],
      chartColor: "#f59e0b",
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

