import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { handleResponse } from "@/utils/handleResponse";
import { handleError } from "@/utils/handleError";
import { toast } from "react-hot-toast";
import { subscriptionKeys } from "./subscriptionKeys";

/**
 * Hook to fetch subscription statistics
 * @returns {Object} Query object with subscription stats data, isLoading, isError, error
 */
export function useSubscriptionStats() {
  return useQuery({
    queryKey: subscriptionKeys.stats(),
    queryFn: async () => {
      const response = await AdminService.getSubscriptionStats();
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 60 * 1000, // Consider data fresh for 1 minute
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to fetch available plans from API
 * @param {string} type - Plan type: 'subscription' or 'addon' (default: 'subscription')
 * @returns {Object} Query object with plans data, isLoading, isError, error
 */
export function usePlans(type = 'subscription') {
  return useQuery({
    queryKey: ['plans', type],
    queryFn: async () => {
      const response = await AdminService.getAvailablePlans(type);
      const { data } = handleResponse(response);
      return data.plans || [];
    },
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to fetch subscriptions list with pagination and filters
 * @param {Object} filters - Filter options (page, limit, status, plan_id, sort, order)
 * @returns {Object} Query object with subscriptions data, pagination, isLoading, isError, error
 */
export function useSubscriptions(filters = {}) {
  const {
    page = 1,
    limit = 20,
    status = "",
    sort = "createdAt",
    order = "desc",
  } = filters;

  return useQuery({
    queryKey: subscriptionKeys.list({ page, limit, status, sort, order }),
    queryFn: async () => {
      const params = {
        page,
        limit,
        sort,
        order,
      };
      
      if (status) params.status = status;
      // Note: plan_id filter not supported by /admin/subscriptions endpoint
      // Plan filtering will be done on frontend

      const response = await AdminService.getAllSubscriptions(params);
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 30 * 1000, // Consider data fresh for 30 seconds
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to update user subscription
 * @returns {Object} Mutation object with mutate, isPending, etc.
 */
export function useUpdateUserSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ userId, subscriptionData }) => {
      const response = await AdminService.updateUserSubscription(userId, subscriptionData);
      const { data, message } = handleResponse(response);
      return { data, message };
    },
    onSuccess: (result, variables) => {
      const { message } = result;

      // Invalidate subscriptions queries
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });

      toast.success(message || "Subscription updated successfully!");
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}

/**
 * Hook to change subscription plan
 * @returns {Object} Mutation object with mutate, isPending, etc.
 */
export function useChangeSubscriptionPlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ subscriptionId, newPlanId, immediate = true, resetUsage = false }) => {
      const response = await AdminService.changeSubscriptionPlan(subscriptionId, newPlanId, immediate, resetUsage);
      const { data, message } = handleResponse(response);
      return { data, message };
    },
    onSuccess: (result, variables) => {
      const { subscriptionId } = variables;
      const { message } = result;

      // Invalidate subscriptions queries
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(subscriptionId) });

      toast.success(message || "Subscription plan changed successfully!");
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}

/**
 * Hook to cancel a subscription
 * @returns {Object} Mutation object with mutate, isPending, etc.
 */
export function useCancelSubscription() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ subscriptionId, immediate }) => {
      const response = await AdminService.cancelSubscription(subscriptionId, immediate);
      const { data, message } = handleResponse(response);
      return { data, message };
    },
    onSuccess: (result, variables) => {
      const { subscriptionId } = variables;
      const { message } = result;

      // Invalidate subscriptions queries
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(subscriptionId) });

      toast.success(message || "Subscription cancelled successfully!");
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}

/**
 * Hook to process a refund for a subscription
 * @returns {Object} Mutation object with mutate, isPending, etc.
 */
export function useProcessRefund() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ subscriptionId, amount, reason }) => {
      const data = { reason };
      // Only include amount if it's provided (for partial refund)
      if (amount !== undefined && amount !== null) {
        data.amount = amount;
      }
      
      const response = await AdminService.processRefund(subscriptionId, data);
      const { data: responseData, message } = handleResponse(response);
      return { data: responseData, message };
    },
    onSuccess: (result, variables) => {
      const { subscriptionId } = variables;
      const { message } = result;

      // Invalidate subscriptions queries
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.lists() });
      queryClient.invalidateQueries({ queryKey: subscriptionKeys.detail(subscriptionId) });

      toast.success(message || "Refund processed successfully!");
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}

/**
 * Transform subscriptions data from backend format to frontend format
 * @param {Object} backendData - Backend subscriptions data
 * @returns {Object} Transformed subscriptions list with pagination
 */
export function transformSubscriptionsList(backendData) {
  if (!backendData) {
    return {
      subscriptions: [],
      pagination: {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
      },
    };
  }

  const { data: subscriptions, pagination } = backendData;

  if (!subscriptions || !Array.isArray(subscriptions)) {
    return {
      subscriptions: [],
      pagination: pagination || {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
      },
    };
  }

  const transformedSubscriptions = subscriptions.map((subscription) => {
    const user = subscription.user_id || null;
    const plan = subscription.plan_id || {};

    // Extract plan ID for filtering
    const planId = plan.name?.toLowerCase()?.replace(/\s+/g, "-") || null;

    return {
      id: subscription._id || subscription.id,
      userId: user?._id || user?.id || null,
      userName: user?.name || "Unknown User",
      userEmail: user?.email || "",
      planId: planId,
      planMongoId: plan._id || plan.id || null, // MongoDB ObjectId of the plan
      planName: plan.name || "No Plan",
      billingPeriod: plan.billing_period || "monthly",
      price: plan.price || 0,
      currency: "USD", // Default to USD as backend doesn't return currency
      status: subscription.status || "active",
      stripeCustomerId: subscription.stripe_customer_id || null,
      stripeSubscriptionId: subscription.stripe_subscription_id || null,
      stripePaymentIntentId: subscription.stripe_payment_intent_id || null,
      cancelAtPeriodEnd: subscription.cancel_at_period_end || false,
      nextPaymentDate: null, // Not available from backend
      trialEnd: null, // Not available from backend
      currentPeriodStart: null, // Not available from backend
      currentPeriodEnd: null, // Not available from backend
      canceledAt: null, // Not available from backend
      createdAt: subscription.createdAt ? new Date(subscription.createdAt) : new Date(),
      updatedAt: subscription.updatedAt ? new Date(subscription.updatedAt) : new Date(),
      // Usage data from backend
      usage: subscription.usage || {
        searches_performed: 0,
        api_calls_made: 0,
        seo_audits_used: 0,
        geo_audits_used: 0,
        gbp_audits_used: 0,
        ai_generations_used: 0,
        last_reset: null,
      },
      // These fields are not available from backend, set to defaults
      totalRevenue: 0, // Not available from backend
      failedPayments: 0, // Not available from backend
      lastPaymentDate: null, // Not available from backend
      lastPaymentAmount: 0, // Not available from backend
      lastFailedPaymentDate: null, // Not available from backend
      addOnPurchases: [], // Not available from backend
      // Store raw data for reference
      _raw: subscription,
    };
  });

  return {
    subscriptions: transformedSubscriptions,
    pagination: {
      page: pagination?.page || 1,
      limit: pagination?.limit || 20,
      total: pagination?.total || 0,
      totalPages: pagination?.pages || pagination?.totalPages || 0, // Backend returns 'pages' not 'totalPages'
      hasNext: pagination?.hasNext || false,
      hasPrev: pagination?.hasPrev || false,
    },
  };
}

