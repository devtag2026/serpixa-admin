"use client";
import { HiSearch, HiX } from "react-icons/hi";
import { useState } from "react";
import { useTranslation } from "@/i18n/context";

/**
 * UserFilters - Search and filter bar for users
 */
export default function UserFilters({ 
  searchQuery, 
  onSearchChange, 
  planFilter, 
  onPlanFilterChange,
  statusFilter,
  onStatusFilterChange,
  onClearFilters 
}) {
  const { t } = useTranslation();
  const hasActiveFilters = searchQuery || planFilter !== "all" || statusFilter !== "all";

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <div className="relative">
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder={t("users.filters.searchPlaceholder")}
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3">
          {/* Plan Filter */}
          <select
            value={planFilter}
            onChange={(e) => onPlanFilterChange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            <option value="all">{t("users.filters.allPlans")}</option>
            <option value="starter-plan">{t("users.filters.starterPlan")}</option>
            <option value="premium-plan">{t("users.filters.premiumPlan")}</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            <option value="all">{t("users.filters.allStatus")}</option>
            <option value="active">{t("users.filters.active")}</option>
            <option value="suspended">{t("users.filters.suspended")}</option>
            <option value="verified">{t("users.filters.verified")}</option>
            <option value="unverified">{t("users.filters.unverified")}</option>
          </select>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm font-medium text-gray-700"
            >
              <HiX className="w-4 h-4" />
              {t("users.filters.clear")}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

