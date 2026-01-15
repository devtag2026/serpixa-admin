"use client";
import { HiX, HiCheckCircle, HiXCircle, HiClock, HiCreditCard, HiChartBar, HiExternalLink, HiClipboardList } from "react-icons/hi";
import { useState, useEffect } from "react";
import { formatRelativeTime } from "@/data/usersData";
import { LineChart, Line, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";
import ActivityLogs from "./ActivityLogs";
import { useUserActivityLogs } from "@/hooks/user/useUsers";
import { useTranslation } from "@/i18n/context";

/**
 * UserDetailModal - Modal for user management with tabs
 */
export default function UserDetailModal({ user, isOpen, onClose, onAdjustCredits, onChangePlan, onSuspend, onReactivate, isNestedModalOpen = false, isLoading = false }) {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState("overview");
  const [activityPage, setActivityPage] = useState(1);
  
  // Reset activity page when user changes or tab changes
  useEffect(() => {
    if (user?.id) {
      setActivityPage(1);
    }
  }, [user?.id]);
  
  // Fetch activity logs when Activity tab is active
  const {
    data: activityData,
    isLoading: activityLogsLoading,
  } = useUserActivityLogs(user?.id, {
    page: activityPage,
    limit: 20,
  });

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      // Save current scroll position
      const scrollY = window.scrollY;
      const html = document.documentElement;
      const body = document.body;
      
      // Lock scroll on both html and body
      html.style.overflow = 'hidden';
      body.style.position = 'fixed';
      body.style.top = `-${scrollY}px`;
      body.style.width = '100%';
      body.style.overflow = 'hidden';
      
      return () => {
        // Restore scroll position when modal closes
        html.style.overflow = '';
        body.style.position = '';
        body.style.top = '';
        body.style.width = '';
        body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Show loading state
  if (isLoading) {
    return (
      <>
        {/* Backdrop */}
        <div className="fixed inset-0 bg-black/50 z-[90] flex items-center justify-center">
          {/* Modal */}
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
            <div className="p-12 flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
                <p className="text-gray-600">{t("users.userDetail.loading")}</p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  if (!user) return null;

  const getStatusBadge = (status) => {
    const configs = {
      active: {
        bg: "bg-green-50",
        text: "text-green-700",
        border: "border-green-200",
        icon: HiCheckCircle,
        label: t("users.status.active")
      },
      suspended: {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
        icon: HiXCircle,
        label: t("users.status.suspended")
      },
      trial: {
        bg: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-200",
        icon: HiClock,
        label: t("users.status.trial")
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

  const getPlanBadge = (planName, planId) => {
    // Use planId for matching, but display planName
    const configs = {
      "starter-plan": { bg: "bg-blue-100", text: "text-blue-700", label: t("users.plans.starterPlan") },
      "premium-plan": { bg: "bg-purple-100", text: "text-purple-700", label: t("users.plans.premiumPlan") },
      // Legacy support
      basic: { bg: "bg-gray-100", text: "text-gray-700", label: t("users.plans.basic") },
      pro: { bg: "bg-blue-100", text: "text-blue-700", label: t("users.plans.pro") },
      enterprise: { bg: "bg-purple-100", text: "text-purple-700", label: t("users.plans.enterprise") }
    };

    // Try to match by planId first, then by planName, then default
    const config = configs[planId] || configs[planName?.toLowerCase()?.replace(/\s+/g, "-")] || {
      bg: "bg-gray-100",
      text: "text-gray-700",
      label: planName || t("users.plans.noPlan")
    };

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  // Dummy usage data for chart - Commented out (chart is now commented out)
  // const usageChartData = [
  //   { day: 'Mon', audits: 12, ai: 5 },
  //   { day: 'Tue', audits: 18, ai: 8 },
  //   { day: 'Wed', audits: 15, ai: 6 },
  //   { day: 'Thu', audits: 22, ai: 10 },
  //   { day: 'Fri', audits: 20, ai: 9 },
  //   { day: 'Sat', audits: 10, ai: 4 },
  //   { day: 'Sun', audits: 8, ai: 3 },
  // ];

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
            <div className="flex items-center gap-4">
              {user.avatar ? (
                <img
                  src={user.avatar}
                  alt={user.name}
                  className="w-12 h-12 rounded-full object-cover"
                />
              ) : (
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold text-lg">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
              )}
              <div>
                <h2 className="text-xl font-bold text-gray-900">{user.name}</h2>
                <p className="text-sm text-gray-500">{user.email}</p>
              </div>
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
                {getStatusBadge(user.status)}
                {getPlanBadge(user.plan, user.planId)}
              </div>
              <div className="flex items-center gap-2">
                {user.status === "suspended" ? (
                  <button
                    onClick={() => onReactivate(user)}
                    className="px-4 py-2 text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                  >
                    {t("users.userDetail.reactivate")}
                  </button>
                ) : (
                  <button
                    onClick={() => onSuspend(user)}
                    className="px-4 py-2 text-sm font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    {t("users.userDetail.suspend")}
                  </button>
                )}
                <button
                  onClick={() => onChangePlan(user)}
                  className="px-4 py-2 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                >
                  {t("users.userDetail.changePlan")}
                </button>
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
              {t("users.userDetail.tabs.overview")}
            </button>
            <button
              onClick={() => setActiveTab("usage")}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "usage"
                  ? "border-primary text-primary"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <HiChartBar className="w-4 h-4 inline mr-2" />
              {t("users.userDetail.tabs.usage")}
            </button>
            <button
              onClick={() => setActiveTab("billing")}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "billing"
                  ? "border-primary text-primary"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <HiExternalLink className="w-4 h-4 inline mr-2" />
              {t("users.userDetail.tabs.billing")}
            </button>
            <button
              onClick={() => setActiveTab("activity")}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors ${
                activeTab === "activity"
                  ? "border-primary text-primary"
                  : "border-transparent text-gray-500 hover:text-gray-700"
              }`}
            >
              <HiClipboardList className="w-4 h-4 inline mr-2" />
              {t("users.userDetail.tabs.activity")}
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto scrollbar-hide p-6 min-h-0" style={{ height: 0 }}>
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("users.userDetail.overview.accountInformation")}</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t("users.userDetail.overview.accountCreated")}</span>
                      <span className="text-sm font-medium text-gray-900">
                        {new Date(user.accountCreated).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t("users.userDetail.overview.emailVerified")}</span>
                      <span className="text-sm font-medium text-gray-900">
                        {user.isEmailVerified ? (
                          <span className="inline-flex items-center gap-1 text-green-700">
                            <HiCheckCircle className="w-4 h-4" />
                            {t("users.userDetail.overview.yes")}
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 text-red-700">
                            <HiXCircle className="w-4 h-4" />
                            {t("users.userDetail.overview.no")}
                          </span>
                        )}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t("users.userDetail.overview.subscriptionStatus")}</span>
                      <span className="text-sm font-medium text-gray-900 capitalize">
                        {user.subscriptionStatus || t("users.userDetail.overview.noSubscription")}
                      </span>
                    </div>
                    {user.isSuspended && user.suspendedAt && (
                      <div className="flex justify-between items-start">
                        <span className="text-sm text-gray-600">{t("users.userDetail.overview.suspendedAt")}</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(user.suspendedAt).toLocaleDateString()} {new Date(user.suspendedAt).toLocaleTimeString()}
                        </span>
                      </div>
                    )}
                    {user.isSuspended && user.suspensionReason && (
                      <div className="flex flex-col gap-1">
                        <span className="text-sm text-gray-600">{t("users.userDetail.overview.suspensionReason")}</span>
                        <span className="text-sm font-medium text-gray-900 bg-red-50 border border-red-200 rounded-md p-2">
                          {user.suspensionReason}
                        </span>
                      </div>
                    )}
                    {user.subscriptionStarted && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">{t("users.userDetail.overview.subscriptionStarted")}</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(user.subscriptionStarted).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    {user.trialEndsAt && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">{t("users.userDetail.overview.trialEnds")}</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(user.trialEndsAt).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <div className="mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">{t("users.userDetail.overview.credits.title")}</h3>
                  </div>
                  
                  {/* Subscription Plan Credits */}
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">{t("users.userDetail.overview.credits.subscriptionPlanCredits")}</h4>
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(user.credits).map(([key, credit]) => {
                        // Color mapping matching frontend
                        const colorMap = {
                          seo: "#3b82f6", // Blue
                          geo: "#10b981", // Green
                          gbp: "#8b5cf6", // Purple
                          ai: "#f59e0b"   // Amber/Orange
                        };
                        const color = colorMap[key] || "#3b82f6";
                        
                        // Calculate percentages for progress bars
                        const usedCredits = credit.used || 0;
                        const planLimit = credit.planLimit || 0;
                        const remainingCredits = credit.remaining || 0;
                        
                        // Show progress based on subscription plan usage (used / planLimit)
                        const progressPercent = planLimit > 0 
                          ? Math.min(100, (usedCredits / planLimit) * 100)
                          : 0;
                        
                        return (
                          <div key={key} className="bg-gray-50 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-700 uppercase">{key}</span>
                            </div>
                            
                            {/* Used / Plan Limit / Remaining */}
                            <div className="space-y-1.5 mb-3">
                              <div className="flex justify-between text-xs">
                                <span className="text-gray-600">{t("users.userDetail.overview.credits.used")}</span>
                                <span className="font-semibold text-gray-900">{usedCredits.toLocaleString()}</span>
                              </div>
                              {planLimit > 0 && (
                                <div className="flex justify-between text-xs">
                                  <span className="text-gray-600">{t("users.userDetail.overview.credits.planLimit")}</span>
                                  <span className="font-semibold text-gray-900">{planLimit.toLocaleString()}</span>
                                </div>
                              )}
                              <div className="flex justify-between text-xs">
                                <span className="text-gray-600">{t("users.userDetail.overview.credits.remaining")}</span>
                                <span className="font-semibold text-gray-900">{remainingCredits.toLocaleString()}</span>
                              </div>
                            </div>
                            
                            {/* Progress bar - shows subscription plan usage */}
                            {planLimit > 0 && (
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="h-2 rounded-full transition-all"
                                  style={{ 
                                    width: `${progressPercent}%`,
                                    backgroundColor: color
                                  }}
                                ></div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Addon Credits */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-gray-700">{t("users.userDetail.overview.credits.addonCredits")}</h4>
                      <button
                        onClick={() => onAdjustCredits(user)}
                        className="px-3 py-1.5 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                      >
                        {t("users.userDetail.overview.credits.adjustAddons")}
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {Object.entries(user.credits).map(([key, credit]) => {
                        // Color mapping matching frontend
                        const colorMap = {
                          seo: "#3b82f6", // Blue
                          geo: "#10b981", // Green
                          gbp: "#8b5cf6", // Purple
                          ai: "#f59e0b"   // Amber/Orange
                        };
                        const color = colorMap[key] || "#3b82f6";
                        const addonCredits = credit.total || 0; // Addon credits (purchased separately)
                        
                        return (
                          <div key={`addon-${key}`} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-medium text-gray-700 uppercase">{key}</span>
                            </div>
                            
                            {/* Addon Credits Value */}
                            <div className="mb-3">
                              <div className="flex justify-between items-center">
                                <span className="text-xs text-gray-600">{t("users.userDetail.overview.credits.available")}</span>
                                <span className="text-lg font-bold text-gray-900">{addonCredits.toLocaleString()}</span>
                              </div>
                            </div>
                            
                            {/* Visual indicator */}
                            {addonCredits > 0 && (
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                  className="h-2 rounded-full transition-all opacity-60"
                                  style={{ 
                                    width: "100%",
                                    backgroundColor: color
                                  }}
                                ></div>
                              </div>
                            )}
                            {addonCredits === 0 && (
                              <div className="w-full bg-gray-200 rounded-full h-2">
                                <div className="h-2 rounded-full bg-gray-300"></div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "usage" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("users.userDetail.usage.usageStatistics")}</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">{t("users.userDetail.usage.totalAudits")}</div>
                      <div className="text-2xl font-bold text-gray-900">{user.usage.totalAudits.toLocaleString()}</div>
                      <div className="text-xs text-gray-500 mt-1">
                        {t("users.userDetail.overview.credits.seo")}: {user.usage.seoAudits} • {t("users.userDetail.overview.credits.geo")}: {user.usage.geoAudits} • {t("users.userDetail.overview.credits.gbp")}: {user.usage.gbpAudits}
                      </div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">{t("users.userDetail.usage.aiGenerations")}</div>
                      <div className="text-2xl font-bold text-gray-900">{user.usage.aiGenerations.toLocaleString()}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">{t("users.userDetail.usage.seoAudits")}</div>
                      <div className="text-2xl font-bold text-gray-900">{user.usage.seoAudits.toLocaleString()}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">{t("users.userDetail.usage.geoAudits")}</div>
                      <div className="text-2xl font-bold text-gray-900">{user.usage.geoAudits.toLocaleString()}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">{t("users.userDetail.usage.gbpAudits")}</div>
                      <div className="text-2xl font-bold text-gray-900">{user.usage.gbpAudits.toLocaleString()}</div>
                    </div>
                    {(user.usage.searchesPerformed > 0 || user.usage.apiCallsMade > 0) && (
                      <div className="bg-gray-50 rounded-lg p-4">
                        <div className="text-sm text-gray-600 mb-1">{t("users.userDetail.usage.searchesPerformed")}</div>
                        <div className="text-2xl font-bold text-gray-900">{user.usage.searchesPerformed.toLocaleString()}</div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("users.userDetail.usage.usageInformation")}</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    {user.usage.lastReset && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">{t("users.userDetail.usage.lastResetDate")}</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(user.usage.lastReset).toLocaleDateString()} at {new Date(user.usage.lastReset).toLocaleTimeString()}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t("users.userDetail.usage.usagePeriod")}</span>
                      <span className="text-sm font-medium text-gray-900">
                        {!user.subscriptionId || user.plan === t("users.plans.noPlan")
                          ? t("users.userDetail.overview.noSubscription")
                          : user.usage.lastReset 
                            ? t("users.userDetail.usage.since", { date: new Date(user.usage.lastReset).toLocaleDateString() })
                            : t("users.userDetail.usage.lifetime")
                        }
                      </span>
                    </div>
                  </div>
                </div>

                {/* Usage Trend Chart - Commented out (sample data, not from backend) */}
                {/* <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage Trend (Last 7 Days)</h3>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="w-full overflow-x-auto">
                      <LineChart width={700} height={200} data={usageChartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                        <XAxis dataKey="day" stroke="#6b7280" fontSize={12} />
                        <YAxis stroke="#6b7280" fontSize={12} />
                        <Tooltip />
                        <Line type="monotone" dataKey="audits" stroke="#3b82f6" strokeWidth={2} dot={false} />
                        <Line type="monotone" dataKey="ai" stroke="#10b981" strokeWidth={2} dot={false} />
                      </LineChart>
                    </div>
                    <p className="text-xs text-gray-500 mt-2 text-center">Note: Chart shows sample data. Historical usage data not yet available.</p>
                  </div>
                </div> */}

                {/* Performance section - commented out (data not available from backend) */}
                {/* <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Average Audit Score</span>
                      <span className="text-sm font-semibold text-gray-900">
                        {user.performance.avgAuditScore > 0 ? `${user.performance.avgAuditScore}%` : "Not available"}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Last Audit Date</span>
                      <span className="text-sm font-medium text-gray-900">
                        {user.performance.lastAuditDate 
                          ? formatRelativeTime(user.performance.lastAuditDate)
                          : "Not available"
                        }
                      </span>
                    </div>
                  </div>
                </div> */}
              </div>
            )}

            {activeTab === "billing" && (
              <div className="space-y-6">
                {/* Current Plan Section */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("users.userDetail.billing.currentPlan")}</h3>
                  <div className="bg-gradient-to-br from-primary/5 to-primary/10 rounded-lg p-6 border border-primary/20">
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h4 className="text-xl font-bold text-gray-900 mb-1">{user.plan}</h4>
                        {user.planDetails.description && (
                          <p className="text-sm text-gray-600">{user.planDetails.description}</p>
                        )}
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-gray-900">
                          {user.planDetails.formattedPrice}
                        </div>
                        {user.planDetails.billingPeriod && (
                          <div className="text-sm text-gray-600 capitalize">
                            /{user.planDetails.billingPeriod}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    {user.planDetails.features && user.planDetails.features.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-primary/20">
                        <h5 className="text-sm font-semibold text-gray-700 mb-3">{t("users.userDetail.billing.planFeatures")}</h5>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                          {user.planDetails.features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-2">
                              <HiCheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" />
                              <span className="text-sm text-gray-700">{feature}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Billing Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("users.userDetail.billing.billingInformation")}</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    {user.subscriptionStarted && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">{t("users.userDetail.billing.subscriptionStarted")}</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(user.subscriptionStarted).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">{t("users.userDetail.billing.subscriptionStatus")}</span>
                      <span className="text-sm font-medium text-gray-900 capitalize">
                        {user.subscriptionStatus || t("users.userDetail.billing.noSubscription")}
                      </span>
                    </div>
                    {user.trialEndsAt && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">{t("users.userDetail.billing.trialEnds")}</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(user.trialEndsAt).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Stripe Information */}
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("users.userDetail.billing.stripeInformation")}</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-gray-600">{t("users.userDetail.billing.stripeCustomerId")}</span>
                      <span className="text-sm font-mono text-gray-900 break-all text-right ml-4">
                        {user.stripeCustomerId || "N/A"}
                      </span>
                    </div>
                    {user.stripeSubscriptionId && (
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">{t("users.userDetail.billing.subscriptionId")}</span>
                        <span className="text-sm font-mono text-gray-900 break-all text-right ml-4">
                          {user.stripeSubscriptionId}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Stripe Dashboard Link */}
                {user.stripeCustomerId && (
                  <div>
                    <a
                      href={`https://dashboard.stripe.com/customers/${user.stripeCustomerId}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                    >
                      {t("users.userDetail.billing.openInStripeDashboard")}
                      <HiExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            )}

            {activeTab === "activity" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("users.userDetail.activity.activityLogs")}</h3>
                  <ActivityLogs
                    logs={activityData?.data || []}
                    pagination={activityData?.pagination}
                    isLoading={activityLogsLoading}
                    onPageChange={(page) => {
                      setActivityPage(page);
                    }}
                  />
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

