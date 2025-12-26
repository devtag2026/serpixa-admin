"use client";
import { HiSearch, HiX } from "react-icons/hi";

/**
 * NotificationFilters - Search and filter bar for email logs
 */
export default function NotificationFilters({ 
  searchQuery, 
  onSearchChange, 
  typeFilter, 
  onTypeFilterChange,
  statusFilter,
  onStatusFilterChange,
  dateFilter,
  onDateFilterChange,
  onClearFilters 
}) {
  const hasActiveFilters = searchQuery || typeFilter !== "all" || statusFilter !== "all" || dateFilter !== "all";

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex flex-col md:flex-row gap-4">
        {/* Search Input */}
        <div className="flex-1">
          <div className="relative">
            <HiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Search by recipient, subject, or email..."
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
            <option value="welcome">Welcome Email</option>
            <option value="renewal">Renewal Reminder</option>
            <option value="low_credits">Low Credits Warning</option>
            <option value="audit_completed">Audit Completed</option>
          </select>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => onStatusFilterChange(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            <option value="all">All Status</option>
            <option value="sent">Sent</option>
            <option value="failed">Failed</option>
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

