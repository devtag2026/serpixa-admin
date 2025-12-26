"use client";
import { useState, useMemo } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import NotificationStatsCards from "@/components/notifications/NotificationStatsCards";
import NotificationFilters from "@/components/notifications/NotificationFilters";
import NotificationsTable from "@/components/notifications/NotificationsTable";
import EmailDetailModal from "@/components/notifications/EmailDetailModal";
import { emailLogs, getEmailStats } from "@/data/notificationsData";

export default function NotificationsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);

  // Filter emails
  const filteredEmails = useMemo(() => {
    return emailLogs.filter((email) => {
      const matchesSearch =
        email.recipient.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.recipientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        email.subject.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesType = typeFilter === "all" || email.type === typeFilter;
      const matchesStatus = statusFilter === "all" || email.status === statusFilter;
      
      // Date filter
      let matchesDate = true;
      if (dateFilter !== "all") {
        const now = new Date();
        const emailDate = new Date(email.sentAt);
        const diffInDays = Math.floor((now - emailDate) / (1000 * 60 * 60 * 24));
        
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

      return matchesSearch && matchesType && matchesStatus && matchesDate;
    });
  }, [searchQuery, typeFilter, statusFilter, dateFilter]);

  const stats = getEmailStats(filteredEmails);

  const handleEmailClick = (email) => {
    setSelectedEmail(email);
    setIsDetailModalOpen(true);
  };

  const handleActionClick = (email, action) => {
    if (action === "status" || action === "menu") {
      handleEmailClick(email);
    }
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setTypeFilter("all");
    setStatusFilter("all");
    setDateFilter("all");
  };

  return (
    <AdminLayout
      title="Notifications & Email Logs"
      subtitle="Monitor automated emails and email delivery status"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <NotificationStatsCards stats={stats} />

        {/* Filters */}
        <NotificationFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          typeFilter={typeFilter}
          onTypeFilterChange={setTypeFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          dateFilter={dateFilter}
          onDateFilterChange={setDateFilter}
          onClearFilters={handleClearFilters}
        />

        {/* Emails Table */}
        <NotificationsTable
          emails={filteredEmails}
          onEmailClick={handleEmailClick}
          onActionClick={handleActionClick}
        />

        {/* Email Detail Modal */}
        <EmailDetailModal
          email={selectedEmail}
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false);
            setSelectedEmail(null);
          }}
        />
      </div>
    </AdminLayout>
  );
}

