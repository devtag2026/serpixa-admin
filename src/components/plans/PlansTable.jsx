"use client";
import { HiPencil, HiTrash, HiLightningBolt } from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

export default function PlansTable({ plans = [], onEdit, onDelete }) {
  const { t } = useTranslation();
  const formatPrice = (price, currency = "USD") => {
    if (price == null) return "—";
    const dollars = (price / 100).toFixed(2);
    const symbol = currency === "USD" ? "$" : currency + " ";
    return `${symbol}${dollars}`;
  };

  if (!plans.length) {
    return (
      <div className="bg-white/70 backdrop-blur-sm border border-gray-100 rounded-xl p-10 text-center text-gray-600">
        {t("plans.table.noPlansFound")}
      </div>
    );
  }

  return (
    <div className="bg-white/70 backdrop-blur-sm border border-gray-100 rounded-xl shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t("plans.table.plan")}</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t("plans.table.type")}</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t("plans.table.billing")}</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t("plans.table.price")}</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t("plans.table.limits")}</th>
              <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">{t("plans.table.status")}</th>
              <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 uppercase tracking-wider">{t("plans.table.actions")}</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-100">
            {plans.map((plan) => {
              const id = plan._id || plan.id;
              const limits = plan.limits || {};
              return (
                <tr key={id}>
                  <td className="px-4 py-3">
                    <div className="flex flex-col">
                      <span className="font-semibold text-gray-900 flex items-center gap-2">
                        {plan.name}
                        {plan.is_popular && (
                          <span className="inline-flex items-center gap-1 text-xs text-amber-700 bg-amber-100 px-2 py-0.5 rounded-full">
                            <HiLightningBolt className="w-3 h-3" />
                            Popular
                          </span>
                        )}
                      </span>
                      <span className="text-xs text-gray-500 truncate max-w-xs">{plan.description}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-700 capitalize">{plan.plan_type === "addon" ? t("plans.planType.addon") : t("plans.planType.subscription")}</td>
                  <td className="px-4 py-3 text-sm text-gray-700">
                    {plan.billing_period === "yearly" ? t("plans.billingPeriod.yearly") :
                     plan.billing_period === "one_time" ? t("plans.billingPeriod.oneTime") :
                     t("plans.billingPeriod.monthly")}
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-900 font-semibold">{formatPrice(plan.price, plan.currency)}</td>
                  <td className="px-4 py-3 text-xs text-gray-700">
                    <div className="space-x-2">
                      {limits.seo_audits ? <Badge label={`SEO ${limits.seo_audits}`} /> : null}
                      {limits.geo_audits ? <Badge label={`GEO ${limits.geo_audits}`} /> : null}
                      {limits.gbp_audits ? <Badge label={`GBP ${limits.gbp_audits}`} /> : null}
                      {limits.ai_generations ? <Badge label={`AI ${limits.ai_generations}`} /> : null}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm">
                    <StatusPill active={plan.is_active !== false} t={t} />
                  </td>
                  <td className="px-4 py-3 text-right text-sm">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => onEdit?.(plan)}
                        className="px-3 py-1.5 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                      >
                        <HiPencil className="inline w-4 h-4 mr-1" />
                        Edit
                      </button>
                      <button
                        onClick={() => onDelete?.(plan)}
                        className="px-3 py-1.5 text-xs font-semibold text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
                      >
                        <HiTrash className="inline w-4 h-4 mr-1" />
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusPill({ active, t }) {
  return active ? (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
      {t("plans.table.active")}
    </span>
  ) : (
    <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-600">
      {t("plans.table.inactive")}
    </span>
  );
}

function Badge({ label }) {
  return (
    <span className="inline-flex items-center px-2 py-1 rounded-full bg-gray-100 text-gray-700 font-semibold">
      {label}
    </span>
  );
}

