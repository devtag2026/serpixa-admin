"use client";
import { 
  HiCheckCircle, 
  // HiClock, 
  // HiExclamationCircle,
  // HiTrendingUp,
  // HiTrendingDown
} from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

/**
 * SubscriptionHealth - Compact status panel showing subscription health metrics
 * Features:
 * - Active Plans count (implemented with real data)
 * - Trials Ending Soon count (commented out - needs backend support)
 * - Past-Due / Failed Subscriptions count (commented out - needs backend support)
 */
export default function SubscriptionHealth({ activePlansCount }) {
  const { t } = useTranslation();
  
  const healthItems = [
    {
      label: t("dashboard.subscriptionHealth.activePlans"),
      count: activePlansCount?.toLocaleString() || "0",
      icon: HiCheckCircle,
      iconColor: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      description: t("dashboard.subscriptionHealth.activePlansDescription")
    },
    // {
    //   label: "Trials Ending Soon",
    //   count: healthData.trialsEndingSoon.count.toLocaleString(),
    //   change: healthData.trialsEndingSoon.change,
    //   trend: healthData.trialsEndingSoon.trend,
    //   icon: HiClock,
    //   iconColor: "text-amber-600",
    //   bgColor: "bg-amber-50",
    //   borderColor: "border-amber-200",
    //   description: "Trials expiring in next 7 days"
    // },
    // {
    //   label: "Past-Due / Failed",
    //   count: healthData.pastDueFailed.count.toLocaleString(),
    //   change: healthData.pastDueFailed.change,
    //   trend: healthData.pastDueFailed.trend,
    //   icon: HiExclamationCircle,
    //   iconColor: "text-red-600",
    //   bgColor: "bg-red-50",
    //   borderColor: "border-red-200",
    //   description: "Requires attention"
    // }
  ];

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{t("dashboard.subscriptionHealth.title")}</h3>
          <p className="text-sm text-gray-600">{t("dashboard.subscriptionHealth.subtitle")}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {healthItems.map((item, index) => {
          const Icon = item.icon;
          
          return (
            <div
              key={index}
              className={`relative p-4 rounded-lg border ${item.borderColor} ${item.bgColor} bg-white/50 backdrop-blur-sm transition-all hover:shadow-md`}
            >
              {/* Icon */}
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg ${item.bgColor}`}>
                  <Icon className={`w-5 h-5 ${item.iconColor}`} />
                </div>
              </div>

              {/* Count */}
              <div className="mb-1">
                <p className="text-2xl font-bold text-gray-900">{item.count}</p>
              </div>

              {/* Label */}
              <p className="text-sm font-medium text-gray-700 mb-1">{item.label}</p>
              
              {/* Description */}
              <p className="text-xs text-gray-500">{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

