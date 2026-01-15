"use client";
import { useTranslation } from "@/i18n/context";

/**
 * ActiveUsersTable - Table showing most active users
 */
export default function ActiveUsersTable({ users }) {
  const { t } = useTranslation();

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
        <h3 className="text-lg font-semibold text-gray-900">Top Users by SEO Audit</h3>
        <p className="text-sm text-gray-600 mt-1">Users ranked by SEO audit count</p>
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
                SEO Audits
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

                {/* SEO Audits */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">
                    {user.seoAudits.toLocaleString()}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {users.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">{t("reports.activeUsers.noActiveUsersFound")}</p>
        </div>
      )}
    </div>
  );
}

