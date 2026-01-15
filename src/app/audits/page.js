"use client";
import { useState, useMemo, useEffect } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import AuditStatsCards from "@/components/audits/AuditStatsCards";
import AuditFilters from "@/components/audits/AuditFilters";
import AuditsTable from "@/components/audits/AuditsTable";
import AuditDetailModal from "@/components/audits/AuditDetailModal";
import { useAudits, useAuditStats, transformAuditsList } from "@/hooks/audit/useAudits";
import { useUsers } from "@/hooks/user/useUsers";
import { HiExclamationCircle } from "react-icons/hi";

export default function AuditsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [userFilter, setUserFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Fetch users for user filter dropdown
  const { data: usersData } = useUsers({ page: 1, limit: 100 });
  const users = useMemo(() => {
    if (!usersData?.data) return [];
    return usersData.data.map((user) => ({
      id: user._id || user.id,
      name: user.name || "Unknown",
      email: user.email || "",
    }));
  }, [usersData]);

  // Fetch audits from API
  const { data: auditsData, isLoading, isError, error } = useAudits({
    page: currentPage,
    limit: 20,
    type: typeFilter,
    search: searchQuery,
    userId: userFilter !== "all" ? userFilter : null,
    sort: "createdAt",
    order: "desc",
  });

  // Transform audits data
  const { audits: apiAudits = [], pagination } = useMemo(() => {
    return transformAuditsList(auditsData, typeFilter);
  }, [auditsData, typeFilter]);

  // Fetch audit stats from backend
  const { data: auditStats, isLoading: isLoadingAuditStats } = useAuditStats();

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, typeFilter, userFilter]);

  const handleAuditClick = (audit) => {
    setSelectedAudit(audit);
    setIsDetailModalOpen(true);
  };

  const handleActionClick = (audit, action) => {
    if (action === "status" || action === "menu") {
      handleAuditClick(audit);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setTypeFilter("all");
    setUserFilter("all");
    setCurrentPage(1);
  };

  return (
    <AdminLayout
      title="Audit Overview"
      subtitle="Access complete list of all audits performed by users"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        {isLoadingAuditStats ? (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 text-gray-600">
              <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              <span>Loading audit stats...</span>
            </div>
          </div>
        ) : (
          <AuditStatsCards stats={auditStats} />
        )}

        {/* Filters */}
        <AuditFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          userFilter={userFilter}
          onUserFilterChange={setUserFilter}
          onClearFilters={handleClearFilters}
          users={users}
        />

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-12 shadow-sm border border-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
              <p className="text-gray-600">Loading audits...</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {isError && !isLoading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <HiExclamationCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-800 font-semibold mb-1">Error loading audits</h3>
                <p className="text-red-600 text-sm">
                  {error?.response?.data?.message || error?.message || "Failed to load audits. Please try again."}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Table Container with Scrollable Area */}
        {!isLoading && !isError && (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden flex flex-col">
            {/* Scrollable Table Area */}
            <div className="overflow-y-auto max-h-[calc(100vh-500px)] min-h-[400px] scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
              <AuditsTable
                audits={apiAudits}
                onAuditClick={handleAuditClick}
                onActionClick={handleActionClick}
              />
            </div>
            
            {/* Sticky Pagination at Bottom */}
            {pagination && pagination.totalPages > 1 && (
              <div className="bg-gray-50/80 backdrop-blur-sm border-t border-gray-200 p-4 flex items-center justify-between sticky bottom-0 z-10">
                <div className="text-sm text-gray-600">
                  Showing {((pagination.page - 1) * pagination.limit) + 1} to{" "}
                  {Math.min(pagination.page * pagination.limit, pagination.total)} of {pagination.total} audits
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={pagination.page === 1}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Previous
                  </button>
                  <button
                    onClick={() => setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))}
                    disabled={pagination.page === pagination.totalPages}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Audit Detail Modal */}
        <AuditDetailModal
          audit={selectedAudit}
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedAudit(null);
          }}
        />
      </div>
    </AdminLayout>
  );
}

