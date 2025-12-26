"use client";
import { HiSearch, HiX, HiCalendar } from "react-icons/hi";
import { useState } from "react";

/**
 * AuditFilters - Search and filter bar for audits
 */
export default function AuditFilters({ 
  searchQuery, 
  onSearchChange, 
  typeFilter, 
  onTypeFilterChange,
  userFilter,
  onUserFilterChange,
  dateFilter,
  onDateFilterChange,
  onClearFilters 
}) {
  const hasActiveFilters = searchQuery || typeFilter !== "all" || userFilter !== "all" || dateFilter !== "all";

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <div className="relative">
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by URL, keyword, business name, or user..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 flex-wrap">
          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => onTypeFilterChange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            <option value="all">All Types</option>
            <option value="seo">SEO Audit</option>
            <option value="geo">GEO Audit</option>
            <option value="gbp">GBP Audit</option>
          </select>

          {/* User Filter */}
          <select
            value={userFilter}
            onChange={(e) => onUserFilterChange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            <option value="all">All Users</option>
            <option value="1">John Doe</option>
            <option value="2">Sarah Smith</option>
            <option value="3">Mike Johnson</option>
            <option value="4">Emily Brown</option>
            <option value="5">David Wilson</option>
            <option value="6">Lisa Anderson</option>
            <option value="7">Robert Taylor</option>
          </select>

          {/* Date Filter */}
          <select
            value={dateFilter}
            onChange={(e) => onDateFilterChange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            <option value="all">All Dates</option>
            <option value="today">Today</option>
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
            <option value="year">Last Year</option>
          </select>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={onClearFilters}
              className="px-4 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2 text-sm font-medium text-gray-700"
            >
              <HiX className="w-4 h-4" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

