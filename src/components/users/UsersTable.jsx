"use client";
import { HiDotsVertical, HiEye, HiCheckCircle, HiXCircle, HiClock } from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

/**
 * UsersTable - Main table component displaying users
 */
export default function UsersTable({ users, onUserClick, onActionClick }) {
  const { t } = useTranslation();
  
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
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.bg} ${config.text} ${config.border}`}>
        <Icon className="w-3 h-3" />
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
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getTotalCredits = (credits) => {
    return credits.seo.remaining + credits.geo.remaining + credits.gbp.remaining + credits.ai.remaining;
  };

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {t("users.table.user")}
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {t("users.table.plan")}
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {t("users.table.remainingCredits")}
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {t("users.table.status")}
              </th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {t("users.table.actions")}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-gray-50/50 transition-colors"
              >
                {/* User */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    {user.avatar ? (
                      <img
                        src={user.avatar}
                        alt={user.name}
                        className="w-10 h-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-primary font-semibold text-sm">
                          {user.name.charAt(0).toUpperCase()}
                        </span>
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                      <div className="text-sm text-gray-500">{user.email}</div>
                    </div>
                  </div>
                </td>

                {/* Plan */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {getPlanBadge(user.plan, user.planId)}
                </td>

                {/* Remaining Credits */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">
                    {getTotalCredits(user.credits).toLocaleString()}
                  </div>
                  <div className="text-xs text-gray-500">
                    SEO: {user.credits.seo.remaining} | GEO: {user.credits.geo.remaining} | GBP: {user.credits.gbp.remaining} | AI: {user.credits.ai.remaining}
                  </div>
                </td>

                {/* Status */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onActionClick(user, "status");
                    }}
                  >
                    {getStatusBadge(user.status)}
                  </button>
                </td>

                {/* Actions */}
                <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onActionClick(user, "menu");
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
                  >
                    <HiEye className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">{t("users.table.noUsersFound")}</p>
        </div>
      )}
    </div>
  );
}

