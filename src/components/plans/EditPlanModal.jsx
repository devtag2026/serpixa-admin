"use client";
import PlanFormModal from "./PlanFormModal";
import { useUpdatePlan } from "@/hooks/plan/usePlans";
import { useTranslation } from "@/i18n/context";

export default function EditPlanModal({ plan, isOpen, onClose }) {
  const { t } = useTranslation();
  const updatePlan = useUpdatePlan();

  const handleSubmit = (planData) => {
    if (!plan?._id && !plan?.id) return;
    const planId = plan._id || plan.id;
    updatePlan.mutate(
      { planId, planData },
      {
        onSuccess: () => {
          onClose?.();
        },
      }
    );
  };

  return (
    <PlanFormModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      isPending={updatePlan.isPending}
      title={t("plans.form.editPlan")}
      submitLabel={t("plans.form.saveChanges")}
      initialData={plan}
    />
  );
}

