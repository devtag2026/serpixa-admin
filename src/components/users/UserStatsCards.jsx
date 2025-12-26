"use client";
import StatCard from "@/components/dashboard/StatCard";

/**
 * UserStatsCards - Display user statistics in card format
 */
export default function UserStatsCards({ stats }) {
  const statsData = [
    {
      title: "Total Users",
      value: stats?.total?.toLocaleString() || "0",
      change: 12.5,
      changeLabel: "vs last month",
      chartData: [100, 120, 110, 140, 130, 150, 145, 160, 155],
      chartColor: "#3b82f6",
    },
    {
      title: "Active Users",
      value: stats?.active?.toLocaleString() || "0",
      change: 8.2,
      changeLabel: "vs last month",
      chartData: [80, 85, 82, 90, 88, 92, 90, 95, 93],
      chartColor: "#10b981",
    },
    {
      title: "Suspended Users",
      value: stats?.suspended?.toLocaleString() || "0",
      change: -5.3,
      changeLabel: "vs last month",
      chartData: [20, 18, 15, 12, 10, 8, 7, 6, 5],
      chartColor: "#ef4444",
    },
    {
      title: "Trial Users",
      value: stats?.trial?.toLocaleString() || "0",
      change: 15.7,
      changeLabel: "vs last month",
      chartData: [30, 35, 32, 40, 38, 45, 42, 48, 46],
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

