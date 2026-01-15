"use client";
import { 
  HiDocumentSearch,
  HiArrowUp,
  HiArrowDown,
  HiSparkles,
  HiCreditCard,
  HiXCircle,
  HiClock,
  HiUserCircle,
  HiShieldCheck,
  HiShieldExclamation,
  HiLogin,
  HiLogout,
  HiKey
} from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

/**
 * RecentActivityFeed - Displays last 10-15 recent activity events
 * Event types from backend:
 * - audit_seo_created, audit_geo_created, audit_gbp_created
 * - subscription_created, subscription_cancelled, subscription_upgraded
 * - ai_generation
 * - credits_adjusted, credits_purchased
 * - account_suspended, account_reactivated
 * - login, logout, password_change, profile_update
 */
export default function RecentActivityFeed({ data, isLoading = false }) {
  const { t } = useTranslation();
  
  // Map backend action types to display config
  const getActivityConfig = (action) => {
    const configs = {
      audit_seo_created: {
        icon: HiDocumentSearch,
        iconColor: "text-blue-600",
        bgColor: "bg-blue-50",
        label: t("dashboard.recentActivity.actions.ranSeoAudit")
      },
      audit_geo_created: {
        icon: HiDocumentSearch,
        iconColor: "text-teal-600",
        bgColor: "bg-teal-50",
        label: t("dashboard.recentActivity.actions.ranGeoAudit")
      },
      audit_gbp_created: {
        icon: HiDocumentSearch,
        iconColor: "text-cyan-600",
        bgColor: "bg-cyan-50",
        label: t("dashboard.recentActivity.actions.ranGbpAudit")
      },
      subscription_created: {
        icon: HiArrowUp,
        iconColor: "text-green-600",
        bgColor: "bg-green-50",
        label: t("dashboard.recentActivity.actions.subscribedToPlan")
      },
      subscription_upgraded: {
        icon: HiArrowUp,
        iconColor: "text-green-600",
        bgColor: "bg-green-50",
        label: t("dashboard.recentActivity.actions.upgradedSubscription")
      },
      subscription_cancelled: {
        icon: HiArrowDown,
        iconColor: "text-orange-600",
        bgColor: "bg-orange-50",
        label: t("dashboard.recentActivity.actions.cancelledSubscription")
      },
      ai_generation: {
        icon: HiSparkles,
        iconColor: "text-purple-600",
        bgColor: "bg-purple-50",
        label: t("dashboard.recentActivity.actions.generatedAiContent")
      },
      credits_adjusted: {
        icon: HiCreditCard,
        iconColor: "text-indigo-600",
        bgColor: "bg-indigo-50",
        label: t("dashboard.recentActivity.actions.hadCreditsAdjusted")
      },
      credits_purchased: {
        icon: HiCreditCard,
        iconColor: "text-emerald-600",
        bgColor: "bg-emerald-50",
        label: t("dashboard.recentActivity.actions.purchasedCredits")
      },
      account_suspended: {
        icon: HiShieldExclamation,
        iconColor: "text-red-600",
        bgColor: "bg-red-50",
        label: t("dashboard.recentActivity.actions.accountSuspended")
      },
      account_reactivated: {
        icon: HiShieldCheck,
        iconColor: "text-green-600",
        bgColor: "bg-green-50",
        label: t("dashboard.recentActivity.actions.accountReactivated")
      },
      login: {
        icon: HiLogin,
        iconColor: "text-gray-600",
        bgColor: "bg-gray-50",
        label: t("dashboard.recentActivity.actions.loggedIn")
      },
      logout: {
        icon: HiLogout,
        iconColor: "text-gray-600",
        bgColor: "bg-gray-50",
        label: t("dashboard.recentActivity.actions.loggedOut")
      },
      password_change: {
        icon: HiKey,
        iconColor: "text-amber-600",
        bgColor: "bg-amber-50",
        label: t("dashboard.recentActivity.actions.changedPassword")
      },
      profile_update: {
        icon: HiUserCircle,
        iconColor: "text-blue-600",
        bgColor: "bg-blue-50",
        label: t("dashboard.recentActivity.actions.updatedProfile")
      }
    };

    return configs[action] || {
      icon: HiDocumentSearch,
      iconColor: "text-gray-600",
      bgColor: "bg-gray-50",
      label: t("dashboard.recentActivity.actions.performedAction")
    };
  };

  // Transform API data to component format
  const transformActivity = (apiActivity) => {
    const config = getActivityConfig(apiActivity.action);
    return {
      id: apiActivity.id,
      user: apiActivity.userEmail,
      userName: apiActivity.userName,
      actionLabel: config.label,
      performedBy: apiActivity.performedBy,
      timestamp: apiActivity.timestamp,
      icon: config.icon,
      iconColor: config.iconColor,
      bgColor: config.bgColor,
      details: apiActivity.details
    };
  };

  // Transform data if it's from API (has 'action' field instead of 'icon')
  const activities = data 
    ? data.map(transformActivity)
    : [];

  const formatTime = (timestamp) => {
    try {
      const now = new Date();
      const time = new Date(timestamp);
      const diffInSeconds = Math.floor((now - time) / 1000);
      
      if (diffInSeconds < 60) {
        return t("dashboard.recentActivity.time.justNow");
      } else if (diffInSeconds < 3600) {
        const minutes = Math.floor(diffInSeconds / 60);
        const plural = minutes > 1 ? "s" : "";
        return t("dashboard.recentActivity.time.minutesAgo", { 
          minutes, 
          plural 
        }).replace("{plural}", plural);
      } else if (diffInSeconds < 86400) {
        const hours = Math.floor(diffInSeconds / 3600);
        const plural = hours > 1 ? "s" : "";
        return t("dashboard.recentActivity.time.hoursAgo", { 
          hours, 
          plural 
        }).replace("{plural}", plural);
      } else {
        const days = Math.floor(diffInSeconds / 86400);
        const plural = days > 1 ? "s" : "";
        return t("dashboard.recentActivity.time.daysAgo", { 
          days, 
          plural 
        }).replace("{plural}", plural);
      }
    } catch (error) {
      return t("dashboard.recentActivity.time.justNow");
    }
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{t("dashboard.recentActivity.title")}</h3>
            <p className="text-sm text-gray-600">{t("dashboard.recentActivity.loading")}</p>
          </div>
        </div>
        <div className="space-y-3">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-lg bg-white/50 animate-pulse">
              <div className="flex-shrink-0 w-10 h-10 bg-gray-200 rounded-lg"></div>
              <div className="flex-1">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/4"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Empty state
  if (!activities || activities.length === 0) {
    return (
      <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{t("dashboard.recentActivity.title")}</h3>
            <p className="text-sm text-gray-600">{t("dashboard.recentActivity.noActivity")}</p>
          </div>
        </div>
        <div className="text-center py-8 text-gray-500">
          <HiClock className="w-12 h-12 mx-auto mb-3 text-gray-300" />
          <p className="text-sm">{t("dashboard.recentActivity.noActivityRecorded")}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{t("dashboard.recentActivity.title")}</h3>
          <p className="text-sm text-gray-600">{t("dashboard.recentActivity.subtitle", { count: activities.length })}</p>
        </div>
      </div>

      <div className="space-y-3 max-h-[300px] overflow-y-auto scrollbar-hide">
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
                      <span className="text-gray-800">{activity.actionLabel}</span>
                    </p>
                    {activity.performedBy && (
                      <p className="text-xs text-gray-500 mt-0.5">
                        {t("dashboard.recentActivity.actions.byAdmin", { admin: activity.performedBy })}
                      </p>
                    )}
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

