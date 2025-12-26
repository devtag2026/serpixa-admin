"use client";
import { useState, useMemo } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import BillingStatsCards from "@/components/billing/BillingStatsCards";
import BillingFilters from "@/components/billing/BillingFilters";
import SubscriptionsTable from "@/components/billing/SubscriptionsTable";
import SubscriptionDetailModal from "@/components/billing/SubscriptionDetailModal";
import RefundModal from "@/components/billing/RefundModal";
import AdjustPlanModal from "@/components/billing/AdjustPlanModal";
import { dummySubscriptions, getSubscriptionStats } from "@/data/billingData";

export default function BillingPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [billingPeriodFilter, setBillingPeriodFilter] = useState("all");
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isRefundModalOpen, setIsRefundModalOpen] = useState(false);
  const [isAdjustPlanModalOpen, setIsAdjustPlanModalOpen] = useState(false);
  const [actionSubscription, setActionSubscription] = useState(null);

  // Filter subscriptions
  const filteredSubscriptions = useMemo(() => {
    return dummySubscriptions.filter((subscription) => {
      const matchesSearch =
        subscription.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        subscription.userEmail.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPlan = planFilter === "all" || subscription.planId === planFilter;
      const matchesStatus = statusFilter === "all" || subscription.status === statusFilter;
      const matchesPeriod = billingPeriodFilter === "all" || subscription.billingPeriod === billingPeriodFilter;

      return matchesSearch && matchesPlan && matchesStatus && matchesPeriod;
    });
  }, [searchQuery, planFilter, statusFilter, billingPeriodFilter]);

  const stats = getSubscriptionStats(filteredSubscriptions);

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
    // TODO: Implement refund logic
    console.log("Process refund:", { subscriptionId, amount, reason });
    alert(`Refund processed: ${amount} (Not implemented yet)`);
  };

  const handleSavePlan = (subscriptionId, planId, billingPeriod) => {
    // TODO: Implement plan adjustment logic
    console.log("Adjust plan:", { subscriptionId, planId, billingPeriod });
    alert("Plan updated! (Not implemented yet)");
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setPlanFilter("all");
    setStatusFilter("all");
    setBillingPeriodFilter("all");
  };

  return (
    <AdminLayout
      title="Billing & Subscriptions"
      subtitle="Manage subscriptions, payments, and Stripe integrations"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <BillingStatsCards stats={stats} />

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

        {/* Subscriptions Table */}
        <SubscriptionsTable
          subscriptions={filteredSubscriptions}
          onSubscriptionClick={handleSubscriptionClick}
          onActionClick={handleActionClick}
        />

        {/* Subscription Detail Modal */}
        <SubscriptionDetailModal
          subscription={selectedSubscription}
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedSubscription(null);
          }}
          onRefund={handleRefund}
          onAdjustPlan={handleAdjustPlan}
          onRenewal={handleRenewal}
          isNestedModalOpen={isRefundModalOpen || isAdjustPlanModalOpen}
        />

        {/* Modals */}
        <RefundModal
          subscription={actionSubscription}
          isOpen={isRefundModalOpen}
          onClose={() => {
            setIsRefundModalOpen(false);
            setActionSubscription(null);
          }}
          onProcessRefund={handleProcessRefund}
        />

        <AdjustPlanModal
          subscription={actionSubscription}
          isOpen={isAdjustPlanModalOpen}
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


