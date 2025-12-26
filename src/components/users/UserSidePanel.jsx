"use client";
import { HiX, HiCheckCircle, HiXCircle, HiClock, HiCreditCard, HiChartBar, HiExternalLink } from "react-icons/hi";
import { useState, useEffect } from "react";
import { formatRelativeTime } from "@/data/usersData";
import { LineChart, Line, CartesianGrid, Tooltip, XAxis, YAxis } from "recharts";

/**
 * UserDetailModal - Modal for user management with tabs
 */
export default function UserDetailModal({ user, isOpen, onClose, onAdjustCredits, onChangePlan, onSuspend, onReactivate, isNestedModalOpen = false }) {
  const [activeTab, setActiveTab] = useState("overview");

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

  if (!isOpen || !user) return null;

  const getStatusBadge = (status) => {
    const configs = {
      active: {
        bg: "bg-green-50",
        text: "text-green-700",
        border: "border-green-200",
        icon: HiCheckCircle,
        label: "Active"
      },
      suspended: {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
        icon: HiXCircle,
        label: "Suspended"
      },
      trial: {
        bg: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-200",
        icon: HiClock,
        label: "Trial"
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
      basic: { bg: "bg-gray-100", text: "text-gray-700", label: "Basic" },
      pro: { bg: "bg-blue-100", text: "text-blue-700", label: "Pro" },
      enterprise: { bg: "bg-purple-100", text: "text-purple-700", label: "Enterprise" }
    };

    const config = configs[plan] || configs.basic;

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  // Dummy usage data for chart
  const usageChartData = [
    { day: 'Mon', audits: 12, ai: 5 },
    { day: 'Tue', audits: 18, ai: 8 },
    { day: 'Wed', audits: 15, ai: 6 },
    { day: 'Thu', audits: 22, ai: 10 },
    { day: 'Fri', audits: 20, ai: 9 },
    { day: 'Sat', audits: 10, ai: 4 },
    { day: 'Sun', audits: 8, ai: 3 },
  ];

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
                {getPlanBadge(user.planId)}
              </div>
              <div className="flex items-center gap-2">
                {user.status === "active" ? (
                  <button
                    onClick={() => onSuspend(user)}
                    className="px-4 py-2 text-sm font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    Suspend
                  </button>
                ) : user.status === "suspended" ? (
                  <button
                    onClick={() => onReactivate(user)}
                    className="px-4 py-2 text-sm font-medium text-green-700 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
                  >
                    Reactivate
                  </button>
                ) : null}
                <button
                  onClick={() => onChangePlan(user)}
                  className="px-4 py-2 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                >
                  Change Plan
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
              Overview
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
              Usage & Performance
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
              Billing
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 overflow-y-auto scrollbar-hide p-6 min-h-0" style={{ height: 0 }}>
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Information</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Account Created</span>
                      <span className="text-sm font-medium text-gray-900">
                        {new Date(user.accountCreated).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Last Login</span>
                      <span className="text-sm font-medium text-gray-900">
                        {formatRelativeTime(user.lastLogin)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Subscription Status</span>
                      <span className="text-sm font-medium text-gray-900 capitalize">
                        {user.subscriptionStatus}
                      </span>
                    </div>
                    {user.trialEndsAt && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Trial Ends</span>
                        <span className="text-sm font-medium text-gray-900">
                          {new Date(user.trialEndsAt).toLocaleDateString()}
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold text-gray-900">Remaining Credits</h3>
                    <button
                      onClick={() => onAdjustCredits(user)}
                      className="px-3 py-1.5 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                    >
                      Adjust Credits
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
                      
                      return (
                        <div key={key} className="bg-gray-50 rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium text-gray-700 uppercase">{key}</span>
                            <span className="text-sm font-semibold text-gray-900">
                              {credit.remaining} / {credit.total}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className="h-2 rounded-full transition-all"
                              style={{ 
                                width: `${(credit.remaining / credit.total) * 100}%`,
                                backgroundColor: color
                              }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "usage" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Usage Statistics</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">Total Audits</div>
                      <div className="text-2xl font-bold text-gray-900">{user.usage.totalAudits}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">AI Generations</div>
                      <div className="text-2xl font-bold text-gray-900">{user.usage.aiGenerations}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">SEO Audits</div>
                      <div className="text-2xl font-bold text-gray-900">{user.usage.seoAudits}</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">GEO Audits</div>
                      <div className="text-2xl font-bold text-gray-900">{user.usage.geoAudits}</div>
                    </div>
                  </div>
                </div>

                <div>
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
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Performance</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Average Audit Score</span>
                      <span className="text-sm font-semibold text-gray-900">{user.performance.avgAuditScore}%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Last Audit Date</span>
                      <span className="text-sm font-medium text-gray-900">
                        {formatRelativeTime(user.performance.lastAuditDate)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "billing" && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Billing Information</h3>
                  <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Stripe Customer ID</span>
                      <span className="text-sm font-mono text-gray-900">{user.stripeCustomerId}</span>
                    </div>
                    {user.stripeSubscriptionId && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Subscription ID</span>
                        <span className="text-sm font-mono text-gray-900">{user.stripeSubscriptionId}</span>
                      </div>
                    )}
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Current Plan</span>
                      <span className="text-sm font-medium text-gray-900">{user.plan}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <a
                    href={`https://dashboard.stripe.com/customers/${user.stripeCustomerId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                  >
                    Open in Stripe Dashboard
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

