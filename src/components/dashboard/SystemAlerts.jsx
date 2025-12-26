"use client";
import { 
  HiCheckCircle, 
  HiXCircle,
  HiClock,
  HiExclamationCircle
} from "react-icons/hi";

/**
 * SystemAlerts - System health status indicators
 * Features:
 * - DataForSEO API status
 * - Claude AI API status
 * - Stripe Webhooks status
 * - Email / Notification service status
 * (Alerts shown only if something is wrong)
 */
export default function SystemAlerts({ data }) {
  // Default dummy data
  const defaultData = [
    {
      name: "DataForSEO API",
      status: "operational", // operational, degraded, down
      lastChecked: new Date(Date.now() - 2 * 60 * 1000), // 2 minutes ago
      responseTime: 145 // ms
    },
    {
      name: "Claude AI API",
      status: "operational",
      lastChecked: new Date(Date.now() - 1 * 60 * 1000), // 1 minute ago
      responseTime: 320 // ms
    },
    {
      name: "Stripe Webhooks",
      status: "operational",
      lastChecked: new Date(Date.now() - 30 * 1000), // 30 seconds ago
      responseTime: 89 // ms
    },
    {
      name: "Email Service",
      status: "degraded", // Example: one service with issues
      lastChecked: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
      responseTime: 1200 // ms (slow)
    }
  ];

  const alertsData = data || defaultData;

  const getStatusConfig = (status) => {
    switch (status) {
      case "operational":
        return {
          icon: HiCheckCircle,
          iconColor: "text-green-600",
          bgColor: "bg-green-50",
          borderColor: "border-green-200",
          label: "Operational",
          labelColor: "text-green-700"
        };
      case "degraded":
        return {
          icon: HiExclamationCircle,
          iconColor: "text-amber-600",
          bgColor: "bg-amber-50",
          borderColor: "border-amber-200",
          label: "Degraded",
          labelColor: "text-amber-700"
        };
      case "down":
        return {
          icon: HiXCircle,
          iconColor: "text-red-600",
          bgColor: "bg-red-50",
          borderColor: "border-red-200",
          label: "Down",
          labelColor: "text-red-700"
        };
      default:
        return {
          icon: HiClock,
          iconColor: "text-gray-600",
          bgColor: "bg-gray-50",
          borderColor: "border-gray-200",
          label: "Unknown",
          labelColor: "text-gray-700"
        };
    }
  };

  const formatTime = (timestamp) => {
    try {
      const now = new Date();
      const time = new Date(timestamp);
      const diffInSeconds = Math.floor((now - time) / 1000);
      
      if (diffInSeconds < 60) {
        return `${diffInSeconds}s ago`;
      } else if (diffInSeconds < 3600) {
        const minutes = Math.floor(diffInSeconds / 60);
        return `${minutes}m ago`;
      } else {
        const hours = Math.floor(diffInSeconds / 3600);
        return `${hours}h ago`;
      }
    } catch (error) {
      return "unknown";
    }
  };

  // Show all services, but count alerts
  const hasAlerts = alertsData.some(item => item.status !== "operational");
  const alertCount = alertsData.filter(item => item.status !== "operational").length;
  const displayItems = alertsData; // Always show all services

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">System Alerts</h3>
          <p className="text-sm text-gray-600">
            {hasAlerts 
              ? `${alertCount} service${alertCount > 1 ? "s" : ""} need attention`
              : "All systems operational"
            }
          </p>
        </div>
      </div>

      <div className={`space-y-3 ${displayItems.length > 3 ? 'max-h-[240px] overflow-y-auto scrollbar-hide' : ''}`}>
        {displayItems.map((item, index) => {
          const statusConfig = getStatusConfig(item.status);
          const Icon = statusConfig.icon;
          
          return (
            <div
              key={index}
              className={`flex items-center justify-between p-3 rounded-lg border ${statusConfig.borderColor} ${statusConfig.bgColor} bg-white/50 backdrop-blur-sm transition-all hover:shadow-sm`}
            >
              {/* Left side - Icon and Name */}
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${statusConfig.bgColor}`}>
                  <Icon className={`w-4 h-4 ${statusConfig.iconColor}`} />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">{item.name}</p>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className={`text-xs font-medium ${statusConfig.labelColor}`}>
                      {statusConfig.label}
                    </span>
                    <span className="text-xs text-gray-500">
                      • {formatTime(item.lastChecked)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right side - Response Time */}
              <div className="text-right">
                <p className={`text-xs font-medium ${
                  item.responseTime > 1000 
                    ? "text-red-600" 
                    : item.responseTime > 500 
                    ? "text-amber-600" 
                    : "text-gray-600"
                }`}>
                  {item.responseTime}ms
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

