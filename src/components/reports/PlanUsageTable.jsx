"use client";
import { formatCurrency } from "@/data/reportsData";

/**
 * PlanUsageTable - Table showing plan usage statistics
 */
export default function PlanUsageTable({ plans }) {
  const getPlanBadge = (planId) => {
    const configs = {
      basic: { bg: "bg-gray-100", text: "text-gray-700", label: "Basic" },
      pro: { bg: "bg-blue-100", text: "text-blue-700", label: "Pro" },
      enterprise: { bg: "bg-purple-100", text: "text-purple-700", label: "Enterprise" }
    };

    const config = configs[planId] || configs.basic;

    return (
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
        <h3 className="text-lg font-semibold text-gray-900">Plan Usage Statistics</h3>
        <p className="text-sm text-gray-600 mt-1">Performance metrics by subscription plan</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Plan
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Users
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Total Audits
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Avg per User
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Revenue
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Growth
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {plans.map((plan) => (
              <tr key={plan.planId} className="hover:bg-gray-50/50 transition-colors">
                {/* Plan */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {getPlanBadge(plan.planId)}
                </td>

                {/* Users */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-semibold text-gray-900">
                      {plan.activeUsers} / {plan.totalUsers}
                    </div>
                    <div className="text-xs text-gray-500">Active / Total</div>
                  </div>
                </td>

                {/* Total Audits */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">
                    {plan.totalAudits.toLocaleString()}
                  </div>
                </td>

                {/* Avg per User */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">
                    {plan.avgAuditsPerUser.toFixed(1)}
                  </div>
                </td>

                {/* Revenue */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">
                    {formatCurrency(plan.totalRevenue)}
                  </div>
                </td>

                {/* Growth */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className={`text-sm font-semibold ${
                    plan.growth >= 0 ? "text-green-600" : "text-red-600"
                  }`}>
                    {plan.growth >= 0 ? "+" : ""}{plan.growth.toFixed(1)}%
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {plans.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">No plan data available</p>
        </div>
      )}
    </div>
  );
}

