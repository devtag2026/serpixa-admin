"use client";
import { HiSearch, HiX } from "react-icons/hi";
import { useState } from "react";
import { useTranslation } from "@/i18n/context";

/**
 * BillingFilters - Search and filter bar for subscriptions
 */
export default function BillingFilters({ 
  searchQuery, 
  onSearchChange, 
  planFilter, 
  onPlanFilterChange,
  statusFilter,
  onStatusFilterChange,
  billingPeriodFilter,
  onBillingPeriodFilterChange,
  onClearFilters 
}) {
  const { t } = useTranslation();
  const hasActiveFilters = searchQuery || planFilter !== "all" || statusFilter !== "all" || billingPeriodFilter !== "all";

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <div className="relative">
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder={t("billing.filters.searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap">
          {/* Plan Filter */}
          <select
            value={planFilter}
            onChange={(e) => onPlanFilterChange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            <option value="all">{t("billing.filters.allPlans")}</option>
            <option value="starter-plan">{t("billing.filters.starterPlan")}</option>
            <option value="premium-plan">{t("billing.filters.premiumPlan")}</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            <option value="all">{t("billing.filters.allStatus")}</option>
            <option value="active">{t("billing.filters.active")}</option>
            <option value="trial">{t("billing.filters.trial")}</option>
            <option value="past_due">{t("billing.filters.pastDue")}</option>
            <option value="canceled">{t("billing.filters.canceled")}</option>
            <option value="unpaid">{t("billing.filters.unpaid")}</option>
          </select>

          {/* Billing Period Filter */}
          <select
            value={billingPeriodFilter}
            onChange={(e) => onBillingPeriodFilterChange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            <option value="all">{t("billing.filters.allPeriods")}</option>
            <option value="monthly">{t("billing.filters.monthly")}</option>
            <option value="yearly">{t("billing.filters.yearly")}</option>
            <option value="one_time">{t("billing.filters.oneTime")}</option>
          </select>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm font-medium text-gray-700"
            >
              <HiX className="w-4 h-4" />
              {t("billing.filters.clear")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}


