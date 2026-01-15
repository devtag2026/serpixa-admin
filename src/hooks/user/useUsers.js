import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { handleResponse } from "@/utils/handleResponse";
import { handleError } from "@/utils/handleError";
import { toast } from "react-hot-toast";
import { userKeys } from "./userKeys";

/**
 * Hook to fetch users list with pagination and filters
 * @param {Object} filters - Filter options (page, limit, search, status, sort, order)
 * @returns {Object} Query object with users data, pagination, isLoading, isError, error
 */
export function useUsers(filters = {}) {
  const {
    page = 1,
    limit = 20,
    search = "",
    status = "",
    sort = "createdAt",
    order = "desc",
  } = filters;

  return useQuery({
    queryKey: userKeys.list({ page, limit, search, status, sort, order }),
    queryFn: async () => {
      const response = await AdminService.getAllUsers({
        page,
        limit,
        search,
        status,
        sort,
        order,
      });
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 30 * 1000, // Consider data fresh for 30 seconds
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to fetch user statistics (totals and growth)
 */
export function useUserStats() {
  return useQuery({
    queryKey: userKeys.stats(),
    queryFn: async () => {
      const response = await AdminService.getUserStats();
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 60 * 1000, // 1 minute
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to fetch single user details
 * @param {string} userId - User ID
 * @returns {Object} Query object with user data, isLoading, isError, error
 */
export function useUser(userId) {
  return useQuery({
    queryKey: userKeys.detail(userId),
    queryFn: async () => {
      if (!userId) return null;
      const response = await AdminService.getUserById(userId);
      const { data } = handleResponse(response);
      return data;
    },
    enabled: !!userId,
    staleTime: 60 * 1000, // Consider data fresh for 1 minute
  });
}

/**
 * Hook to update user credits
 * @returns {Object} Mutation object with mutate, isPending, etc.
 */
export function useUpdateUserCredits() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, credits }) => {
      const response = await AdminService.updateUserCredits(userId, credits);
      const { data, message } = handleResponse(response);
      return { data, message };
    },
    onSuccess: (result, variables) => {
      const { userId } = variables;
      const { message } = result;

      // Invalidate and refetch user queries
      queryClient.invalidateQueries({ queryKey: userKeys.detail(userId) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });

      toast.success(message || "Credits updated successfully!");
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}

/**
 * Hook to suspend a user account
 * @returns {Object} Mutation object with mutate, isPending, etc.
 */
export function useSuspendUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, reason }) => {
      const response = await AdminService.suspendUser(userId, reason);
      const { data, message } = handleResponse(response);
      return { data, message };
    },
    onSuccess: (result, variables) => {
      const { userId } = variables;
      const { message } = result;

      // Invalidate and refetch user queries
      queryClient.invalidateQueries({ queryKey: userKeys.detail(userId) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });

      toast.success(message || "User suspended successfully!");
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}

/**
 * Hook to reactivate a suspended user account
 * @returns {Object} Mutation object with mutate, isPending, etc.
 */
export function useReactivateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId }) => {
      const response = await AdminService.reactivateUser(userId);
      const { data, message } = handleResponse(response);
      return { data, message };
    },
    onSuccess: (result, variables) => {
      const { userId } = variables;
      const { message } = result;

      // Invalidate and refetch user queries
      queryClient.invalidateQueries({ queryKey: userKeys.detail(userId) });
      queryClient.invalidateQueries({ queryKey: userKeys.lists() });

      toast.success(message || "User reactivated successfully!");
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}

/**
 * Hook to fetch user activity logs with pagination
 * @param {string} userId - User ID
 * @param {Object} filters - Filter options (page, limit)
 * @returns {Object} Query object with activity logs data, pagination, isLoading, isError, error
 */
export function useUserActivityLogs(userId, filters = {}) {
  const {
    page = 1,
    limit = 20,
  } = filters;

  return useQuery({
    queryKey: userKeys.activity(userId, { page, limit }),
    queryFn: async () => {
      if (!userId) return null;
      const response = await AdminService.getUserActivityLogs(userId, {
        page,
        limit,
      });
      const { data } = handleResponse(response);
      return data;
    },
    enabled: !!userId,
    staleTime: 30 * 1000, // Consider data fresh for 30 seconds
    refetchOnWindowFocus: false,
  });
}


/**
 * Transform single user from backend format to frontend format
 * @param {Object} backendData - Backend user data (from getUserById)
 * @returns {Object} Transformed user object
 */
export function transformUserData(backendData) {
  if (!backendData) return null;

  const { user: backendUser, subscription, auditCounts } = backendData;

  if (!backendUser) return null;

  // Extract subscription info
  const planName = subscription?.plan_id?.name || "No Plan";
  const planId = subscription?.plan_id?.name?.toLowerCase()?.replace(/\s+/g, "-") || null;
  const subscriptionStatus = subscription?.status || null;

  // Determine user status - Admin suspension takes highest priority
  let status = "active";
  // 1. Check admin suspension FIRST (highest priority)
  if (backendUser.is_suspended) {
    status = "suspended";
  }
  // 2. Then check subscription status
  else if (subscriptionStatus === "trial") {
    status = "trial";
  } else if (subscriptionStatus === "suspended" || subscriptionStatus === "canceled") {
    status = "suspended";
  }
  // 3. Then check email verification
  else if (!backendUser.is_email_verified) {
    status = "unverified";
  }

  // Get plan limits from subscription
  const planLimits = subscription?.plan_id?.limits || {};
  const subscriptionUsage = subscription?.usage || {};

  // Transform credits structure
  // Note: backendUser.credits are addon credits (purchased separately)
  // subscription.plan_id.limits are plan allowances (monthly limits)
  // subscription.usage shows actual usage from subscription
  const credits = {
    seo: {
      total: backendUser.credits?.seo_audits || 0, // Addon credits
      used: subscriptionUsage?.seo_audits_used || auditCounts?.seo || 0, // Use subscription usage if available
      remaining: Math.max(0, (planLimits?.seo_audits || 0) - (subscriptionUsage?.seo_audits_used || auditCounts?.seo || 0)), // Calculate from plan limit
      planLimit: planLimits?.seo_audits || 0, // Plan monthly limit
    },
    geo: {
      total: backendUser.credits?.geo_audits || 0,
      used: subscriptionUsage?.geo_audits_used || auditCounts?.geo || 0,
      remaining: Math.max(0, (planLimits?.geo_audits || 0) - (subscriptionUsage?.geo_audits_used || auditCounts?.geo || 0)), // Calculate from plan limit
      planLimit: planLimits?.geo_audits || 0,
    },
    gbp: {
      total: backendUser.credits?.gbp_audits || 0,
      used: subscriptionUsage?.gbp_audits_used || auditCounts?.gbp || 0,
      remaining: Math.max(0, (planLimits?.gbp_audits || 0) - (subscriptionUsage?.gbp_audits_used || auditCounts?.gbp || 0)), // Calculate from plan limit
      planLimit: planLimits?.gbp_audits || 0,
    },
    ai: {
      total: backendUser.credits?.ai_generations || 0,
      used: subscriptionUsage?.ai_generations_used || 0, // Use real data from subscription usage
      remaining: Math.max(0, (planLimits?.ai_generations || 0) - (subscriptionUsage?.ai_generations_used || 0)), // Calculate from plan limit
      planLimit: planLimits?.ai_generations || 0,
    },
  };

  // Calculate usage stats - use monthly usage for consistency
  const seoAudits = subscriptionUsage?.seo_audits_used || auditCounts?.seo || 0;
  const geoAudits = subscriptionUsage?.geo_audits_used || auditCounts?.geo || 0;
  const gbpAudits = subscriptionUsage?.gbp_audits_used || auditCounts?.gbp || 0;

  const usage = {
    totalAudits: seoAudits + geoAudits + gbpAudits, // Use monthly usage (aligned with individual stats)
    seoAudits: seoAudits,
    geoAudits: geoAudits,
    gbpAudits: gbpAudits,
    aiGenerations: subscriptionUsage?.ai_generations_used || 0,
    searchesPerformed: subscriptionUsage?.searches_performed || 0,
    apiCallsMade: subscriptionUsage?.api_calls_made || 0,
    lastReset: subscriptionUsage?.last_reset ? new Date(subscriptionUsage.last_reset) : null,
  };

  // Extract plan details
  const planDetails = subscription?.plan_id || {};
  const planPrice = planDetails.price || 0;
  const planCurrency = planDetails.currency || "USD";
  const billingPeriod = planDetails.billing_period || null;
  const planFeatures = planDetails.features || [];
  const planDescription = planDetails.description || null;

  // Format price
  const formatPrice = (price, currency) => {
    if (!price || price === 0) return "Free";
    const formattedPrice = (price / 100).toFixed(2); // Convert cents to dollars
    const currencySymbol = currency === "USD" ? "$" : currency;
    return `${currencySymbol}${formattedPrice}`;
  };

  return {
    id: backendUser._id || backendUser.id,
    name: backendUser.name || "Unknown",
    email: backendUser.email,
    avatar: backendUser.picture || null,
    plan: planName,
    planId: planId,
    status: status,
    credits: credits,
    accountCreated: backendUser.createdAt ? new Date(backendUser.createdAt) : new Date(),
    lastLogin: null, // Not available from backend
    subscriptionStatus: subscriptionStatus,
    subscriptionId: subscription?._id || subscription?.id || null, // MongoDB subscription _id
    subscriptionStarted: subscription?.createdAt ? new Date(subscription.createdAt) : null,
    stripeCustomerId: backendUser.stripe_customer_id || null,
    stripeSubscriptionId: subscription?.stripe_subscription_id || null,
    trialEndsAt: subscription?.trial_end ? new Date(subscription.trial_end) : null,
    isEmailVerified: backendUser.is_email_verified || false,
    // Suspension metadata
    isSuspended: backendUser.is_suspended || false,
    suspendedAt: backendUser.suspended_at ? new Date(backendUser.suspended_at) : null,
    suspensionReason: backendUser.suspension_reason || null,
    usage: usage,
    performance: {
      avgAuditScore: 0, // Not available from backend
      lastAuditDate: null, // Not available from backend
    },
    planDetails: {
      price: planPrice,
      currency: planCurrency,
      formattedPrice: formatPrice(planPrice, planCurrency),
      billingPeriod: billingPeriod,
      features: planFeatures,
      description: planDescription,
    },
    // Additional backend data
    _raw: {
      user: backendUser,
      subscription: subscription,
      auditCounts: auditCounts,
    },
  };
}

/**
 * Transform users list from backend format to frontend format
 * @param {Object} backendData - Backend paginated users data
 * @returns {Object} Transformed users list with pagination
 */
export function transformUsersList(backendData) {
  if (!backendData) {
    return {
      users: [],
      pagination: {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
      },
    };
  }

  const { data: users, pagination } = backendData;

  if (!users || !Array.isArray(users)) {
    return {
      users: [],
      pagination: pagination || {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
      },
    };
  }

  // Transform each user
  const transformedUsers = users.map((backendUser) => {
    // Extract subscription info
    const subscription = backendUser.subscription || null;
    const planName = subscription?.plan_id?.name || "No Plan";
    const planId = subscription?.plan_id?.name?.toLowerCase()?.replace(/\s+/g, "-") || null;
    const subscriptionStatus = subscription?.status || null;

    // Determine user status - Admin suspension takes highest priority
    let status = "active";
    // 1. Check admin suspension FIRST (highest priority)
    if (backendUser.is_suspended) {
      status = "suspended";
    }
    // 2. Then check subscription status
    else if (subscriptionStatus === "trial") {
      status = "trial";
    } else if (subscriptionStatus === "suspended" || subscriptionStatus === "canceled") {
      status = "suspended";
    }
    // 3. Then check email verification
    else if (!backendUser.is_email_verified) {
      status = "unverified";
    }

    // Transform credits structure (for list view, we don't have used counts)
    const credits = {
      seo: {
        total: backendUser.credits?.seo_audits || 0,
        used: 0, // Not available in list view
        remaining: backendUser.credits?.seo_audits || 0,
      },
      geo: {
        total: backendUser.credits?.geo_audits || 0,
        used: 0,
        remaining: backendUser.credits?.geo_audits || 0,
      },
      gbp: {
        total: backendUser.credits?.gbp_audits || 0,
        used: 0,
        remaining: backendUser.credits?.gbp_audits || 0,
      },
      ai: {
        total: backendUser.credits?.ai_generations || 0,
        used: 0,
        remaining: backendUser.credits?.ai_generations || 0,
      },
    };

    return {
      id: backendUser._id || backendUser.id,
      name: backendUser.name || "Unknown",
      email: backendUser.email,
      avatar: backendUser.picture || null,
      plan: planName,
      planId: planId,
      status: status,
      credits: credits,
      accountCreated: backendUser.createdAt ? new Date(backendUser.createdAt) : new Date(),
      lastLogin: null, // Not available from backend
      subscriptionStatus: subscriptionStatus,
      subscriptionId: subscription?._id || subscription?.id || null, // MongoDB subscription _id
      stripeCustomerId: backendUser.stripe_customer_id || null,
      stripeSubscriptionId: subscription?.stripe_subscription_id || null,
      trialEndsAt: subscription?.trial_end ? new Date(subscription.trial_end) : null,
      // Suspension metadata
      isSuspended: backendUser.is_suspended || false,
      suspendedAt: backendUser.suspended_at ? new Date(backendUser.suspended_at) : null,
      suspensionReason: backendUser.suspension_reason || null,
    };
  });

  return {
    users: transformedUsers,
    pagination: pagination || {
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 0,
    },
  };
}

