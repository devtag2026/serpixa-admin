import { useQuery } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { handleResponse } from "@/utils/handleResponse";
import { adminKeys } from "./adminKeys";

/**
 * Hook to fetch admin dashboard statistics
 * @returns {Object} Query object with stats data, isLoading, isError, error
 */
export function useDashboardStats() {
  return useQuery({
    queryKey: adminKeys.dashboard.stats(),
    queryFn: async () => {
      const response = await AdminService.getDashboardStats();
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 2 * 60 * 1000, // Consider data fresh for 2 minutes
    refetchOnWindowFocus: true,
  });
}

/**
 * Hook to fetch AI content generation statistics
 * @returns {Object} Query object with AI content stats data
 */
export function useAIContentStats() {
  return useQuery({
    queryKey: adminKeys.dashboard.aiContentStats(),
    queryFn: async () => {
      const response = await AdminService.getAIContentStats();
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 60 * 1000, // 1 minute
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to fetch recent platform activity for dashboard
 * @param {number} limit - Number of activities to fetch (default: 15)
 * @returns {Object} Query object with activities data, isLoading, isError, error
 */
export function useRecentActivity(limit = 15) {
  return useQuery({
    queryKey: adminKeys.dashboard.recentActivity(),
    queryFn: async () => {
      const response = await AdminService.getDashboardRecentActivity(limit);
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 30 * 1000, // Consider data fresh for 30 seconds
    refetchOnWindowFocus: true,
  });
}

/**
 * Hook to fetch credit consumption trend
 * @param {string} period - '7days' or '1year'
 * @returns {Object} Query object with trend data, isLoading, isError, error
 */
export function useCreditTrend(period = "7days") {
  return useQuery({
    queryKey: adminKeys.dashboard.creditTrend(period),
    queryFn: async () => {
      const response = await AdminService.getCreditTrend(period);
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    enabled: !!period,
  });
}

/**
 * Transform dashboard stats to stat card format
 * @param {Object} statsData - Raw stats data from API
 * @param {Function} t - Translation function (optional)
 * @returns {Array} Array of stat card objects
 */
export function transformDashboardStats(statsData, t = null) {
  if (!statsData) {
    return [];
  }

  const { totalUsers, activeSubscriptions, creditsConsumedToday } = statsData;

  // Helper to translate or return default
  const translate = (key, defaultValue) => {
    return t ? t(key) : defaultValue;
  };

  return [
    {
      title: translate("dashboard.stats.totalUsers", "Total Users"),
      value: totalUsers?.count?.toLocaleString() || "0",
      change: totalUsers?.growth || 0,
      changeLabel: totalUsers?.comparison || translate("dashboard.stats.vsLastMonth", "vs last month"),
      chartColor: "#3b82f6",
    },
    {
      title: translate("dashboard.stats.activeSubscriptions", "Active Subscriptions"),
      value: activeSubscriptions?.count?.toLocaleString() || "0",
      change: activeSubscriptions?.growth || 0,
      changeLabel: activeSubscriptions?.comparison || translate("dashboard.stats.vsLastMonth", "vs last month"),
      chartColor: "#10b981",
    },
    {
      title: translate("dashboard.stats.creditsConsumed", "Credits Consumed (Today)"),
      value: creditsConsumedToday?.count?.toLocaleString() || "0",
      change: creditsConsumedToday?.change || 0,
      changeLabel: creditsConsumedToday?.comparison || translate("dashboard.stats.vsYesterday", "vs yesterday"),
      chartColor: "#ef4444",
    },
  ];
}

/**
 * Transform credit trend data from backend format to chart format
 * @param {Object} trendData - Raw trend data from API
 * @param {string} period - '7days' or '1year' to determine label key
 * @returns {Array} Array of chart data objects
 */
export function transformCreditTrendData(trendData, period = "7days") {
  if (!trendData || !trendData.labels || !trendData.datasets) {
    return [];
  }

  const { labels, datasets } = trendData;
  const labelKey = period === "1year" ? "month" : "day";

  // Transform arrays into objects with labels and values
  return labels.map((label, index) => ({
    [labelKey]: label,
    seo: datasets.seo?.[index] || 0,
    geo: datasets.geo?.[index] || 0,
    gbp: datasets.gbp?.[index] || 0,
    ai: datasets.ai?.[index] || 0,
  }));
}

/**
 * Hook to fetch global platform analytics
 * @returns {Object} Query object with analytics data, isLoading, isError, error
 */
export function useGlobalAnalytics() {
  return useQuery({
    queryKey: adminKeys.analytics.global(),
    queryFn: async () => {
      const response = await AdminService.getGlobalAnalytics();
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 2 * 60 * 1000, // Consider data fresh for 2 minutes
    refetchOnWindowFocus: false,
  });
}

/**
 * Transform global analytics data to stats cards format
 * @param {Object} analyticsData - Raw analytics data from API
 * @returns {Object} Transformed stats object for ReportsStatsCards component
 */
export function transformGlobalAnalytics(analyticsData) {
  if (!analyticsData) {
    return {
      totalAudits: 0,
      auditGrowth: 0,
      totalUsers: 0,
      totalRevenue: 0,
      revenueGrowth: 0,
    };
  }

  const { overview, last30Days, revenue } = analyticsData;

  // Calculate audit growth (last 30 days vs previous period estimate)
  // Note: This is a simple calculation - actual growth would need last month's total
  const auditGrowth = 0; // Could calculate if we had previous period data

  return {
    totalAudits: overview?.totalAudits?.total || 0,
    auditGrowth: auditGrowth,
    totalUsers: overview?.totalUsers || 0,
    totalRevenue: revenue?.thisMonth || 0,
    revenueGrowth: revenue?.growth || 0,
  };
}

/**
 * Helper function to map plan name to plan ID
 * @param {string} planName - Plan name from API
 * @returns {string} Plan ID for component
 */
function mapPlanNameToPlanId(planName) {
  if (!planName) return "basic";
  
  const planNameLower = planName.toLowerCase();
  if (planNameLower.includes("starter")) return "starter-plan";
  if (planNameLower.includes("premium")) return "premium-plan";
  if (planNameLower.includes("pro")) return "pro";
  if (planNameLower.includes("enterprise")) return "enterprise";
  if (planNameLower.includes("basic")) return "basic";
  
  return "basic"; // Default fallback
}

/**
 * Transform most active users data from API to component format
 * @param {Array} mostActiveUsers - Array of user objects from API
 * @returns {Array} Transformed array for ActiveUsersTable component
 */
export function transformMostActiveUsers(mostActiveUsers) {
  if (!mostActiveUsers || !Array.isArray(mostActiveUsers)) {
    return [];
  }

  return mostActiveUsers.map((user, index) => {
    // API provides: _id, name, email, auditCount (SEO audits only)
    // Component needs: userId, userName, userEmail, seoAudits
    
    // Use real data only - no dummy fields
    return {
      userId: user._id || `user-${index}`,
      userName: user.name || "Unknown User",
      userEmail: user.email || "N/A",
      seoAudits: user.auditCount || 0, // Real data - auditCount is SEO audits
    };
  });
}

/**
 * Transform subscriptions by plan data from API to component format
 * @param {Array} subscriptionsByPlan - Array of plan objects from API
 * @returns {Array} Transformed array for PlanUsageTable component
 */
export function transformSubscriptionsByPlan(subscriptionsByPlan) {
  if (!subscriptionsByPlan || !Array.isArray(subscriptionsByPlan)) {
    return [];
  }

  return subscriptionsByPlan.map((plan) => {
    // API provides: planName, count
    // Component needs: planId, planName, count
    
    const planId = mapPlanNameToPlanId(plan.planName);
    
    return {
      planId: planId,
      planName: plan.planName || "Unknown Plan",
      count: plan.count || 0,
    };
  });
}

