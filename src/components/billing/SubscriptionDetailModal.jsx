"use client";
import { HiX, HiCheckCircle, HiXCircle, HiClock, HiExclamationCircle, HiCreditCard, HiChartBar, HiExternalLink, HiCurrencyDollar, HiRefresh } from "react-icons/hi";
import { useState, useEffect } from "react";
import { formatCurrency, formatDate, formatRelativeTime } from "@/data/billingData";
import { useTranslation } from "@/i18n/context";

/**
 * SubscriptionDetailModal - Modal for subscription management with tabs
 */
export default function SubscriptionDetailModal({ 
  subscription, 
  isOpen, 
  onClose, 
  onCancel,
  onRefund, 
  onAdjustPlan, 
  onRenewal,
  isNestedModalOpen = false 
}) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("overview");

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      const html = document.documentElement;
      const body = document.body;
      
      html.style.overflow = 'hidden';
      body.style.position = 'fixed';
      body.style.top = `-${scrollY}px`;
      body.style.width = '100%';
      body.style.overflow = 'hidden';
      
      return () => {
        html.style.overflow = '';
        body.style.position = '';
        body.style.top = '';
        body.style.width = '';
        body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  if (!isOpen || !subscription) return null;

  const getStatusBadge = (status) => {
    const configs = {
      active: {
        bg: "bg-green-50",
        text: "text-green-700",
        border: "border-green-200",
        icon: HiCheckCircle,
        label: "Active"
      },
      trial: {
        bg: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-200",
        icon: HiClock,
        label: "Trial"
      },
      past_due: {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
        icon: HiExclamationCircle,
        label: "Past Due"
      },
      canceled: {
        bg: "bg-gray-50",
        text: "text-gray-700",
        border: "border-gray-200",
        icon: HiXCircle,
        label: "Canceled"
      },
      unpaid: {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
        icon: HiXCircle,
        label: "Unpaid"
      }
    };

    const config = configs[status] || configs.active;
    const Icon = config.icon;

    return (
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold border ${config.bg} ${config.text} ${config.border}`}>
        <Icon className="w-4 h-4" />
        {config.label}
      </span>
    );
  };

  const getPlanBadge = (plan) => {
    const configs = {
      "starter-plan": { bg: "bg-blue-100", text: "text-blue-700", label: t("billing.plans.starterPlan") },
      "premium-plan": { bg: "bg-purple-100", text: "text-purple-700", label: t("billing.plans.premiumPlan") },
      // Legacy support
      basic: { bg: "bg-gray-100", text: "text-gray-700", label: t("billing.plans.basic") },
      pro: { bg: "bg-blue-100", text: "text-blue-700", label: t("billing.plans.pro") },
      enterprise: { bg: "bg-purple-100", text: "text-purple-700", label: t("billing.plans.enterprise") }
    };

    const config = configs[plan] || { bg: "bg-gray-100", text: "text-gray-700", label: plan || t("billing.plans.noPlan") };

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-[70] transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        } ${isNestedModalOpen ? "pointer-events-none" : ""}`}
        onClick={isNestedModalOpen ? undefined : onClose}
        style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%'
        }}
      >
        {/* Modal Container */}
        <div className="flex items-center justify-center p-4 w-full h-full">
          {/* Modal */}
          <div
            className={`bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[95vh] overflow-hidden transform transition-all duration-300 ${
              isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
            } ${isNestedModalOpen ? "opacity-60 pointer-events-none" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{subscription.userName}</h2>
                  <p className="text-sm text-gray-500">{subscription.userEmail}</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <HiX className="w-6 h-6" />
                </button>
              </div>

              {/* Status and Actions */}
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {getStatusBadge(subscription.status)}
                    {getPlanBadge(subscription.planId)}
                    <span className="text-sm text-gray-600">
                      {formatCurrency(subscription.price, subscription.currency)} / {subscription.billingPeriod}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {(subscription.status === "active" || subscription.status === "trial") && 
                     !subscription.cancelAtPeriodEnd && (
                      <button
                        onClick={() => onCancel && onCancel(subscription)}
                        className="px-4 py-2 text-sm font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        Cancel Subscription
                      </button>
                    )}
                    <button
                      onClick={() => onRefund && onRefund(subscription)}
                      className="px-4 py-2 text-sm font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                    >
                      Process Refund
                    </button>
                    <button
                      onClick={() => onAdjustPlan && onAdjustPlan(subscription)}
                      className="px-4 py-2 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                    >
                      Adjust Plan
                    </button>
                    {subscription.status === "active" && (
                      <button
                        onClick={() => onRenewal && onRenewal(subscription)}
                        className="px-4 py-2 text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                      >
                        <HiRefresh className="w-4 h-4 inline mr-1" />
                        Renewal
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Tabs */}
              <div className="flex border-b border-gray-200 px-6">
                <button
                  onClick={() => setActiveTab("overview")}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "overview"
                      ? "border-primary text-primary"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <HiCreditCard className="w-4 h-4 inline mr-2" />
                  {t("billing.subscriptionDetail.tabs.overview")}
                </button>
                <button
                  onClick={() => setActiveTab("payments")}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "payments"
                      ? "border-primary text-primary"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <HiCurrencyDollar className="w-4 h-4 inline mr-2" />
                  {t("billing.subscriptionDetail.tabs.payments")}
                </button>
                <button
                  onClick={() => setActiveTab("stripe")}
                  className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === "stripe"
                      ? "border-primary text-primary"
                      : "border-transparent text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <HiExternalLink className="w-4 h-4 inline mr-2" />
                  {t("billing.subscriptionDetail.tabs.stripe")}
                </button>
              </div>

              {/* Tab Content */}
              <div className="flex-1 overflow-y-auto scrollbar-hide p-6 min-h-0" style={{ height: 0 }}>
                {activeTab === "overview" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("billing.subscriptionDetail.overview.subscriptionInformation")}</h3>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{t("billing.subscriptionDetail.overview.plan")}</span>
                          <span className="text-sm font-medium text-gray-900">{subscription.planName}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{t("billing.subscriptionDetail.overview.billingPeriod")}</span>
                          <span className="text-sm font-medium text-gray-900 capitalize">{subscription.billingPeriod}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{t("billing.subscriptionDetail.overview.currentPeriodStart")}</span>
                          <span className="text-sm font-medium text-gray-900">
                            {formatDate(subscription.currentPeriodStart)}
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{t("billing.subscriptionDetail.overview.currentPeriodEnd")}</span>
                          <span className="text-sm font-medium text-gray-900">
                            {formatDate(subscription.currentPeriodEnd)}
                          </span>
                        </div>
                        {subscription.trialEnd && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">{t("billing.subscriptionDetail.overview.trialEnds")}</span>
                            <span className="text-sm font-medium text-gray-900">
                              {formatDate(subscription.trialEnd)}
                            </span>
                          </div>
                        )}
                        {subscription.cancelAtPeriodEnd && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">{t("billing.subscriptionDetail.overview.cancellation")}</span>
                            <span className="text-sm font-medium text-amber-600">
                              {t("billing.subscriptionDetail.overview.cancelsAtPeriodEnd")}
                            </span>
                          </div>
                        )}
                        {subscription.canceledAt && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">{t("billing.subscriptionDetail.overview.canceledAt")}</span>
                            <span className="text-sm font-medium text-gray-900">
                              {formatDate(subscription.canceledAt)}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {subscription.failedPayments > 0 && (
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <HiExclamationCircle className="w-5 h-5 text-red-600" />
                          <h3 className="text-sm font-semibold text-red-900">{t("billing.subscriptionDetail.overview.failedPayments")}</h3>
                        </div>
                        <p className="text-sm text-red-700">
                          {subscription.failedPayments} {subscription.failedPayments > 1 
                            ? t("billing.subscriptionDetail.overview.failedPaymentsPlural")
                            : t("billing.subscriptionDetail.overview.failedPayment")}
                          {subscription.lastFailedPaymentDate && (
                            <span className="ml-2">
                              {t("billing.subscriptionDetail.overview.last", { date: formatDate(subscription.lastFailedPaymentDate) })}
                            </span>
                          )}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === "payments" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("billing.subscriptionDetail.payments.paymentHistory")}</h3>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{t("billing.subscriptionDetail.payments.lastPayment")}</div>
                            <div className="text-xs text-gray-500">
                              {subscription.lastPaymentDate ? formatDate(subscription.lastPaymentDate) : t("billing.subscriptionDetail.payments.noPaymentsYet")}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-semibold text-gray-900">
                              {subscription.lastPaymentDate 
                                ? formatCurrency(subscription.lastPaymentAmount, subscription.currency)
                                : "N/A"}
                            </div>
                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-green-100 text-green-800">
                              {t("billing.subscriptionDetail.payments.paid")}
                            </span>
                          </div>
                        </div>
                        {subscription.failedPayments > 0 && (
                          <div className="flex justify-between items-center pt-3 border-t border-gray-200">
                            <div>
                              <div className="text-sm font-medium text-gray-900">{t("billing.subscriptionDetail.payments.failedPayment")}</div>
                              <div className="text-xs text-gray-500">
                                {subscription.lastFailedPaymentDate ? formatDate(subscription.lastFailedPaymentDate) : "N/A"}
                              </div>
                            </div>
                            <div className="text-right">
                              <div className="text-sm font-semibold text-gray-900">
                                {formatCurrency(subscription.price, subscription.currency)}
                              </div>
                              <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-100 text-red-800">
                                {t("billing.subscriptionDetail.payments.failed")}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("billing.subscriptionDetail.payments.addOnPurchases")}</h3>
                      {subscription.addOnPurchases && subscription.addOnPurchases.length > 0 ? (
                        <div className="space-y-3">
                          {subscription.addOnPurchases.map((addon, index) => (
                            <div key={index} className="bg-gray-50 rounded-lg p-4 flex items-center justify-between">
                              <div>
                                <div className="text-sm font-medium text-gray-900 capitalize">
                                  {addon.type.replace("_", " ")} - {addon.amount} credits
                                </div>
                                <div className="text-xs text-gray-500">
                                  {formatDate(addon.date)}
                                </div>
                              </div>
                              <div className="text-sm font-semibold text-gray-900">
                                {formatCurrency(addon.price, subscription.currency)}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="bg-gray-50 rounded-lg p-4 text-center text-sm text-gray-500">
                          {t("billing.subscriptionDetail.payments.noAddOnPurchases")}
                        </div>
                      )}
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("billing.subscriptionDetail.payments.upcomingPayments")}</h3>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="flex justify-between items-center">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{t("billing.subscriptionDetail.payments.nextPayment")}</div>
                            <div className="text-xs text-gray-500">
                              {subscription.nextPaymentDate ? formatDate(subscription.nextPaymentDate) : "N/A"}
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-semibold text-gray-900">
                              {formatCurrency(subscription.price, subscription.currency)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === "stripe" && (
                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("billing.subscriptionDetail.stripe.stripeInformation")}</h3>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        <div className="flex justify-between">
                          <span className="text-sm text-gray-600">{t("billing.subscriptionDetail.stripe.stripeCustomerId")}</span>
                          <span className="text-sm font-mono text-gray-900">{subscription.stripeCustomerId}</span>
                        </div>
                        {subscription.stripeSubscriptionId && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">{t("billing.subscriptionDetail.stripe.subscriptionId")}</span>
                            <span className="text-sm font-mono text-gray-900">{subscription.stripeSubscriptionId}</span>
                          </div>
                        )}
                        {subscription.stripePaymentIntentId && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">{t("billing.subscriptionDetail.stripe.paymentIntentId")}</span>
                            <span className="text-sm font-mono text-gray-900">{subscription.stripePaymentIntentId}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <div>
                      <a
                        href={`https://dashboard.stripe.com/customers/${subscription.stripeCustomerId}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                      >
                        {t("billing.subscriptionDetail.stripe.openInStripeDashboard")}
                        <HiExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}


