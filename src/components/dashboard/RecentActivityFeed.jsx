"use client";
import { 
  HiDocumentSearch,
  HiArrowUp,
  HiArrowDown,
  HiSparkles,
  HiCreditCard,
  HiXCircle,
  HiClock
} from "react-icons/hi";
// Simple time formatter (no external dependency)

/**
 * RecentActivityFeed - Displays last 10-15 recent activity events
 * Event types:
 * - User ran an audit
 * - User upgraded/downgraded plan
 * - AI content generated
 * - Admin adjusted credits
 * - Failed payment event
 */
export default function RecentActivityFeed({ data }) {
  // Default dummy data
  const defaultData = [
    {
      id: 1,
      type: "audit",
      user: "john.doe@example.com",
      action: "ran SEO audit",
      timestamp: new Date(Date.now() - 5 * 60 * 1000), // 5 minutes ago
      icon: HiDocumentSearch,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      id: 2,
      type: "upgrade",
      user: "sarah.smith@example.com",
      action: "upgraded to Pro plan",
      timestamp: new Date(Date.now() - 15 * 60 * 1000), // 15 minutes ago
      icon: HiArrowUp,
      iconColor: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      id: 3,
      type: "ai_generation",
      user: "mike.johnson@example.com",
      action: "generated AI content",
      timestamp: new Date(Date.now() - 32 * 60 * 1000), // 32 minutes ago
      icon: HiSparkles,
      iconColor: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      id: 4,
      type: "credits_adjusted",
      user: "admin",
      action: "adjusted credits for emily.brown@example.com",
      timestamp: new Date(Date.now() - 45 * 60 * 1000), // 45 minutes ago
      icon: HiCreditCard,
      iconColor: "text-indigo-600",
      bgColor: "bg-indigo-50"
    },
    {
      id: 5,
      type: "payment_failed",
      user: "david.wilson@example.com",
      action: "payment failed",
      timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000), // 1 hour ago
      icon: HiXCircle,
      iconColor: "text-red-600",
      bgColor: "bg-red-50"
    },
    {
      id: 6,
      type: "audit",
      user: "lisa.anderson@example.com",
      action: "ran GEO audit",
      timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000), // 1.5 hours ago
      icon: HiDocumentSearch,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      id: 7,
      type: "downgrade",
      user: "robert.taylor@example.com",
      action: "downgraded to Basic plan",
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
      icon: HiArrowDown,
      iconColor: "text-orange-600",
      bgColor: "bg-orange-50"
    },
    {
      id: 8,
      type: "ai_generation",
      user: "jennifer.martinez@example.com",
      action: "generated AI content",
      timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000), // 2.5 hours ago
      icon: HiSparkles,
      iconColor: "text-purple-600",
      bgColor: "bg-purple-50"
    },
    {
      id: 9,
      type: "audit",
      user: "william.thomas@example.com",
      action: "ran GBP audit",
      timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000), // 3 hours ago
      icon: HiDocumentSearch,
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50"
    },
    {
      id: 10,
      type: "credits_adjusted",
      user: "admin",
      action: "adjusted credits for amanda.garcia@example.com",
      timestamp: new Date(Date.now() - 3.5 * 60 * 60 * 1000), // 3.5 hours ago
      icon: HiCreditCard,
      iconColor: "text-indigo-600",
      bgColor: "bg-indigo-50"
    },
    {
      id: 11,
      type: "upgrade",
      user: "christopher.lee@example.com",
      action: "upgraded to Enterprise plan",
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
      icon: HiArrowUp,
      iconColor: "text-green-600",
      bgColor: "bg-green-50"
    },
    {
      id: 12,
      type: "payment_failed",
      user: "jessica.white@example.com",
      action: "payment failed",
      timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000), // 5 hours ago
      icon: HiXCircle,
      iconColor: "text-red-600",
      bgColor: "bg-red-50"
    }
  ];

  const activities = data || defaultData;

  const formatTime = (timestamp) => {
    try {
      const now = new Date();
      const time = new Date(timestamp);
      const diffInSeconds = Math.floor((now - time) / 1000);
      
      if (diffInSeconds < 60) {
        return "just now";
      } else if (diffInSeconds < 3600) {
        const minutes = Math.floor(diffInSeconds / 60);
        return `${minutes} minute${minutes > 1 ? "s" : ""} ago`;
      } else if (diffInSeconds < 86400) {
        const hours = Math.floor(diffInSeconds / 3600);
        return `${hours} hour${hours > 1 ? "s" : ""} ago`;
      } else {
        const days = Math.floor(diffInSeconds / 86400);
        return `${days} day${days > 1 ? "s" : ""} ago`;
      }
    } catch (error) {
      return "just now";
    }
  };

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Recent Activity Feed</h3>
          <p className="text-sm text-gray-600">Last {activities.length} events</p>
        </div>
      </div>

      <div className="space-y-3 max-h-[557px] overflow-y-auto scrollbar-hide">
        {activities.map((activity) => {
          const Icon = activity.icon;
          
          return (
            <div
              key={activity.id}
              className="flex items-start gap-3 p-3 rounded-lg bg-white/50 hover:bg-white/70 transition-colors group"
            >
              {/* Icon */}
              <div className={`flex-shrink-0 p-2 rounded-lg ${activity.bgColor}`}>
                <Icon className={`w-4 h-4 ${activity.iconColor}`} />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-900 group-hover:text-gray-950">
                      <span className="text-gray-600">{activity.user}</span>{" "}
                      <span className="text-gray-800">{activity.action}</span>
                    </p>
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-500 flex-shrink-0">
                    <HiClock className="w-3 h-3" />
                    <span>{formatTime(activity.timestamp)}</span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

