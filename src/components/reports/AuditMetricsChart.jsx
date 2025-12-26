"use client";
import { LineChart, Line, CartesianGrid, Tooltip, XAxis, YAxis, Legend } from 'recharts';
import { useState, useEffect } from 'react';

/**
 * AuditMetricsChart - Line chart showing audit completion trends
 */
export default function AuditMetricsChart({ data, period = "7", onPeriodChange }) {
  const [currentPeriod, setCurrentPeriod] = useState(period);
  
  // Sync with parent period prop
  useEffect(() => {
    setCurrentPeriod(period);
  }, [period]);
  
  const chartData = data || [];
  const labelKey = currentPeriod === "year" ? "month" : "date";

  const handlePeriodChange = (newPeriod) => {
    setCurrentPeriod(newPeriod);
    if (onPeriodChange) {
      onPeriodChange(newPeriod);
    }
  };

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">Audit Completion Trends</h3>
          <p className="text-sm text-gray-600">
            {currentPeriod === "year" ? "Last 12 months" : "Last 7 days"}
          </p>
        </div>
        
        {/* Period Toggle */}
        <div className="flex items-center gap-2 bg-gray-100 rounded-lg p-1">
          <button
            onClick={() => handlePeriodChange("7")}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              currentPeriod === "7"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            7 Days
          </button>
          <button
            onClick={() => handlePeriodChange("year")}
            className={`px-3 py-1 text-sm font-medium rounded-md transition-colors ${
              currentPeriod === "year"
                ? "bg-white text-gray-900 shadow-sm"
                : "text-gray-600 hover:text-gray-900"
            }`}
          >
            1 Year
          </button>
        </div>
      </div>

      {/* Chart */}
      <div className="w-full overflow-x-auto">
        <LineChart
          width={currentPeriod === "year" ? 1200 : 700}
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
          <Legend />
          <Line 
            type="monotone" 
            dataKey="seo" 
            stroke="#3b82f6" 
            strokeWidth={2} 
            dot={false}
            name="SEO Audits"
          />
          <Line 
            type="monotone" 
            dataKey="geo" 
            stroke="#10b981" 
            strokeWidth={2} 
            dot={false}
            name="GEO Audits"
          />
          <Line 
            type="monotone" 
            dataKey="gbp" 
            stroke="#8b5cf6" 
            strokeWidth={2} 
            dot={false}
            name="GBP Audits"
          />
          <Line 
            type="monotone" 
            dataKey="ai" 
            stroke="#f59e0b" 
            strokeWidth={2} 
            dot={false}
            name="AI Generations"
          />
        </LineChart>
      </div>
    </div>
  );
}

