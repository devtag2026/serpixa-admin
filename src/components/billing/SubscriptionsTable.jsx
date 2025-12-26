"use client";
import { HiDotsVertical, HiCheckCircle, HiXCircle, HiClock, HiExclamationCircle, HiCurrencyDollar } from "react-icons/hi";
import { formatCurrency, formatDate, formatRelativeTime } from "@/data/billingData";

/**
 * SubscriptionsTable - Main table component displaying subscriptions
 */
export default function SubscriptionsTable({ subscriptions, onSubscriptionClick, onActionClick }) {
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
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.bg} ${config.text} ${config.border}`}>
        <Icon className="w-3 h-3" />
        {config.label}
      </span>
    );
  };

  const getPlanBadge = (plan) => {
    const configs = {
      basic: { bg: "bg-gray-100", text: "text-gray-700", label: "Basic" },
      pro: { bg: "bg-blue-100", text: "text-blue-700", label: "Pro" },
      enterprise: { bg: "bg-purple-100", text: "text-purple-700", label: "Enterprise" }
    };

    const config = configs[plan] || configs.basic;

    return (
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getBillingPeriodBadge = (period) => {
    const configs = {
      monthly: { label: "Monthly", color: "text-blue-600" },
      yearly: { label: "Yearly", color: "text-green-600" },
      one_time: { label: "One Time", color: "text-gray-600" }
    };

    const config = configs[period] || configs.monthly;

    return (
      <span className={`text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Plan
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Next Payment
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Revenue
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {subscriptions.map((subscription) => (
              <tr
                key={subscription.id}
                className="hover:bg-gray-50/50 transition-colors cursor-pointer"
                onClick={() => onSubscriptionClick(subscription)}
              >
                {/* User */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{subscription.userName}</div>
                    <div className="text-sm text-gray-500">{subscription.userEmail}</div>
                  </div>
                </td>

                {/* Plan */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-2">
                    {getPlanBadge(subscription.planId)}
                    {getBillingPeriodBadge(subscription.billingPeriod)}
                  </div>
                </td>

                {/* Status */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onActionClick(subscription, "status");
                    }}
                  >
                    {getStatusBadge(subscription.status)}
                  </button>
                </td>

                {/* Amount */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">
                    {formatCurrency(subscription.price, subscription.currency)}
                  </div>
                </td>

                {/* Next Payment */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">
                    {subscription.nextPaymentDate 
                      ? formatDate(subscription.nextPaymentDate)
                      : "N/A"}
                  </div>
                  {subscription.trialEnd && subscription.status === "trial" && (
                    <div className="text-xs text-amber-600">
                      Trial ends: {formatDate(subscription.trialEnd)}
                    </div>
                  )}
                </td>

                {/* Revenue */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-1">
                    <HiCurrencyDollar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-semibold text-gray-900">
                      {formatCurrency(subscription.totalRevenue, subscription.currency)}
                    </span>
                  </div>
                  {subscription.failedPayments > 0 && (
                    <div className="text-xs text-red-600">
                      {subscription.failedPayments} failed
                    </div>
                  )}
                </td>

                {/* Actions */}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onActionClick(subscription, "menu");
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
                  >
                    <HiDotsVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {subscriptions.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">No subscriptions found</p>
        </div>
      )}
    </div>
  );
}


