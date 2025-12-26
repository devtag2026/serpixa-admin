"use client";
import { LineChart, Line, CartesianGrid, Tooltip, XAxis, YAxis, Legend } from 'recharts';
import { getCreditConsumptionData } from '@/data/creditConsumptionData';

/**
 * CreditConsumptionChart - Line chart showing credit consumption trend
 * Displays consumption over last 7 or 30 days for all audit types (SEO, GEO, GBP, AI)
 */
export default function CreditConsumptionChart({ 
  data = [], 
  period = "7", // "7" or "year"
  onPeriodChange 
}) {
  // Get dummy data based on period, or use provided data
  const dummyData = getCreditConsumptionData(period);
  const chartData = data.length > 0 ? data : dummyData;
  
  // Determine label key based on period
  const labelKey = period === "year" ? "month" : "day";

  return (
    <div className="bg-white/60 rounded-xl p-6 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Credit Consumption Trend</h3>
          <p className="text-sm text-gray-600">
            {period === "year" ? "Last 1 year (Monthly)" : "Last 7 days"}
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
            7 Days
          </button>
          <button
            onClick={() => onPeriodChange?.("year")}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              period === "year"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            1 Year
          </button>
        </div>
      </div>

      {/* Chart */}
      <LineChart
        width={750}
        height={300}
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
    </div>
  );
}

