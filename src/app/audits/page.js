"use client";
import { useState, useMemo } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import AuditStatsCards from "@/components/audits/AuditStatsCards";
import AuditFilters from "@/components/audits/AuditFilters";
import AuditsTable from "@/components/audits/AuditsTable";
import AuditDetailModal from "@/components/audits/AuditDetailModal";
import { dummyAudits, getAuditStats } from "@/data/auditsData";

export default function AuditsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [userFilter, setUserFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [selectedAudit, setSelectedAudit] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Filter audits
  const filteredAudits = useMemo(() => {
    return dummyAudits.filter((audit) => {
      const matchesSearch =
        (audit.url && audit.url.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (audit.keyword && audit.keyword.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (audit.businessName && audit.businessName.toLowerCase().includes(searchQuery.toLowerCase())) ||
        audit.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        audit.userEmail.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = typeFilter === "all" || audit.type === typeFilter;
      const matchesUser = userFilter === "all" || audit.userId.toString() === userFilter;
      
      // Date filter
      let matchesDate = true;
      if (dateFilter !== "all") {
        const now = new Date();
        const auditDate = new Date(audit.createdAt);
        const diffInDays = Math.floor((now - auditDate) / (1000 * 60 * 60 * 24));
        
        switch (dateFilter) {
          case "today":
            matchesDate = diffInDays === 0;
            break;
          case "week":
            matchesDate = diffInDays <= 7;
            break;
          case "month":
            matchesDate = diffInDays <= 30;
            break;
          case "year":
            matchesDate = diffInDays <= 365;
            break;
          default:
            matchesDate = true;
        }
      }

      return matchesSearch && matchesType && matchesUser && matchesDate;
    });
  }, [searchQuery, typeFilter, userFilter, dateFilter]);

  const stats = getAuditStats(filteredAudits);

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
    setDateFilter("all");
  };

  return (
    <AdminLayout
      title="Audit Overview"
      subtitle="Access complete list of all audits performed by users"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <AuditStatsCards stats={stats} />

        {/* Filters */}
        <AuditFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          userFilter={userFilter}
          onUserFilterChange={setUserFilter}
          dateFilter={dateFilter}
          onDateFilterChange={setDateFilter}
          onClearFilters={handleClearFilters}
        />

        {/* Audits Table */}
        <AuditsTable
          audits={filteredAudits}
          onAuditClick={handleAuditClick}
          onActionClick={handleActionClick}
        />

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

