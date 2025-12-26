"use client";
import { HiCheckCircle, HiXCircle } from "react-icons/hi";
import { useState } from "react";

/**
 * LocalizationSettings - Component for managing localization settings
 */
export default function LocalizationSettings({ settings, onUpdate }) {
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

  const toggleLocale = (locale) => {
    const newActiveLocales = localSettings.activeLocales.includes(locale)
      ? localSettings.activeLocales.filter(l => l !== locale)
      : [...localSettings.activeLocales, locale];
    
    handleChange("activeLocales", newActiveLocales);
  };

  const localeNames = {
    en: "English",
    fr: "French",
    nl: "Dutch"
  };

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">Localization Settings</h2>
        <p className="text-sm text-gray-600 mt-1">Configure language support and localization preferences</p>
      </div>

      <div className="space-y-6">
        {/* Enable Localization */}
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-medium text-gray-900">Enable Localization</label>
            <p className="text-xs text-gray-500 mt-1">Enable multi-language support for the platform</p>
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

        {/* Default Locale */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Default Locale</label>
          <select
            value={localSettings.defaultLocale}
            onChange={(e) => handleChange("defaultLocale", e.target.value)}
            className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 text-sm font-medium text-gray-700"
          >
            {localSettings.supportedLocales.map(locale => (
              <option key={locale} value={locale}>
                {localeNames[locale]} ({locale.toUpperCase()})
              </option>
            ))}
          </select>
        </div>

        {/* Active Locales */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">Active Locales</label>
          <div className="space-y-2">
            {localSettings.supportedLocales.map(locale => {
              const isActive = localSettings.activeLocales.includes(locale);
              return (
                <div
                  key={locale}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    {isActive ? (
                      <HiCheckCircle className="w-5 h-5 text-green-600" />
                    ) : (
                      <HiXCircle className="w-5 h-5 text-gray-300" />
                    )}
                    <div>
                      <div className="text-sm font-medium text-gray-900">{localeNames[locale]}</div>
                      <div className="text-xs text-gray-500">{locale.toUpperCase()}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleLocale(locale)}
                    className={`px-3 py-1.5 text-sm font-medium rounded-lg transition-colors ${
                      isActive
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {isActive ? "Active" : "Inactive"}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Auto Detect */}
        <div className="flex items-center justify-between">
          <div>
            <label className="text-sm font-medium text-gray-900">Auto-Detect Locale</label>
            <p className="text-xs text-gray-500 mt-1">Automatically detect user's preferred language</p>
          </div>
          <button
            onClick={() => handleToggle("autoDetect")}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
              localSettings.autoDetect ? "bg-primary" : "bg-gray-200"
            }`}
          >
            <span
              className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                localSettings.autoDetect ? "translate-x-6" : "translate-x-1"
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
}

