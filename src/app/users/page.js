"use client";
import { useState, useMemo } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import UserStatsCards from "@/components/users/UserStatsCards";
import UserFilters from "@/components/users/UserFilters";
import UsersTable from "@/components/users/UsersTable";
import UserDetailModal from "@/components/users/UserSidePanel";
import AdjustCreditsModal from "@/components/users/AdjustCreditsModal";
import ChangePlanModal from "@/components/users/ChangePlanModal";
import { dummyUsers, getUserStats } from "@/data/usersData";

export default function UsersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const [isAdjustCreditsOpen, setIsAdjustCreditsOpen] = useState(false);
  const [isChangePlanOpen, setIsChangePlanOpen] = useState(false);
  const [actionUser, setActionUser] = useState(null);

  // Filter users
  const filteredUsers = useMemo(() => {
    return dummyUsers.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPlan = planFilter === "all" || user.planId === planFilter;
      const matchesStatus = statusFilter === "all" || user.status === statusFilter;

      return matchesSearch && matchesPlan && matchesStatus;
    });
  }, [searchQuery, planFilter, statusFilter]);

  const stats = getUserStats(filteredUsers);

  const handleUserClick = (user) => {
    setSelectedUser(user);
    setIsSidePanelOpen(true);
  };

  const handleActionClick = (user, action) => {
    setActionUser(user);
    if (action === "status") {
      // Status dropdown logic can be added here
      handleUserClick(user);
    } else if (action === "menu") {
      handleUserClick(user);
    }
  };

  const handleAdjustCredits = (user) => {
    setActionUser(user);
    setIsAdjustCreditsOpen(true);
    // Keep UserDetailModal open - don't close it
  };

  const handleChangePlan = (user) => {
    setActionUser(user);
    setIsChangePlanOpen(true);
    // Keep UserDetailModal open - don't close it
  };

  const handleSuspend = (user) => {
    // TODO: Implement suspend logic
    console.log("Suspend user:", user.id);
    alert(`Suspend user ${user.name}? (Not implemented yet)`);
  };

  const handleReactivate = (user) => {
    // TODO: Implement reactivate logic
    console.log("Reactivate user:", user.id);
    alert(`Reactivate user ${user.name}? (Not implemented yet)`);
  };

  const handleSaveCredits = (userId, credits, reason) => {
    // TODO: Implement save credits logic
    console.log("Save credits:", { userId, credits, reason });
    alert("Credits adjusted! (Not implemented yet)");
  };

  const handleSavePlan = (userId, planId) => {
    // TODO: Implement save plan logic
    console.log("Change plan:", { userId, planId });
    alert("Plan changed! (Not implemented yet)");
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setPlanFilter("all");
    setStatusFilter("all");
  };

  return (
    <AdminLayout
      title="Users"
      subtitle="Manage user accounts, subscriptions, and credits"
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        <UserStatsCards stats={stats} />

        {/* Filters */}
        <UserFilters
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          planFilter={planFilter}
          onPlanFilterChange={setPlanFilter}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          onClearFilters={handleClearFilters}
        />

        {/* Users Table */}
        <UsersTable
          users={filteredUsers}
          onUserClick={handleUserClick}
          onActionClick={handleActionClick}
        />

        {/* User Detail Modal */}
        <UserDetailModal
          user={selectedUser}
          isOpen={isSidePanelOpen}
          onClose={() => {
            setIsSidePanelOpen(false);
            setSelectedUser(null);
          }}
          onAdjustCredits={handleAdjustCredits}
          onChangePlan={handleChangePlan}
          onSuspend={handleSuspend}
          onReactivate={handleReactivate}
          isNestedModalOpen={isAdjustCreditsOpen || isChangePlanOpen}
        />

        {/* Modals */}
        <AdjustCreditsModal
          user={actionUser}
          isOpen={isAdjustCreditsOpen}
          onClose={() => {
            setIsAdjustCreditsOpen(false);
            setActionUser(null);
          }}
          onSave={handleSaveCredits}
        />

        <ChangePlanModal
          user={actionUser}
          isOpen={isChangePlanOpen}
          onClose={() => {
            setIsChangePlanOpen(false);
            setActionUser(null);
          }}
          onSave={handleSavePlan}
        />
      </div>
    </AdminLayout>
  );
}

