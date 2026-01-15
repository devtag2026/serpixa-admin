"use client";
import { HiExclamationCircle } from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

export default function DeletePlanModal({ plan, isOpen, onClose, onConfirm, isPending = false }) {
  const { t } = useTranslation();
  
  if (!isOpen || !plan) return null;

  return (
    <div className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 p-4">
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-md w-full overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 flex items-start gap-4">
          <div className="p-3 bg-red-50 rounded-full">
            <HiExclamationCircle className="w-6 h-6 text-red-600" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{t("plans.delete.title")}</h3>
            <p className="text-sm text-gray-600 mt-1">
              {t("plans.delete.message", { name: plan.name })}
            </p>
          </div>
        </div>
        <div className="px-6 pb-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            {t("plans.delete.cancel")}
          </button>
          <button
            onClick={onConfirm}
            disabled={isPending}
            className="px-4 py-2 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isPending ? t("plans.delete.deleting") : t("plans.delete.deletePermanently")}
          </button>
        </div>
      </div>
    </div>
  );
}

