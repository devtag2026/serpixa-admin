"use client";
import { AreaChart, Area } from 'recharts';

/**
 * MiniChart - Small area chart component for stat cards
 * Displays a simple area graph with trend visualization using recharts
 */
function MiniChart({ data = [], color = "#3b82f6" }) {
  // Default data if none provided (sample wave pattern)
  const defaultData = [20, 35, 25, 45, 30, 50, 40, 60, 50];
  const numericData = data.length > 0 ? data : defaultData;
  
  // Convert array of numbers to recharts format
  const chartData = numericData.map((value, index) => ({
    index,
    value,
  }));
  
  // Generate gradient ID unique to this color
  const gradientId = `colorValue-${color.replace('#', '')}`;
  
  return (
    <div className="flex items-end justify-end h-full w-full">
      <AreaChart width={150} height={60} data={chartData}>
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={color} stopOpacity={0.6}/>
            <stop offset="95%" stopColor={color} stopOpacity={0}/>
          </linearGradient>
        </defs>
        <Area
          type="monotone" 
          dataKey="value" 
          stroke={color} 
          fill={`url(#${gradientId})`} 
          strokeWidth={2}
        />
      </AreaChart>
    </div>
  );
}

/**
 * StatCard - Modular stat card component
 * Displays a metric with value, trend, and mini chart
 * 
 * @param {string} title - Card title
 * @param {string|number} value - Main value to display
 * @param {number} change - Percentage change (positive or negative)
 * @param {string} changeLabel - Optional label for change (e.g., "vs last month")
 * @param {array} chartData - Data array for mini chart
 * @param {string} chartColor - Color for the chart line
 * @param {string} trendColor - Color for trend indicator (auto if not provided)
 */
export default function StatCard({
  title,
  value,
  change,
  changeLabel,
  chartData = [],
  chartColor,
  trendColor,
}) {
  // Determine trend color based on change value if not provided
  const getTrendColor = () => {
    if (trendColor) return trendColor;
    if (change == null) return "text-gray-600"; // Default when no change data
    return change >= 0 ? "text-green-600" : "text-red-600";
  };
  
  // Determine chart color if not provided
  const getChartColor = () => {
    if (chartColor) return chartColor;
    if (change == null) return "#6b7280"; // Default gray when no change data
    return change >= 0 ? "#10b981" : "#ef4444";
  };
  
  // Format change value - hide if null/undefined
  const formattedChange = change != null ? (change >= 0 ? `+${change}%` : `${change}%`) : null;
  
  return (
    <div className="bg-white/50 rounded-xl p-3 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      {/* Title */}
      <div className="text-sm font-medium text-gray-600 mb-1">{title}</div>
      
      {/* Value and Chart Row */}
      <div className="flex items-end justify-between mb-2">
        {/* Value */}
        <div className="text-3xl font-bold text-gray-900">{value}</div>
        
        {/* Mini Chart */}
        <div className="h-16 w-40">
          <MiniChart data={chartData} color={getChartColor()} />
        </div>
      </div>
      
      {/* Trend Indicator - Only show if change is not null/undefined */}
      {formattedChange != null && (
        <div className="flex items-center gap-1">
          <span className={`text-sm font-medium ${getTrendColor()}`}>
            {formattedChange}
          </span>
          {changeLabel && (
            <span className="text-xs text-gray-500">{changeLabel}</span>
          )}
        </div>
      )}
    </div>
  );
}

