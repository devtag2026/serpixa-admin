"use client";
import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import ReportsStatsCards from "@/components/reports/ReportsStatsCards";
import AuditMetricsChart from "@/components/reports/AuditMetricsChart";
import ActiveUsersTable from "@/components/reports/ActiveUsersTable";
import PlanUsageTable from "@/components/reports/PlanUsageTable";
import AIContentMetrics from "@/components/reports/AIContentMetrics";
import ExportButton from "@/components/reports/ExportButton";
import { 
  platformStats, 
  auditCompletionData, 
  activeUsers, 
  planUsage, 
  aiContentMetrics 
} from "@/data/reportsData";

export default function ReportsPage() {
  const [chartPeriod, setChartPeriod] = useState("7");

  const handleExport = () => {
    // Custom export logic can be added here
    console.log("Exporting performance data...");
    alert("Performance data exported successfully!");
  };

  return (
    <AdminLayout
      title="Reports & Analytics"
      subtitle="Real-time analytics of platform usage and performance metrics"
    >
      <div className="space-y-6">
        {/* Header with Export Button */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Global Statistics & Reports</h2>
            <p className="text-sm text-gray-600 mt-1">
              Comprehensive analytics dashboard for platform performance
            </p>
          </div>
          <ExportButton onExport={handleExport} />
        </div>

        {/* Stats Cards */}
        <ReportsStatsCards stats={platformStats} />

        {/* Audit Metrics Chart */}
        <AuditMetricsChart 
          data={chartPeriod === "year" ? auditCompletionData.monthly : auditCompletionData.daily}
          period={chartPeriod}
          onPeriodChange={setChartPeriod}
        />

        {/* Most Active Users */}
        <ActiveUsersTable users={activeUsers} />

        {/* Plan Usage Statistics */}
        <PlanUsageTable plans={planUsage} />

        {/* AI Content Metrics */}
        <AIContentMetrics metrics={aiContentMetrics} />
      </div>
    </AdminLayout>
  );
}

