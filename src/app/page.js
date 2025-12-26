import AdminLayout from "@/components/layout/AdminLayout";
import StatCard from "@/components/dashboard/StatCard";
import PlatformUsageOverview from "@/components/dashboard/PlatformUsageOverview";
import SubscriptionHealth from "@/components/dashboard/SubscriptionHealth";
import SystemAlerts from "@/components/dashboard/SystemAlerts";
import RecentActivityFeed from "@/components/dashboard/RecentActivityFeed";

export default function Home() {
  // Sample data - Replace with real API data later
  const stats = [
    {
      title: "Total Users",
      value: "12,458",
      change: 12.5,
      changeLabel: "vs last month",
      chartData: [100, 120, 110, 140, 130, 150, 145, 160, 155],
      chartColor: "#3b82f6",
    },
    {
      title: "Active Subscriptions",
      value: "8,742",
      change: 8.2,
      changeLabel: "vs last month",
      chartData: [80, 85, 82, 90, 88, 92, 90, 95, 93],
      chartColor: "#10b981",
    },
    {
      title: "Credits Consumed (Today)",
      value: "45,230",
      change: -2.4,
      changeLabel: "vs yesterday",
      chartData: [60, 55, 50, 48, 45, 47, 46, 45, 44],
      chartColor: "#ef4444",
    },

  ];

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
              chartData={stat.chartData}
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
            <SubscriptionHealth />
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
