"use client";
import { useState } from "react";
import { HiX, HiExclamationCircle } from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

/**
 * CancelSubscriptionModal - Modal for canceling a subscription
 * Allows choosing between cancel at period end or immediate cancellation
 */
export default function CancelSubscriptionModal({ 
  isOpen, 
  onClose, 
  subscription, 
  onConfirm, 
  isPending = false 
}) {
  const { t } = useTranslation();
  const [cancelType, setCancelType] = useState("period_end"); // "period_end" or "immediate"

  if (!isOpen || !subscription) return null;

  const handleConfirm = () => {
    const immediate = cancelType === "immediate";
    onConfirm(subscription.id, immediate);
  };

  const handleClose = () => {
    setCancelType("period_end");
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-[80] flex items-center justify-center p-4"
        onClick={handleClose}
      >
        {/* Modal */}
        <div
          className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto scrollbar-hide"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-red-100/50">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                <HiExclamationCircle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{t("billing.cancelSubscription.title")}</h2>
                <p className="text-sm text-gray-600 mt-1">{subscription?.userName || subscription?.userEmail}</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white/80 rounded-lg transition-colors"
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-6">
              <p className="text-sm text-gray-600 mb-4">
                {t("billing.cancelSubscription.confirmMessage", { name: subscription?.userName || subscription?.userEmail })}
              </p>

              {/* Cancel Options */}
              <div className="space-y-3">
                {/* Cancel at Period End */}
                <label
                  className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    cancelType === "period_end"
                      ? "border-primary bg-primary/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="cancelType"
                    value="period_end"
                    checked={cancelType === "period_end"}
                    onChange={(e) => setCancelType(e.target.value)}
                    className="mt-1 w-4 h-4 text-primary focus:ring-primary focus:ring-2"
                    disabled={isPending}
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 mb-1">{t("billing.cancelSubscription.cancelAtPeriodEnd")}</div>
                    <div className="text-sm text-gray-600">
                      {t("billing.cancelSubscription.cancelAtPeriodEndDescription", { 
                        date: subscription?.currentPeriodEnd 
                          ? new Date(subscription.currentPeriodEnd).toLocaleDateString()
                          : "period end"
                      })}
                    </div>
                  </div>
                </label>

                {/* Cancel Immediately */}
                <label
                  className={`flex items-start gap-4 p-4 border-2 rounded-lg cursor-pointer transition-all ${
                    cancelType === "immediate"
                      ? "border-red-500 bg-red-50"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <input
                    type="radio"
                    name="cancelType"
                    value="immediate"
                    checked={cancelType === "immediate"}
                    onChange={(e) => setCancelType(e.target.value)}
                    className="mt-1 w-4 h-4 text-red-600 focus:ring-red-500 focus:ring-2"
                    disabled={isPending}
                  />
                  <div className="flex-1">
                    <div className="font-semibold text-gray-900 mb-1">{t("billing.cancelSubscription.cancelImmediately")}</div>
                    <div className="text-sm text-gray-600">
                      {t("billing.cancelSubscription.cancelImmediatelyDescription")}
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Warning Box */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start gap-2">
                <HiExclamationCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-amber-800">
                  <strong>{t("billing.cancelSubscription.note")}</strong> {cancelType === "period_end" 
                    ? t("billing.cancelSubscription.notePeriodEnd")
                    : t("billing.cancelSubscription.noteImmediate")}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50/50">
            <button
              type="button"
              onClick={handleClose}
              disabled={isPending}
              className="px-6 py-2.5 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 rounded-lg transition-all disabled:opacity-50"
            >
              {t("billing.cancelSubscription.cancel")}
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isPending}
              className={`px-6 py-2.5 text-sm font-semibold text-white rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 ${
                cancelType === "immediate"
                  ? "bg-red-600 hover:bg-red-700"
                  : "bg-primary hover:bg-primary/90"
              }`}
            >
              {isPending ? (
                <>
                  <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {t("billing.cancelSubscription.cancelling")}
                </>
              ) : (
                cancelType === "immediate" ? t("billing.cancelSubscription.cancelImmediatelyButton") : t("billing.cancelSubscription.cancelAtPeriodEndButton")
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

