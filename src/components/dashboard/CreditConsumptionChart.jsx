"use client";
import { LineChart, Line, CartesianGrid, Tooltip, XAxis, YAxis, Legend, ResponsiveContainer } from 'recharts';
import { useTranslation } from "@/i18n/context";

/**
 * CreditConsumptionChart - Line chart showing credit consumption trend
 * Displays consumption over last 7 days or 1 year for all audit types (SEO, GEO, GBP, AI)
 */
export default function CreditConsumptionChart({ 
  data = [], 
  period = "7", // "7" or "year"
  onPeriodChange,
  isLoading = false,
  isError = false,
  error = null
}) {
  const { t } = useTranslation();
  // Determine label key based on period
  const labelKey = period === "year" ? "month" : "day";

  // Show loading state
  if (isLoading) {
    return (
      <div className="bg-white/60 rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-center h-[300px]">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-4 border-primary/30 border-t-primary"></div>
            <p className="mt-4 text-gray-600 text-sm">{t("dashboard.loading.chartData")}</p>
          </div>
        </div>
      </div>
    );
  }

  // Show error state
  if (isError) {
    return (
      <div className="bg-white/60 rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="flex items-center justify-center h-[300px]">
          <div className="text-center max-w-md">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-red-100 mb-3">
              <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-sm text-gray-600 mb-2">{t("dashboard.error.failedToLoadChart")}</p>
            <p className="text-xs text-gray-500">{error?.message || t("dashboard.error.tryAgainLater")}</p>
          </div>
        </div>
      </div>
    );
  }

  // Use provided data or empty array
  const chartData = data.length > 0 ? data : [];

  return (
    <div className="bg-white/60 rounded-xl p-6 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{t("dashboard.creditConsumption.title")}</h3>
          <p className="text-sm text-gray-600">
            {period === "year" ? t("dashboard.creditConsumption.last1Year") : t("dashboard.creditConsumption.last7Days")}
          </p>
        </div>
        
        {/* Period Toggle */}
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => onPeriodChange?.("7")}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              period === "7"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {t("dashboard.creditConsumption.period7Days")}
          </button>
          <button
            onClick={() => onPeriodChange?.("year")}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              period === "year"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            {t("dashboard.creditConsumption.period1Year")}
          </button>
        </div>
      </div>

      {/* Chart */}
      {chartData.length === 0 ? (
        <div className="flex items-center justify-center h-[300px]">
          <p className="text-sm text-gray-500">{t("dashboard.creditConsumption.noData")}</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={chartData}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
        <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
        <XAxis 
          dataKey={labelKey} 
          stroke="#6b7280"
          fontSize={12}
        />
        <YAxis 
          width={60}
          stroke="#6b7280"
          fontSize={12}
        />
        <Tooltip 
          contentStyle={{
            backgroundColor: 'white',
            border: '1px solid #e5e7eb',
            borderRadius: '8px',
            padding: '8px 12px',
          }}
        />
        <Legend 
          wrapperStyle={{ paddingTop: '20px' }}
          iconType="circle"
        />
        {/* SEO Line */}
        <Line
          type="monotone"
          dataKey="seo"
          name="SEO"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 6 }}
        />
        {/* GEO Line */}
        <Line
          type="monotone"
          dataKey="geo"
          name="GEO"
          stroke="#10b981"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 6 }}
        />
        {/* GBP Line */}
        <Line
          type="monotone"
          dataKey="gbp"
          name="GBP"
          stroke="#8b5cf6"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 6 }}
        />
        {/* AI Line */}
        <Line
          type="monotone"
          dataKey="ai"
          name="AI"
          stroke="#f59e0b"
          strokeWidth={2}
          dot={false}
          activeDot={{ r: 6 }}
        />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

