"use client";
import { formatRelativeTime } from "@/data/reportsData";

/**
 * ActiveUsersTable - Table showing most active users
 */
export default function ActiveUsersTable({ users }) {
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
        <h3 className="text-lg font-semibold text-gray-900">Most Active Users</h3>
        <p className="text-sm text-gray-600 mt-1">Users ranked by total audits completed</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Rank
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Plan
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Total Audits
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Breakdown
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Last Activity
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user, index) => (
              <tr key={user.userId} className="hover:bg-gray-50/50 transition-colors">
                {/* Rank */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <span className={`text-lg font-bold ${
                      index === 0 ? "text-yellow-500" : 
                      index === 1 ? "text-gray-400" : 
                      index === 2 ? "text-amber-600" : 
                      "text-gray-500"
                    }`}>
                      #{index + 1}
                    </span>
                  </div>
                </td>

                {/* User */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{user.userName}</div>
                    <div className="text-sm text-gray-500">{user.userEmail}</div>
                  </div>
                </td>

                {/* Plan */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {getPlanBadge(user.planId)}
                </td>

                {/* Total Audits */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">
                    {user.totalAudits.toLocaleString()}
                  </div>
                </td>

                {/* Breakdown */}
                <td className="px-6 py-4">
                  <div className="text-xs text-gray-600 space-y-1">
                    <div>SEO: {user.seoAudits} • GEO: {user.geoAudits} • GBP: {user.gbpAudits}</div>
                    <div>AI: {user.aiGenerations}</div>
                  </div>
                </td>

                {/* Last Activity */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatRelativeTime(user.lastActivity)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">No active users found</p>
        </div>
      )}
    </div>
  );
}

