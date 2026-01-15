"use client";
import PlanFormModal from "./PlanFormModal";
import { useCreatePlan } from "@/hooks/plan/usePlans";
import { useTranslation } from "@/i18n/context";

export default function CreatePlanModal({ isOpen, onClose }) {
  const { t } = useTranslation();
  const createPlan = useCreatePlan();

  const handleSubmit = (planData) => {
    createPlan.mutate(planData, {
      onSuccess: () => {
        onClose?.();
      },
    });
  };

  return (
    <PlanFormModal
      isOpen={isOpen}
      onClose={onClose}
      onSubmit={handleSubmit}
      isPending={createPlan.isPending}
      title={t("plans.form.createPlan")}
      submitLabel={t("plans.form.createPlan")}
    />
  );
}

