"use client";
import { 
  HiCheckCircle, 
  HiClock, 
  HiExclamationCircle,
  HiTrendingUp,
  HiTrendingDown
} from "react-icons/hi";

/**
 * SubscriptionHealth - Compact status panel showing subscription health metrics
 * Features:
 * - Active Plans count
 * - Trials Ending Soon count
 * - Past-Due / Failed Subscriptions count
 */
export default function SubscriptionHealth({ data }) {
  // Default dummy data
  const defaultData = {
    activePlans: {
      count: 8742,
      change: 8.2,
      trend: "up"
    },
    trialsEndingSoon: {
      count: 23,
      change: -5.3,
      trend: "down"
    },
    pastDueFailed: {
      count: 45,
      change: 12.5,
      trend: "up"
    }
  };

  const healthData = data || defaultData;

  const healthItems = [
    {
      label: "Active Plans",
      count: healthData.activePlans.count.toLocaleString(),
      change: healthData.activePlans.change,
      trend: healthData.activePlans.trend,
      icon: HiCheckCircle,
      iconColor: "text-green-600",
      bgColor: "bg-green-50",
      borderColor: "border-green-200",
      description: "Currently active subscriptions"
    },
    {
      label: "Trials Ending Soon",
      count: healthData.trialsEndingSoon.count.toLocaleString(),
      change: healthData.trialsEndingSoon.change,
      trend: healthData.trialsEndingSoon.trend,
      icon: HiClock,
      iconColor: "text-amber-600",
      bgColor: "bg-amber-50",
      borderColor: "border-amber-200",
      description: "Trials expiring in next 7 days"
    },
    {
      label: "Past-Due / Failed",
      count: healthData.pastDueFailed.count.toLocaleString(),
      change: healthData.pastDueFailed.change,
      trend: healthData.pastDueFailed.trend,
      icon: HiExclamationCircle,
      iconColor: "text-red-600",
      bgColor: "bg-red-50",
      borderColor: "border-red-200",
      description: "Requires attention"
    }
  ];

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Subscription Health</h3>
          <p className="text-sm text-gray-600">Real-time subscription status overview</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {healthItems.map((item, index) => {
          const Icon = item.icon;
          const isPositiveTrend = item.trend === "up" && item.label === "Active Plans";
          const isNegativeTrend = item.trend === "down" || (item.trend === "up" && item.label !== "Active Plans");
          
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
                
                {/* Trend Indicator */}
                <div className="flex items-center gap-1">
                  {item.trend === "up" ? (
                    <HiTrendingUp className={`w-4 h-4 ${isPositiveTrend ? "text-green-600" : "text-red-600"}`} />
                  ) : (
                    <HiTrendingDown className="w-4 h-4 text-green-600" />
                  )}
                  <span
                    className={`text-xs font-semibold ${
                      isPositiveTrend
                        ? "text-green-600"
                        : isNegativeTrend
                        ? "text-red-600"
                        : "text-gray-600"
                    }`}
                  >
                    {Math.abs(item.change)}%
                  </span>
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

