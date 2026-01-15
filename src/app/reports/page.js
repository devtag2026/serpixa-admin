"use client";
import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import ReportsStatsCards from "@/components/reports/ReportsStatsCards";
import AuditMetricsChart from "@/components/reports/AuditMetricsChart";
import ActiveUsersTable from "@/components/reports/ActiveUsersTable";
import PlanUsageTable from "@/components/reports/PlanUsageTable";
import AIContentMetrics from "@/components/reports/AIContentMetrics";
import ExportButton from "@/components/reports/ExportButton";
import ExportReportModal from "@/components/reports/ExportReportModal";
import { 
  useGlobalAnalytics, 
  transformGlobalAnalytics,
  transformMostActiveUsers,
  transformSubscriptionsByPlan
} from "@/hooks/admin/useDashboardStats";
import { 
  auditCompletionData
} from "@/data/reportsData";
import { useAIContentStats } from "@/hooks/admin/useDashboardStats";
import { useTranslation } from "@/i18n/context";

export default function ReportsPage() {
  const { t } = useTranslation();
  const [chartPeriod, setChartPeriod] = useState("7");
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);
  const { data: analyticsData, isLoading: isLoadingAnalytics } = useGlobalAnalytics();
  const { data: aiStats, isLoading: isLoadingAIStats } = useAIContentStats();
  const stats = transformGlobalAnalytics(analyticsData);
  
  // Transform API data for tables
  const activeUsers = transformMostActiveUsers(analyticsData?.mostActiveUsers);
  const planUsage = transformSubscriptionsByPlan(analyticsData?.subscriptionsByPlan);

  return (
    <AdminLayout
      title={t("reports.title")}
      subtitle={t("reports.subtitle")}
    >
      <div className="space-y-6">
        {/* Header with Export Button */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{t("reports.header.title")}</h2>
            <p className="text-sm text-gray-600 mt-1">
              {t("reports.header.subtitle")}
            </p>
          </div>
          <ExportButton onExport={() => setIsExportModalOpen(true)} />
        </div>

        {/* Stats Cards */}
        <ReportsStatsCards stats={stats} isLoading={isLoadingAnalytics} />

        {/* Audit Metrics Chart */}
        {/* <AuditMetricsChart 
          data={chartPeriod === "year" ? auditCompletionData.monthly : auditCompletionData.daily}
          period={chartPeriod}
          onPeriodChange={setChartPeriod}
        /> */}

        {/* Most Active Users */}
        <ActiveUsersTable users={activeUsers} />

        {/* Plan Usage Statistics */}
        <PlanUsageTable plans={planUsage} />

        {/* AI Content Metrics */}
        {/* <AIContentMetrics metrics={aiStats} isLoading={isLoadingAIStats} /> */}
      </div>
      
      {/* Export Report Modal */}
      <ExportReportModal 
        isOpen={isExportModalOpen} 
        onClose={() => setIsExportModalOpen(false)} 
      />
    </AdminLayout>
  );
}

