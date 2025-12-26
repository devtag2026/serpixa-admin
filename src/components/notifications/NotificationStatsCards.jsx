"use client";
import StatCard from "@/components/dashboard/StatCard";

/**
 * NotificationStatsCards - Display email statistics in card format
 */
export default function NotificationStatsCards({ stats }) {
  const statsData = [
    {
      title: "Total Emails",
      value: stats?.total?.toLocaleString() || "0",
      change: 15.3,
      changeLabel: "vs last month",
      chartData: [120, 135, 128, 145, 140, 155, 150, 165, 160],
      chartColor: "#3b82f6",
    },
    {
      title: "Sent",
      value: stats?.sent?.toLocaleString() || "0",
      change: 12.8,
      changeLabel: "vs last month",
      chartData: [110, 125, 118, 135, 130, 145, 140, 155, 150],
      chartColor: "#10b981",
    },
    {
      title: "Open Rate",
      value: stats?.openRate ? `${stats.openRate}%` : "0%",
      change: 2.5,
      changeLabel: "vs last month",
      chartData: [45, 48, 46, 50, 49, 52, 51, 54, 53],
      chartColor: "#f59e0b",
    },
    {
      title: "Click Rate",
      value: stats?.clickRate ? `${stats.clickRate}%` : "0%",
      change: 1.8,
      changeLabel: "vs last month",
      chartData: [25, 28, 26, 30, 29, 32, 31, 34, 33],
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

