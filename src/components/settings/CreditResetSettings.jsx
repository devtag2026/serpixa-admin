"use client";
import { useState } from "react";

/**
 * CreditResetSettings - Component for managing credit reset settings
 */
export default function CreditResetSettings({ settings, onUpdate }) {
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

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Credit Reset Settings</h2>
        <p className="text-sm text-gray-600 mt-1">Configure automatic credit reset schedules</p>
      </div>

      <div className="space-y-6">
        {/* Enable Credit Reset */}
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-medium text-gray-900">Enable Credit Reset</label>
            <p className="text-xs text-gray-500 mt-1">Automatically reset user credits on a schedule</p>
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

        {/* Reset Schedule */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Reset Schedule</label>
          <select
            value={localSettings.resetSchedule}
            onChange={(e) => handleChange("resetSchedule", e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            <option value="monthly">Monthly</option>
            <option value="yearly">Yearly</option>
            <option value="never">Never (Manual Only)</option>
          </select>
        </div>

        {/* Reset Day */}
        {localSettings.resetSchedule !== "never" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Reset Day {localSettings.resetSchedule === "monthly" ? "(Day of Month)" : "(Day of Year)"}
            </label>
            <input
              type="number"
              min="1"
              max={localSettings.resetSchedule === "monthly" ? 31 : 365}
              value={localSettings.resetDay}
              onChange={(e) => handleChange("resetDay", parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
            />
          </div>
        )}

        {/* Reset Time */}
        {localSettings.resetSchedule !== "never" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Reset Time (UTC)</label>
            <input
              type="time"
              value={localSettings.resetTime}
              onChange={(e) => handleChange("resetTime", e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
            />
          </div>
        )}

        {/* Timezone */}
        {localSettings.resetSchedule !== "never" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Timezone</label>
            <select
              value={localSettings.timezone}
              onChange={(e) => handleChange("timezone", e.target.value)}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
            >
              <option value="UTC">UTC</option>
              <option value="America/New_York">Eastern Time (ET)</option>
              <option value="America/Chicago">Central Time (CT)</option>
              <option value="America/Denver">Mountain Time (MT)</option>
              <option value="America/Los_Angeles">Pacific Time (PT)</option>
              <option value="Europe/London">London (GMT)</option>
              <option value="Europe/Paris">Paris (CET)</option>
            </select>
          </div>
        )}

        {/* Notify Users */}
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-medium text-gray-900">Notify Users</label>
            <p className="text-xs text-gray-500 mt-1">Send email notifications before credit reset</p>
          </div>
          <button
            onClick={() => handleToggle("notifyUsers")}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              localSettings.notifyUsers ? "bg-primary" : "bg-gray-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                localSettings.notifyUsers ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Notify Days Before */}
        {localSettings.notifyUsers && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notify Days Before Reset</label>
            <input
              type="number"
              min="1"
              max="30"
              value={localSettings.notifyDaysBefore}
              onChange={(e) => handleChange("notifyDaysBefore", parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
            />
          </div>
        )}
      </div>
    </div>
  );
}

