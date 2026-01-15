"use client";
import { useState, useMemo, useEffect } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import BillingStatsCards from "@/components/billing/BillingStatsCards";
import BillingFilters from "@/components/billing/BillingFilters";
import SubscriptionsTable from "@/components/billing/SubscriptionsTable";
import SubscriptionDetailModal from "@/components/billing/SubscriptionDetailModal";
import CancelSubscriptionModal from "@/components/billing/CancelSubscriptionModal";
import RefundModal from "@/components/billing/RefundModal";
import AdjustPlanModal from "@/components/billing/AdjustPlanModal";
import { useSubscriptions, useSubscriptionStats, useUpdateUserSubscription, useChangeSubscriptionPlan, useCancelSubscription, useProcessRefund, transformSubscriptionsList } from "@/hooks/subscription/useSubscriptions";
import { HiExclamationCircle } from "react-icons/hi";
import { toast } from "react-hot-toast";
import { useTranslation } from "@/i18n/context";

export default function BillingPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [billingPeriodFilter, setBillingPeriodFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isCancelModalOpen, setIsCancelModalOpen] = useState(false);
  const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);
  const [isAdjustPlanModalOpen, setIsAdjustPlanModalOpen] = useState(false);
  const [actionSubscription, setActionSubscription] = useState(null);

  // Fetch subscriptions from API
  const { data: subscriptionsData, isLoading, isError, error } = useSubscriptions({
    page: currentPage,
    limit: 20,
    status: statusFilter !== "all" ? statusFilter : "",
    sort: "createdAt",
    order: "desc",
  });

  // Transform subscriptions data
  const { subscriptions: apiSubscriptions = [], pagination } = useMemo(() => {
    return transformSubscriptionsList(subscriptionsData);
  }, [subscriptionsData]);

  // Filter subscriptions by search, plan, and billing period (frontend filtering)
  const filteredSubscriptions = useMemo(() => {
    return apiSubscriptions.filter((subscription) => {
      const matchesSearch =
        searchQuery === "" ||
        subscription.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        subscription.userEmail.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPlan = planFilter === "all" || subscription.planId === planFilter;
      const matchesPeriod = billingPeriodFilter === "all" || subscription.billingPeriod === billingPeriodFilter;

      return matchesSearch && matchesPlan && matchesPeriod;
    });
  }, [apiSubscriptions, searchQuery, planFilter, billingPeriodFilter]);

  // Update subscription mutation
  const updateSubscriptionMutation = useUpdateUserSubscription();
  
  // Change subscription plan mutation
  const changePlanMutation = useChangeSubscriptionPlan();
  
  // Cancel subscription mutation
  const cancelSubscriptionMutation = useCancelSubscription();
  
  // Process refund mutation
  const processRefundMutation = useProcessRefund();

  // Fetch subscription stats from backend
  const { data: subscriptionStats, isLoading: isLoadingSubscriptionStats } = useSubscriptionStats();

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [statusFilter]);

  const handleSubscriptionClick = (subscription) => {
    setSelectedSubscription(subscription);
    setIsDetailModalOpen(true);
  };

  const handleActionClick = (subscription, action) => {
    setActionSubscription(subscription);
    if (action === "status") {
      handleSubscriptionClick(subscription);
    } else if (action === "menu") {
      handleSubscriptionClick(subscription);
    }
  };

  const handleRefund = (subscription) => {
    setActionSubscription(subscription);
    setIsRefundModalOpen(true);
    // Keep SubscriptionDetailModal open - don't close it
  };

  const handleCancel = (subscription) => {
    setActionSubscription(subscription);
    setIsCancelModalOpen(true);
    // Keep SubscriptionDetailModal open - don't close it
  };

  const handleCancelConfirm = (subscriptionId, immediate) => {
    cancelSubscriptionMutation.mutate(
      { subscriptionId, immediate },
      {
        onSuccess: () => {
          setIsCancelModalOpen(false);
          setActionSubscription(null);
        },
      }
    );
  };

  const handleAdjustPlan = (subscription) => {
    setActionSubscription(subscription);
    setIsAdjustPlanModalOpen(true);
    // Keep SubscriptionDetailModal open - don't close it
  };

  const handleRenewal = (subscription) => {
    // TODO: Implement renewal logic
    console.log("Renew subscription:", subscription.id);
    alert(`Renew subscription for ${subscription.userName}? (Not implemented yet)`);
  };

  const handleProcessRefund = (subscriptionId, amount, reason) => {
    processRefundMutation.mutate(
      { subscriptionId, amount, reason },
      {
        onSuccess: () => {
          setIsRefundModalOpen(false);
          setActionSubscription(null);
        },
      }
    );
  };

  const handleSavePlan = (subscriptionId, newPlanId, billingPeriod) => {
    // Find the subscription
    const subscription = apiSubscriptions.find((s) => s.id === subscriptionId);
    if (!subscription) {
      toast.error(t("billing.error.subscriptionNotFound"));
      return;
    }

    // newPlanId is now the MongoDB ObjectId from the selected plan (passed from modal)
    if (!newPlanId) {
      toast.error(t("billing.error.pleaseSelectPlan"));
      return;
    }

    // Note: billingPeriod parameter is not used by change-plan endpoint
    // The endpoint only changes the plan, billing period is part of the plan itself

    // Use the new change-plan endpoint
    changePlanMutation.mutate(
      {
        subscriptionId: subscriptionId,
        newPlanId: newPlanId, // MongoDB ObjectId from selected plan
        immediate: true, // Change immediately (could be made configurable)
        resetUsage: false, // Don't reset usage by default
      },
      {
        onSuccess: () => {
          setIsAdjustPlanModalOpen(false);
          setActionSubscription(null);
        },
      }
    );
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setPlanFilter("all");
    setStatusFilter("all");
    setBillingPeriodFilter("all");
    setCurrentPage(1);
  };

  return (
    <AdminLayout
      title={t("billing.title")}
      subtitle={t("billing.subtitle")}
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        {isLoadingSubscriptionStats ? (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 text-gray-600">
              <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              <span>{t("billing.loading.subscriptionStats")}</span>
            </div>
          </div>
        ) : (
          <BillingStatsCards stats={subscriptionStats} />
        )}

        {/* Filters */}
        <BillingFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          planFilter={planFilter}
          onPlanFilterChange={setPlanFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          billingPeriodFilter={billingPeriodFilter}
          onBillingPeriodFilterChange={setBillingPeriodFilter}
          onClearFilters={handleClearFilters}
        />

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-12 shadow-sm border border-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
              <p className="text-gray-600">{t("billing.loading.subscriptions")}</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {isError && !isLoading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <HiExclamationCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-800 font-semibold mb-1">{t("billing.error.loadingSubscriptions")}</h3>
                <p className="text-red-600 text-sm">
                  {error?.response?.data?.message || error?.message || t("billing.error.failedToLoad")}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Subscriptions Table */}
        {!isLoading && !isError && (
          <SubscriptionsTable
            subscriptions={filteredSubscriptions}
            onSubscriptionClick={handleSubscriptionClick}
            onActionClick={handleActionClick}
          />
        )}

        {/* Pagination */}
        {!isLoading && !isError && pagination && pagination.totalPages > 1 && (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {t("billing.pagination.showing", {
                start: ((pagination.page - 1) * pagination.limit) + 1,
                end: Math.min(pagination.page * pagination.limit, pagination.total),
                total: pagination.total
              })}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={pagination.page === 1}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t("billing.pagination.previous")}
              </button>
              <button
                onClick={() => setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))}
                disabled={pagination.page === pagination.totalPages}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t("billing.pagination.next")}
              </button>
            </div>
          </div>
        )}

        {/* Subscription Detail Modal */}
        <SubscriptionDetailModal
          subscription={selectedSubscription}
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedSubscription(null);
          }}
          onCancel={handleCancel}
          onRefund={handleRefund}
          onAdjustPlan={handleAdjustPlan}
          onRenewal={handleRenewal}
          isNestedModalOpen={isCancelModalOpen || isRefundModalOpen || isAdjustPlanModalOpen}
        />

        {/* Modals */}
        <CancelSubscriptionModal
          subscription={actionSubscription}
          isOpen={isCancelModalOpen}
          onClose={() => {
            setIsCancelModalOpen(false);
            setActionSubscription(null);
          }}
          onConfirm={handleCancelConfirm}
          isPending={cancelSubscriptionMutation.isPending}
        />

        <RefundModal
          subscription={actionSubscription}
          isOpen={isRefundModalOpen}
          onClose={() => {
            setIsRefundModalOpen(false);
            setActionSubscription(null);
          }}
          onProcessRefund={handleProcessRefund}
          isPending={processRefundMutation.isPending}
        />

        <AdjustPlanModal
          subscription={actionSubscription}
          isOpen={isAdjustPlanModalOpen}
          isPending={changePlanMutation.isPending}
          onClose={() => {
            setIsAdjustPlanModalOpen(false);
            setActionSubscription(null);
          }}
          onSave={handleSavePlan}
        />
      </div>
    </AdminLayout>
  );
}


