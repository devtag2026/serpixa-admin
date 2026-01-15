"use client";
import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import PlansTable from "@/components/plans/PlansTable";
import CreatePlanModal from "@/components/plans/CreatePlanModal";
import EditPlanModal from "@/components/plans/EditPlanModal";
import DeletePlanModal from "@/components/plans/DeletePlanModal";
import { usePlans, useDeletePlan } from "@/hooks/plan/usePlans";
import { HiPlus, HiExclamationCircle } from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

export default function PlansPage() {
  const { t } = useTranslation();
  const [showCreate, setShowCreate] = useState(false);
  const [editingPlan, setEditingPlan] = useState(null);
  const [deletingPlan, setDeletingPlan] = useState(null);
  const [activeOnly, setActiveOnly] = useState(false);

  const { data: plans = [], isLoading, isError, error } = usePlans(activeOnly);
  const deletePlanMutation = useDeletePlan();

  const handleDeleteConfirm = () => {
    if (!deletingPlan) return;
    const planId = deletingPlan._id || deletingPlan.id;
    deletePlanMutation.mutate(planId, {
      onSuccess: () => {
        setDeletingPlan(null);
      },
    });
  };

  return (
    <AdminLayout title={t("plans.title")} subtitle={t("plans.subtitle")}>
      <div className="space-y-6">
        {/* Header actions */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-end gap-3">
          {/* <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-gray-700">
              <input
                type="checkbox"
                checked={activeOnly}
                onChange={(e) => setActiveOnly(e.target.checked)}
                className="rounded border-gray-300 text-primary focus:ring-primary"
              />
              Show active only
            </label>
            <span className="text-xs text-gray-500">
              Managing plans updates Stripe-linked price IDs you provide.
            </span>
          </div> */}
          <button
            onClick={() => setShowCreate(true)}
            className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors self-start"
          >
            <HiPlus className="w-5 h-5" />
            {t("plans.createPlan")}
          </button>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="bg-white/70 border border-gray-100 rounded-xl p-10 text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-3"></div>
            <p className="text-gray-600">{t("plans.loading.plans")}</p>
          </div>
        )}

        {/* Error */}
        {isError && !isLoading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6 flex gap-3">
            <HiExclamationCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
            <div>
              <h3 className="text-red-800 font-semibold mb-1">{t("plans.error.failedToLoad")}</h3>
              <p className="text-red-600 text-sm">
                {error?.response?.data?.message || error?.message || t("plans.error.tryAgain")}
              </p>
            </div>
          </div>
        )}

        {!isLoading && !isError && (
          <PlansTable
            plans={plans}
            onEdit={(plan) => setEditingPlan(plan)}
            onDelete={(plan) => setDeletingPlan(plan)}
          />
        )}

        {/* Modals */}
        <CreatePlanModal isOpen={showCreate} onClose={() => setShowCreate(false)} />

        <EditPlanModal
          plan={editingPlan}
          isOpen={!!editingPlan}
          onClose={() => setEditingPlan(null)}
        />

        <DeletePlanModal
          plan={deletingPlan}
          isOpen={!!deletingPlan}
          onClose={() => setDeletingPlan(null)}
          onConfirm={handleDeleteConfirm}
          isPending={deletePlanMutation.isPending}
        />
      </div>
    </AdminLayout>
  );
}

