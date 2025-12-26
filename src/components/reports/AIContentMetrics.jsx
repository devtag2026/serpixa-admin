"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

/**
 * AIContentMetrics - Component showing AI content generation metrics
 */
export default function AIContentMetrics({ metrics }) {
  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];
  
  const pieData = metrics?.topContentTypes?.map((item, index) => ({
    name: item.type,
    value: item.count,
    color: COLORS[index % COLORS.length]
  })) || [];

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
            {metrics?.totalGenerations?.toLocaleString() || "0"}
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">This Month</div>
          <div className="text-2xl font-bold text-gray-900">
            {metrics?.thisMonth?.toLocaleString() || "0"}
          </div>
          <div className={`text-xs mt-1 ${metrics?.growth >= 0 ? "text-green-600" : "text-red-600"}`}>
            {metrics?.growth >= 0 ? "+" : ""}{metrics?.growth || 0}% vs last month
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Avg per User</div>
          <div className="text-2xl font-bold text-gray-900">
            {metrics?.avgPerUser?.toFixed(1) || "0"}
          </div>
        </div>
        <div className="bg-gray-50 rounded-lg p-4">
          <div className="text-sm text-gray-600 mb-1">Last Month</div>
          <div className="text-2xl font-bold text-gray-900">
            {metrics?.lastMonth?.toLocaleString() || "0"}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Trend Chart */}
        <div>
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Monthly Trend</h4>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={metrics?.monthlyData || []}>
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
          <h4 className="text-sm font-semibold text-gray-900 mb-4">Content Types Distribution</h4>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name}: ${percentage}%`}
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
            {metrics?.topContentTypes?.map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-2">
                  <div 
                    className="w-3 h-3 rounded-full" 
                    style={{ backgroundColor: COLORS[index % COLORS.length] }}
                  />
                  <span className="text-gray-700">{item.type}</span>
                </div>
                <div className="text-gray-900 font-medium">
                  {item.count} ({item.percentage}%)
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

