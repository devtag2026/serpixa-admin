"use client";
import { useState } from "react";

/**
 * CacheSettings - Component for managing cache configuration
 */
export default function CacheSettings({ settings, onUpdate }) {
  const [localSettings, setLocalSettings] = useState(settings);

  const handleToggle = (field) => {
    const newSettings = { ...localSettings, [field]: !localSettings[field] };
    setLocalSettings(newSettings);
    if (onUpdate) {
      onUpdate(newSettings);
    }
  };

  const handleChange = (field, value) => {
    const newSettings = { ...localSettings, [field]: value };
    setLocalSettings(newSettings);
    if (onUpdate) {
      onUpdate(newSettings);
    }
  };

  const formatDuration = (seconds) => {
    if (seconds < 60) return `${seconds}s`;
    if (seconds < 3600) return `${Math.floor(seconds / 60)}m`;
    return `${Math.floor(seconds / 3600)}h`;
  };

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Cache Settings</h2>
        <p className="text-sm text-gray-600 mt-1">Configure caching durations and behavior</p>
      </div>

      <div className="space-y-6">
        {/* Enable Cache */}
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-medium text-gray-900">Enable Caching</label>
            <p className="text-xs text-gray-500 mt-1">Enable caching to improve performance</p>
          </div>
          <button
            onClick={() => handleToggle("enabled")}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              localSettings.enabled ? "bg-primary" : "bg-gray-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                localSettings.enabled ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Default TTL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Default Cache TTL (Time To Live)
          </label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="0"
              step="60"
              value={localSettings.defaultTTL}
              onChange={(e) => handleChange("defaultTTL", parseInt(e.target.value))}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
            />
            <span className="text-sm text-gray-600 w-20">{formatDuration(localSettings.defaultTTL)}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Default cache duration in seconds</p>
        </div>

        {/* Audit Cache TTL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Audit Cache TTL</label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="0"
              step="60"
              value={localSettings.auditCacheTTL}
              onChange={(e) => handleChange("auditCacheTTL", parseInt(e.target.value))}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
            />
            <span className="text-sm text-gray-600 w-20">{formatDuration(localSettings.auditCacheTTL)}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Cache duration for audit results</p>
        </div>

        {/* SERP Cache TTL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">SERP Cache TTL</label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="0"
              step="60"
              value={localSettings.serpCacheTTL}
              onChange={(e) => handleChange("serpCacheTTL", parseInt(e.target.value))}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
            />
            <span className="text-sm text-gray-600 w-20">{formatDuration(localSettings.serpCacheTTL)}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Cache duration for SERP data</p>
        </div>

        {/* User Data Cache TTL */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">User Data Cache TTL</label>
          <div className="flex items-center gap-3">
            <input
              type="number"
              min="0"
              step="60"
              value={localSettings.userDataCacheTTL}
              onChange={(e) => handleChange("userDataCacheTTL", parseInt(e.target.value))}
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
            />
            <span className="text-sm text-gray-600 w-20">{formatDuration(localSettings.userDataCacheTTL)}</span>
          </div>
          <p className="text-xs text-gray-500 mt-1">Cache duration for user data</p>
        </div>

        {/* Max Cache Size */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Max Cache Size (MB)</label>
          <input
            type="number"
            min="0"
            step="64"
            value={localSettings.maxCacheSize}
            onChange={(e) => handleChange("maxCacheSize", parseInt(e.target.value))}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          />
          <p className="text-xs text-gray-500 mt-1">Maximum cache size in megabytes</p>
        </div>

        {/* Clear On Update */}
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-medium text-gray-900">Clear Cache on Update</label>
            <p className="text-xs text-gray-500 mt-1">Automatically clear cache when data is updated</p>
          </div>
          <button
            onClick={() => handleToggle("clearOnUpdate")}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              localSettings.clearOnUpdate ? "bg-primary" : "bg-gray-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                localSettings.clearOnUpdate ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

