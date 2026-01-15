"use client";
import { HiX, HiCheck } from "react-icons/hi";
import { useState, useEffect } from "react";
import { usePlans } from "@/hooks/subscription/useSubscriptions";
import { useTranslation } from "@/i18n/context";

/**
 * AdjustPlanModal - Modal for adjusting subscription plan
 */
export default function AdjustPlanModal({ subscription, isOpen, onClose, onSave, isPending = false }) {
  const { t } = useTranslation();
  const { data: plans = [], isLoading: isLoadingPlans } = usePlans('subscription');
  const [selectedPlanId, setSelectedPlanId] = useState(null);

  // Set initial selected plan when modal opens
  useEffect(() => {
    if (!isOpen) {
      // Reset when modal closes
      setSelectedPlanId(null);
      return;
    }
    
    // Set initial value when modal opens and plans are loaded
    if (plans.length > 0) {
      if (subscription?._raw?.plan_id?._id) {
        const currentPlanId = subscription._raw.plan_id._id;
        setSelectedPlanId(currentPlanId);
      } else {
        setSelectedPlanId(plans[0].id);
      }
    }
  }, [isOpen, subscription, plans]); // Reset when modal opens/closes

  if (!isOpen || !subscription) return null;

  // Format price from cents to dollars
  const formatPrice = (priceInCents, currency = 'USD') => {
    if (!priceInCents) return "Free";
    const price = (priceInCents / 100).toFixed(2);
    const currencySymbol = currency === "USD" ? "$" : currency;
    return `${currencySymbol}${price}`;
  };

  const handleSave = () => {
    if (!selectedPlanId) {
      return;
    }
    // Pass the MongoDB ObjectId, not the plan name string
    // Note: billingPeriod is not supported by change-plan endpoint, only plan change
    onSave(subscription.id, selectedPlanId, subscription.billingPeriod);
    // Don't close on save - let parent handle it after mutation succeeds
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-[80] flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal */}
        <div
          className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto scrollbar-hide"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-bold text-gray-900">{t("billing.adjustPlan.title")}</h2>
              <p className="text-sm text-gray-500 mt-1">{subscription.userName}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                {t("billing.adjustPlan.currentPlan", { plan: subscription.planName, period: subscription.billingPeriod })}
              </p>
            </div>

            {isLoadingPlans ? (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
                  <p className="text-gray-600">{t("billing.loading.plans")}</p>
                </div>
              </div>
            ) : plans.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-gray-500">{t("billing.adjustPlan.noPlansAvailable")}</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {plans.map((plan) => {
                  const isSelected = selectedPlanId === plan.id;
                  const currentPlanId = subscription?._raw?.plan_id?._id;
                  const isCurrentPlan = currentPlanId === plan.id;
                  
                  return (
                    <button
                      key={plan.id}
                      onClick={() => setSelectedPlanId(plan.id)}
                      className={`p-4 border-2 rounded-lg text-left transition-all ${
                        isSelected
                          ? "border-primary bg-primary/5"
                          : "border-gray-200 hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                        {isSelected && (
                          <HiCheck className="w-5 h-5 text-primary" />
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2">
                        {formatPrice(plan.price, plan.currency)}/{plan.billing_period === 'monthly' ? t("billing.adjustPlan.month") : plan.billing_period}
                      </p>
                      {plan.description && (
                        <p className="text-xs text-gray-500 mb-3">{plan.description}</p>
                      )}
                      {isCurrentPlan && (
                        <p className="text-xs text-primary font-medium mb-2">{t("billing.adjustPlan.currentPlanLabel")}</p>
                      )}
                      {plan.features && plan.features.length > 0 && (
                        <ul className="space-y-1">
                          {plan.features.map((feature, index) => (
                            <li key={index} className="text-xs text-gray-600 flex items-center gap-1">
                              <HiCheck className="w-3 h-3 text-green-600" />
                              {feature}
                            </li>
                          ))}
                        </ul>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              {t("billing.adjustPlan.cancel")}
            </button>
            <button
              onClick={handleSave}
              disabled={isPending || isLoadingPlans || !selectedPlanId || selectedPlanId === subscription?._raw?.plan_id?._id}
              className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isPending ? (
                <>
                  <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {t("billing.adjustPlan.updating")}
                </>
              ) : (
                t("billing.adjustPlan.updatePlan")
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}


