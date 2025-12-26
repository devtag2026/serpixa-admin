"use client";
import { useState } from "react";

/**
 * AuditExpirationSettings - Component for managing audit expiration rules
 */
export default function AuditExpirationSettings({ settings, onUpdate }) {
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
        <h2 className="text-xl font-bold text-gray-900">Audit Expiration Settings</h2>
        <p className="text-sm text-gray-600 mt-1">Configure audit expiration and cleanup rules</p>
      </div>

      <div className="space-y-6">
        {/* Enable Expiration */}
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-medium text-gray-900">Enable Audit Expiration</label>
            <p className="text-xs text-gray-500 mt-1">Automatically expire old audits</p>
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

        {/* Default Expiration Days */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Default Expiration (Days)</label>
          <input
            type="number"
            min="1"
            max="365"
            value={localSettings.defaultExpirationDays}
            onChange={(e) => handleChange("defaultExpirationDays", parseInt(e.target.value))}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          />
          <p className="text-xs text-gray-500 mt-1">Default expiration period for all audit types</p>
        </div>

        {/* SEO Expiration */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">SEO Audit Expiration (Days)</label>
          <input
            type="number"
            min="1"
            max="365"
            value={localSettings.seoExpirationDays}
            onChange={(e) => handleChange("seoExpirationDays", parseInt(e.target.value))}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          />
        </div>

        {/* GEO Expiration */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">GEO Audit Expiration (Days)</label>
          <input
            type="number"
            min="1"
            max="365"
            value={localSettings.geoExpirationDays}
            onChange={(e) => handleChange("geoExpirationDays", parseInt(e.target.value))}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          />
        </div>

        {/* GBP Expiration */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">GBP Audit Expiration (Days)</label>
          <input
            type="number"
            min="1"
            max="365"
            value={localSettings.gbpExpirationDays}
            onChange={(e) => handleChange("gbpExpirationDays", parseInt(e.target.value))}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          />
        </div>

        {/* Auto Delete */}
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-medium text-gray-900">Auto Delete Expired Audits</label>
            <p className="text-xs text-gray-500 mt-1">Automatically delete audits after expiration</p>
          </div>
          <button
            onClick={() => handleToggle("autoDelete")}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              localSettings.autoDelete ? "bg-primary" : "bg-gray-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                localSettings.autoDelete ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Archive Before Delete */}
        {localSettings.autoDelete && (
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-gray-900">Archive Before Delete</label>
              <p className="text-xs text-gray-500 mt-1">Archive audits before permanent deletion</p>
            </div>
            <button
              onClick={() => handleToggle("archiveBeforeDelete")}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                localSettings.archiveBeforeDelete ? "bg-primary" : "bg-gray-200"
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  localSettings.archiveBeforeDelete ? "translate-x-6" : "translate-x-1"
                }`}
              />
            </button>
          </div>
        )}

        {/* Notify Before Expiration */}
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-medium text-gray-900">Notify Before Expiration</label>
            <p className="text-xs text-gray-500 mt-1">Send notifications before audits expire</p>
          </div>
          <button
            onClick={() => handleToggle("notifyBeforeExpiration")}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              localSettings.notifyBeforeExpiration ? "bg-primary" : "bg-gray-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                localSettings.notifyBeforeExpiration ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>

        {/* Notify Days Before */}
        {localSettings.notifyBeforeExpiration && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Notify Days Before Expiration</label>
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

