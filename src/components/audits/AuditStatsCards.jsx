"use client";
import StatCard from "@/components/dashboard/StatCard";

/**
 * AuditStatsCards - Display audit statistics in card format
 */
export default function AuditStatsCards({ stats }) {
  const statsData = [
    {
      title: "Total Audits",
      value: stats?.total?.count?.toLocaleString() || "0",
      change: stats?.total?.growth,
      changeLabel: stats?.total?.comparison || "vs last month",
      chartData: [120, 135, 128, 145, 140, 155, 150, 165, 160],
      chartColor: "#3b82f6",
    },
    {
      title: "SEO Audits",
      value: stats?.seo?.count?.toLocaleString() || "0",
      change: stats?.seo?.growth,
      changeLabel: stats?.seo?.comparison || "vs last month",
      chartData: [50, 55, 52, 60, 58, 65, 62, 68, 65],
      chartColor: "#3b82f6",
    },
    {
      title: "GEO Audits",
      value: stats?.geo?.count?.toLocaleString() || "0",
      change: stats?.geo?.growth,
      changeLabel: stats?.geo?.comparison || "vs last month",
      chartData: [35, 38, 36, 42, 40, 45, 43, 48, 46],
      chartColor: "#10b981",
    },
    {
      title: "GBP Audits",
      value: stats?.gbp?.count?.toLocaleString() || "0",
      change: stats?.gbp?.growth,
      changeLabel: stats?.gbp?.comparison || "vs last month",
      chartData: [25, 28, 26, 32, 30, 35, 33, 38, 36],
      chartColor: "#8b5cf6",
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

