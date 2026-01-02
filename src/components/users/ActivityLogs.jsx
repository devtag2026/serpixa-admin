"use client";
import {
  HiClock,
  HiUser,
  HiXCircle,
  HiCheckCircle,
  HiDocumentSearch,
  HiCreditCard,
  HiArrowUp,
  HiArrowDown,
  HiSparkles,
  HiKey,
  HiUserCircle,
  HiShieldCheck,
} from "react-icons/hi";

/**
 * ActivityLogs - Component to display user activity logs with pagination
 */
export default function ActivityLogs({ logs, pagination, isLoading, onPageChange }) {

  const getActionConfig = (action) => {
    const configs = {
      // Admin actions
      account_suspended: {
        icon: HiXCircle,
        iconColor: "text-red-600",
        bgColor: "bg-red-50",
        label: "Account Suspended",
        description: "Admin suspended account",
      },
      account_reactivated: {
        icon: HiCheckCircle,
        iconColor: "text-green-600",
        bgColor: "bg-green-50",
        label: "Account Reactivated",
        description: "Admin reactivated account",
      },
      credits_adjusted: {
        icon: HiCreditCard,
        iconColor: "text-indigo-600",
        bgColor: "bg-indigo-50",
        label: "Credits Adjusted",
        description: "Admin adjusted credits",
      },
      // Auth actions
      login: {
        icon: HiShieldCheck,
        iconColor: "text-blue-600",
        bgColor: "bg-blue-50",
        label: "Logged In",
        description: "User logged in",
      },
      logout: {
        icon: HiUser,
        iconColor: "text-gray-600",
        bgColor: "bg-gray-50",
        label: "Logged Out",
        description: "User logged out",
      },
      password_change: {
        icon: HiKey,
        iconColor: "text-amber-600",
        bgColor: "bg-amber-50",
        label: "Password Changed",
        description: "User changed password",
      },
      profile_update: {
        icon: HiUserCircle,
        iconColor: "text-purple-600",
        bgColor: "bg-purple-50",
        label: "Profile Updated",
        description: "User updated profile",
      },
      // Subscription actions
      subscription_created: {
        icon: HiCheckCircle,
        iconColor: "text-green-600",
        bgColor: "bg-green-50",
        label: "Subscription Created",
        description: "New subscription",
      },
      subscription_cancelled: {
        icon: HiXCircle,
        iconColor: "text-red-600",
        bgColor: "bg-red-50",
        label: "Subscription Cancelled",
        description: "Subscription cancelled",
      },
      subscription_upgraded: {
        icon: HiArrowUp,
        iconColor: "text-green-600",
        bgColor: "bg-green-50",
        label: "Plan Upgraded",
        description: "Subscription plan upgraded",
      },
      // Audit actions
      audit_seo_created: {
        icon: HiDocumentSearch,
        iconColor: "text-blue-600",
        bgColor: "bg-blue-50",
        label: "SEO Audit Created",
        description: "SEO audit performed",
      },
      audit_geo_created: {
        icon: HiDocumentSearch,
        iconColor: "text-green-600",
        bgColor: "bg-green-50",
        label: "GEO Audit Created",
        description: "GEO audit performed",
      },
      audit_gbp_created: {
        icon: HiDocumentSearch,
        iconColor: "text-purple-600",
        bgColor: "bg-purple-50",
        label: "GBP Audit Created",
        description: "GBP audit performed",
      },
      // AI actions
      ai_generation: {
        icon: HiSparkles,
        iconColor: "text-purple-600",
        bgColor: "bg-purple-50",
        label: "AI Content Generated",
        description: "AI content generated",
      },
    };

    return (
      configs[action] || {
        icon: HiClock,
        iconColor: "text-gray-600",
        bgColor: "bg-gray-50",
        label: action.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()),
        description: action,
      }
    );
  };

  const formatTime = (timestamp) => {
    try {
      const date = new Date(timestamp);
      return date.toLocaleString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch (error) {
      return "Unknown date";
    }
  };

  const formatRelativeTime = (timestamp) => {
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
      return "unknown time";
    }
  };

  const formatPrice = (priceInCents) => {
    if (!priceInCents && priceInCents !== 0) return "N/A";
    return `$${(priceInCents / 100).toFixed(2)}`;
  };

  const renderDetails = (action, details) => {
    if (!details || Object.keys(details).length === 0) return null;

    // Special handling for credits_adjusted
    if (action === "credits_adjusted" && details.oldCredits && details.newCredits) {
      const changes = [];
      const creditTypes = ["seo_audits", "geo_audits", "gbp_audits", "ai_generations"];
      const creditLabels = {
        seo_audits: "SEO Audits",
        geo_audits: "GEO Audits",
        gbp_audits: "GBP Audits",
        ai_generations: "AI Generations",
      };

      creditTypes.forEach((type) => {
        const oldVal = details.oldCredits[type] || 0;
        const newVal = details.newCredits[type] || 0;
        if (oldVal !== newVal) {
          const diff = newVal - oldVal;
          changes.push(
            <span key={type} className="text-xs text-gray-600">
              {creditLabels[type]}: {oldVal} → {newVal} ({diff > 0 ? "+" : ""}{diff})
            </span>
          );
        }
      });

      if (changes.length > 0) {
        return (
          <div className="mt-2 pt-2 border-t border-gray-200 space-y-1">
            {changes.map((change, index) => (
              <div key={index}>{change}</div>
            ))}
          </div>
        );
      }
    }

    // Special handling for account_suspended
    if (action === "account_suspended" && details.reason) {
      return (
        <div className="mt-2 pt-2 border-t border-gray-200">
          <span className="text-xs text-gray-600">
            <strong>Reason:</strong> {details.reason}
          </span>
        </div>
      );
    }

    // Special handling for subscription_upgraded (plan changed)
    if ((action === "subscription_upgraded" || action === "subscription_plan_changed") && details.previous_plan && details.new_plan) {
      return (
        <div className="mt-2 pt-2 border-t border-gray-200 space-y-2">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-xs font-semibold text-gray-700 mb-1">Previous Plan</div>
              <div className="text-xs text-gray-600">
                <div className="font-medium">{details.previous_plan.name || "N/A"}</div>
                <div className="text-gray-500">{formatPrice(details.previous_plan.price)}</div>
              </div>
            </div>
            <div>
              <div className="text-xs font-semibold text-gray-700 mb-1">New Plan</div>
              <div className="text-xs text-gray-600">
                <div className="font-medium">{details.new_plan.name || "N/A"}</div>
                <div className="text-gray-500">{formatPrice(details.new_plan.price)}</div>
              </div>
            </div>
          </div>
          {details.immediate !== undefined && (
            <div className="text-xs text-gray-600">
              <strong>Change Type:</strong> {details.immediate ? "Immediate" : "At period end"}
            </div>
          )}
        </div>
      );
    }

    // Special handling for subscription_cancelled
    if (action === "subscription_cancelled") {
      return (
        <div className="mt-2 pt-2 border-t border-gray-200 space-y-1">
          {details.immediate !== undefined && (
            <div className="text-xs text-gray-600">
              <strong>Cancel Type:</strong> {details.immediate ? "Immediate cancellation" : "Cancelled at period end"}
            </div>
          )}
          {details.reason && (
            <div className="text-xs text-gray-600">
              <strong>Reason:</strong> {details.reason}
            </div>
          )}
        </div>
      );
    }

    // Special handling for refund
    if (action === "refund_processed" && details.amount) {
      return (
        <div className="mt-2 pt-2 border-t border-gray-200 space-y-1">
          <div className="text-xs text-gray-600">
            <strong>Amount:</strong> {formatPrice(details.amount)}
          </div>
          {details.reason && (
            <div className="text-xs text-gray-600">
              <strong>Reason:</strong> {details.reason}
            </div>
          )}
          {details.status && (
            <div className="text-xs text-gray-600">
              <strong>Status:</strong> <span className="capitalize">{details.status}</span>
            </div>
          )}
        </div>
      );
    }

    // Generic details display - fallback to formatted key-value pairs
    const detailsEntries = Object.entries(details).filter(([key]) => 
      !['subscription_id', '_id', 'id'].includes(key)
    );

    if (detailsEntries.length === 0) return null;

    return (
      <div className="mt-2 pt-2 border-t border-gray-200 space-y-1">
        {detailsEntries.map(([key, value]) => {
          // Skip nested objects for generic display - they should have specific handlers
          if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            return null;
          }
          
          const label = key.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
          let displayValue = value;
          
          // Format common fields
          if (key === 'amount' && typeof value === 'number') {
            displayValue = formatPrice(value);
          } else if (key === 'price' && typeof value === 'number') {
            displayValue = formatPrice(value);
          } else if (typeof value === 'boolean') {
            displayValue = value ? 'Yes' : 'No';
          }
          
          return (
            <div key={key} className="text-xs text-gray-600">
              <strong>{label}:</strong> {String(displayValue)}
            </div>
          );
        })}
      </div>
    );
  };

  const handlePageChange = (newPage) => {
    if (onPageChange) {
      onPageChange(newPage);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
          <p className="text-gray-600">Loading activity logs...</p>
        </div>
      </div>
    );
  }

  if (!logs || logs.length === 0) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <HiClock className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No activity logs found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Activity Logs List */}
      <div className="space-y-3">
        {logs.map((log) => {
          const config = getActionConfig(log.action);
          const Icon = config.icon;

          return (
            <div
              key={log._id}
              className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-gray-300 transition-colors"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`flex-shrink-0 p-2 rounded-lg ${config.bgColor}`}>
                  <Icon className={`w-5 h-5 ${config.iconColor}`} />
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <div className="flex-1">
                      <h4 className="text-sm font-semibold text-gray-900">
                        {config.label}
                      </h4>
                      <p className="text-xs text-gray-600 mt-0.5">
                        {config.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-500 flex-shrink-0">
                      <HiClock className="w-3 h-3" />
                      <span title={formatTime(log.createdAt)}>
                        {formatRelativeTime(log.createdAt)}
                      </span>
                    </div>
                  </div>

                  {/* Performed By */}
                  {log.performed_by && (
                    <div className="mt-2 text-xs text-gray-600">
                      <strong>Performed by:</strong> {log.performed_by.name || log.performed_by.email}
                      {log.performed_by.email && log.performed_by.name && (
                        <span className="text-gray-500"> ({log.performed_by.email})</span>
                      )}
                    </div>
                  )}

                  {/* Details */}
                  {log.details && renderDetails(log.action, log.details)}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      {pagination && pagination.pages > 1 && (
        <div className="flex items-center justify-between pt-4 border-t border-gray-200">
          <div className="text-sm text-gray-600">
            Showing {(pagination.page - 1) * pagination.limit + 1} to{" "}
            {Math.min(pagination.page * pagination.limit, pagination.total)} of{" "}
            {pagination.total} entries
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => handlePageChange(pagination.page - 1)}
              disabled={!pagination.hasPrev || pagination.page === 1}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Previous
            </button>
            <span className="px-3 py-1.5 text-sm font-medium text-gray-700">
              Page {pagination.page} of {pagination.pages}
            </span>
            <button
              onClick={() => handlePageChange(pagination.page + 1)}
              disabled={!pagination.hasNext || pagination.page === pagination.pages}
              className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

