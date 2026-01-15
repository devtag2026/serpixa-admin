"use client";
import { useState, useMemo, useEffect } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import UserStatsCards from "@/components/users/UserStatsCards";
import UserFilters from "@/components/users/UserFilters";
import UsersTable from "@/components/users/UsersTable";
import UserDetailModal from "@/components/users/UserSidePanel";
import AdjustCreditsModal from "@/components/users/AdjustCreditsModal";
import ChangePlanModal from "@/components/users/ChangePlanModal";
import { useUsers, useUser, useUpdateUserCredits, transformUsersList, transformUserData, useUserStats } from "@/hooks/user/useUsers";
import { HiExclamationCircle } from "react-icons/hi";
import SuspendUserModal from "@/components/users/SuspendUserModal";
import ReactivateUserModal from "@/components/users/ReactivateUserModal";
import { useSuspendUser, useReactivateUser } from "@/hooks/user/useUsers";
import { useChangeSubscriptionPlan } from "@/hooks/subscription/useSubscriptions";
import { useQueryClient } from "@tanstack/react-query";
import { userKeys } from "@/hooks/user/userKeys";
import { toast } from "react-hot-toast";
import { useTranslation } from "@/i18n/context";

export default function UsersPage() {
  const { t } = useTranslation();
  const [searchQuery, setSearchQuery] = useState("");
  const [planFilter, setPlanFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [isSidePanelOpen, setIsSidePanelOpen] = useState(false);
  const [isAdjustCreditsOpen, setIsAdjustCreditsOpen] = useState(false);
  const [isChangePlanOpen, setIsChangePlanOpen] = useState(false);
  const [actionUser, setActionUser] = useState(null);
  const [isSuspendModalOpen, setIsSuspendModalOpen] = useState(false);
  const [suspendUser, setSuspendUser] = useState(null);
  const [isReactivateModalOpen, setIsReactivateModalOpen] = useState(false);
  const [reactivateUser, setReactivateUser] = useState(null);



  // Map frontend status filter to backend format
  // Backend supports: 'verified', 'unverified', 'active', 'suspended'
  // All status filtering is handled server-side
  const backendStatusFilter = useMemo(() => {
    if (statusFilter === "verified") return "verified";
    if (statusFilter === "unverified") return "unverified";
    if (statusFilter === "active") return "active";
    if (statusFilter === "suspended") return "suspended";
    // 'all' returns empty string to show all users
    return "";
  }, [statusFilter]);

  // Fetch users from API
  const { data: usersData, isLoading, isError, error } = useUsers({
    page: currentPage,
    limit: 20,
    search: searchQuery,
    status: backendStatusFilter,
    sort: "createdAt",
    order: "desc",
  });

  // Transform users data
  const { users: apiUsers = [], pagination } = useMemo(() => {
    return transformUsersList(usersData);
  }, [usersData]);

  // Filter users by plan (client-side filtering)
  // All status filtering is handled server-side by backend
  const filteredUsers = useMemo(() => {
    return apiUsers.filter((user) => {
      const matchesPlan = planFilter === "all" || user.planId === planFilter;
      // Status is already filtered by backend, no need for client-side status filtering
      return matchesPlan;
    });
  }, [apiUsers, planFilter]);

  // Fetch selected user details
  const { data: selectedUserData, isLoading: isLoadingUser } = useUser(selectedUserId);
  const selectedUser = useMemo(() => {
    return transformUserData(selectedUserData);
  }, [selectedUserData]);

  // Query client for cache invalidation
  const queryClient = useQueryClient();

  // Update credits mutation
  const updateCreditsMutation = useUpdateUserCredits();
  //Suspend user mutation
  const suspendUserMutation = useSuspendUser();
  //Reactivate user mutation
  const reactivateUserMutation = useReactivateUser();
  // Change subscription plan mutation
  const changePlanMutation = useChangeSubscriptionPlan();

  // Fetch user stats from backend
  const { data: userStats, isLoading: isLoadingUserStats } = useUserStats();

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, statusFilter]);

  const handleUserClick = (user) => {
    setSelectedUserId(user.id);
    setIsSidePanelOpen(true);
  };

  const handleActionClick = (user, action) => {
    setActionUser(user);
    if (action === "status") {
      handleUserClick(user);
    } else if (action === "menu") {
      handleUserClick(user);
    }
  };

  const handleAdjustCredits = (user) => {
    // Use the fetched user data if available (from side panel), otherwise use the passed user
    setActionUser(selectedUser || user);
    setIsAdjustCreditsOpen(true);
  };

  const handleChangePlan = (user) => {
    setActionUser(user);
    setIsChangePlanOpen(true);
  };

  // Update handlers
  const handleSuspend = (user) => {
    setSuspendUser(user);
    setIsSuspendModalOpen(true);
  };

  const handleSuspendConfirm = (userId, reason) => {
    suspendUserMutation.mutate(
      { userId, reason },
      {
        onSuccess: () => {
          setIsSuspendModalOpen(false);
          setSuspendUser(null);
        },
      }
    );
  };

  const handleReactivate = (user) => {
    setReactivateUser(user);
    setIsReactivateModalOpen(true);
  };

  const handleReactivateConfirm = (userId) => {
    reactivateUserMutation.mutate(
      { userId },
      {
        onSuccess: () => {
          setIsReactivateModalOpen(false);
          setReactivateUser(null);
        },
      }
    );
  };

  const handleSaveCredits = (userId, credits, reason) => {
    // Transform frontend credits format to backend format
    const backendCredits = {
      seo_audits: credits.seo,
      geo_audits: credits.geo,
      gbp_audits: credits.gbp,
      ai_generations: credits.ai,
    };

    updateCreditsMutation.mutate(
      { userId, credits: backendCredits },
      {
        onSuccess: () => {
          setIsAdjustCreditsOpen(false);
          setActionUser(null);
          // Refresh selected user if it's the same user
          if (selectedUserId === userId) {
            // Query will auto-refetch due to invalidation
          }
        },
      }
    );
  };

  const handleSavePlan = (userId, newPlanId) => {
    // Get the user data - use selectedUser if it matches, otherwise fetch
    const user = selectedUser?.id === userId ? selectedUser : actionUser;
    if (!user) {
      toast.error(t("users.error.userNotFound"));
      return;
    }

    // Get subscription ID from user object
    const subscriptionId = user.subscriptionId;
    if (!subscriptionId) {
      toast.error(t("users.error.noActiveSubscription"));
      return;
    }

    // newPlanId is now the MongoDB ObjectId from the selected plan (passed from modal)
    if (!newPlanId) {
      toast.error(t("users.error.pleaseSelectPlan"));
      return;
    }

    // Use the new change-plan endpoint
    changePlanMutation.mutate(
      {
        subscriptionId: subscriptionId,
        newPlanId: newPlanId, // MongoDB ObjectId from selected plan
        immediate: true, // Change immediately
        resetUsage: false, // Don't reset usage by default
      },
      {
        onSuccess: () => {
          // Invalidate user queries to refresh the UI automatically
          queryClient.invalidateQueries({ queryKey: userKeys.detail(userId) });
          queryClient.invalidateQueries({ queryKey: userKeys.lists() });
          
          setIsChangePlanOpen(false);
          setActionUser(null);
        },
      }
    );
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setPlanFilter("all");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  return (
    <AdminLayout
      title={t("users.title")}
      subtitle={t("users.subtitle")}
    >
      <div className="space-y-6">
        {/* Stats Cards */}
        {isLoadingUserStats ? (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center gap-3 text-gray-600">
              <div className="inline-block animate-spin rounded-full h-6 w-6 border-b-2 border-primary"></div>
              <span>{t("users.loading.userStats")}</span>
            </div>
          </div>
        ) : (
          <UserStatsCards stats={userStats} />
        )}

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

        {/* Loading State */}
        {isLoading && (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-12 shadow-sm border border-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
              <p className="text-gray-600">{t("users.loading.users")}</p>
            </div>
          </div>
        )}

        {/* Error State */}
        {isError && !isLoading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <HiExclamationCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-800 font-semibold mb-1">{t("users.error.loadingUsers")}</h3>
                <p className="text-red-600 text-sm">
                  {error?.response?.data?.message || error?.message || t("users.error.failedToLoad")}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Users Table */}
        {!isLoading && !isError && (
          <UsersTable
            users={filteredUsers}
            onUserClick={handleUserClick}
            onActionClick={handleActionClick}
          />
        )}

        {/* Pagination - TODO: Implement pagination controls */}
        {!isLoading && !isError && pagination && pagination.totalPages > 1 && (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="text-sm text-gray-600">
              {t("users.pagination.showing", {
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
                {t("users.pagination.previous")}
              </button>
              <button
                onClick={() => setCurrentPage((p) => Math.min(pagination.totalPages, p + 1))}
                disabled={pagination.page === pagination.totalPages}
                className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {t("users.pagination.next")}
              </button>
            </div>
          </div>
        )}

        {/* User Detail Modal */}
        <UserDetailModal
          user={selectedUser}
          isOpen={isSidePanelOpen}
          isLoading={isLoadingUser}
          onClose={() => {
            setIsSidePanelOpen(false);
            setSelectedUserId(null);
          }}
          onAdjustCredits={handleAdjustCredits}
          onChangePlan={handleChangePlan}
          onSuspend={handleSuspend}
          onReactivate={handleReactivate}
          isNestedModalOpen={isAdjustCreditsOpen || isChangePlanOpen || isSuspendModalOpen || isReactivateModalOpen}
        />

        {/* Modals */}
        <AdjustCreditsModal
          user={actionUser}
          isOpen={isAdjustCreditsOpen}
          isPending={updateCreditsMutation.isPending}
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
          isPending={changePlanMutation.isPending}
        />
        <SuspendUserModal
          isOpen={isSuspendModalOpen}
          onClose={() => {
            setIsSuspendModalOpen(false);
            setSuspendUser(null);
          }}
          user={suspendUser}
          onConfirm={handleSuspendConfirm}
          isPending={suspendUserMutation.isPending}
        />
        <ReactivateUserModal
          isOpen={isReactivateModalOpen}
          onClose={() => {
            setIsReactivateModalOpen(false);
            setReactivateUser(null);
          }}
          user={reactivateUser}
          onConfirm={handleReactivateConfirm}
          isPending={reactivateUserMutation.isPending}
        />
      </div>
    </AdminLayout>
  );
}

