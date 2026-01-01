"use client";
import { useState, useMemo } from "react";
import CreditConsumptionChart from "./CreditConsumptionChart";
import QuickActions from "./QuickActions";
import { useCreditTrend, transformCreditTrendData } from "@/hooks/admin/useDashboardStats";

/**
 * PlatformUsageOverview - Container for credit consumption chart and quick actions
 * Two-column layout: larger chart on left, smaller actions on right
 */
export default function PlatformUsageOverview() {
  const [period, setPeriod] = useState("7"); // "7" or "year"
  
  // Map component period to API period format
  const apiPeriod = useMemo(() => {
    return period === "7" ? "7days" : "1year";
  }, [period]);

  // Fetch credit trend data
  const { data: trendData, isLoading, isError, error } = useCreditTrend(apiPeriod);

  // Transform data for chart
  const chartData = useMemo(() => {
    if (!trendData) return [];
    return transformCreditTrendData(trendData, apiPeriod);
  }, [trendData, apiPeriod]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column - Chart (2/3 width on large screens) */}
      <div className="lg:col-span-2">
        <CreditConsumptionChart 
          data={chartData}
          period={period}
          onPeriodChange={setPeriod}
          isLoading={isLoading}
          isError={isError}
          error={error}
        />
      </div>
      
      {/* Right Column - Quick Actions (1/3 width on large screens) */}
      <div className="lg:col-span-1">
        <QuickActions />
      </div>
    </div>
  );
}

