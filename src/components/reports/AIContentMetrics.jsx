"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

/**
 * AIContentMetrics - Component showing AI content generation metrics
 */
export default function AIContentMetrics({ metrics, isLoading = false }) {
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

  const pieData = metrics?.localeDistribution?.map((item, index) => ({
    name: item.name || item.locale,
    value: item.count,
    percentage: item.percentage,
    color: COLORS[index % COLORS.length]
  })) || [];

  const monthlyData = metrics?.monthlyData || [];

  const formatNumber = (value) => (value || value === 0 ? value.toLocaleString() : '0');
  const formatDecimal = (value) => (value || value === 0 ? value.toFixed(1) : '0');
  const formatGrowth = (value) => {
    if (value === null || value === undefined) return '0%';
    return `${value >= 0 ? '+' : ''}${value}%`;
  };

  if (isLoading) {
    return (
      <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
        <div className="h-6 bg-gray-200 rounded w-48 mb-4 animate-pulse"></div>
        <div className="h-4 bg-gray-200 rounded w-64 mb-6 animate-pulse"></div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
          {[1,2,3,4].map((i)=>(
            <div key={i} className="bg-gray-50 rounded-lg p-4">
              <div className="h-3 bg-gray-200 rounded w-24 mb-2 animate-pulse"></div>
              <div className="h-6 bg-gray-200 rounded w-16 animate-pulse"></div>
            </div>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="h-64 bg-gray-50 rounded-lg animate-pulse"></div>
          <div className="h-64 bg-gray-50 rounded-lg animate-pulse"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900">AI Content Generation Metrics</h3>
        <p className="text-sm text-gray-600 mt-1">Performance analytics for AI-generated content</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Total Generations</div>
          <div className="text-2xl font-bold text-gray-900">
            {formatNumber(metrics?.totalGenerations)}
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">This Month</div>
          <div className="text-2xl font-bold text-gray-900">
            {formatNumber(metrics?.thisMonth)}
          </div>
          <div className={`text-xs mt-1 ${metrics?.growth >= 0 ? "text-green-600" : "text-red-600"}`}>
            {formatGrowth(metrics?.growth)} vs last month
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Avg per User</div>
          <div className="text-2xl font-bold text-gray-900">
            {formatDecimal(metrics?.avgPerUser)}
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Last Month</div>
          <div className="text-2xl font-bold text-gray-900">
            {formatNumber(metrics?.lastMonth)}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend Chart */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Monthly Trend</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" fontSize={12} />
              <YAxis stroke="#6b7280" fontSize={12} />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="generations" fill="#3b82f6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Content Types Distribution */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Generations by Locale</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name}: ${percentage || 0}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-4 space-y-2">
            {pieData.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <div className="text-gray-900 font-medium">
                  {item.value} ({item.percentage || 0}%)
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

