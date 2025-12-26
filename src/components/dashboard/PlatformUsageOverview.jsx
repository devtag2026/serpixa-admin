"use client";
import { useState } from "react";
import CreditConsumptionChart from "./CreditConsumptionChart";
import QuickActions from "./QuickActions";

/**
 * PlatformUsageOverview - Container for credit consumption chart and quick actions
 * Two-column layout: larger chart on left, smaller actions on right
 */
export default function PlatformUsageOverview() {
  const [period, setPeriod] = useState("7"); // "7" or "year"

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Left Column - Chart (2/3 width on large screens) */}
      <div className="lg:col-span-2">
        <CreditConsumptionChart 
          period={period}
          onPeriodChange={setPeriod}
        />
      </div>
      
      {/* Right Column - Quick Actions (1/3 width on large screens) */}
      <div className="lg:col-span-1">
        <QuickActions />
      </div>
    </div>
  );
}

