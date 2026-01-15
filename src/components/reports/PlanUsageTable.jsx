"use client";
import { useTranslation } from "@/i18n/context";

/**
 * PlanUsageTable - Table showing plan usage statistics
 */
export default function PlanUsageTable({ plans }) {
  const { t } = useTranslation();
  
  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
        <h3 className="text-lg font-semibold text-gray-900">{t("reports.planUsage.title")}</h3>
        <p className="text-sm text-gray-600 mt-1">{t("reports.planUsage.subtitle")}</p>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {t("reports.planUsage.plan")}
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {t("reports.planUsage.subscriptions")}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {plans.map((plan) => (
              <tr key={plan.planId} className="hover:bg-gray-50/50 transition-colors">
                {/* Plan */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-medium text-gray-900">{plan.planName}</span>
                </td>

                {/* Subscriptions Count */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">
                    {plan.count.toLocaleString()}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {plans.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">{t("reports.planUsage.noPlanDataAvailable")}</p>
        </div>
      )}
    </div>
  );
}

