"use client";
import { useState } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import APICredentialsSection from "@/components/settings/APICredentialsSection";
import LocalizationSettings from "@/components/settings/LocalizationSettings";
import CreditResetSettings from "@/components/settings/CreditResetSettings";
import CacheSettings from "@/components/settings/CacheSettings";
import AuditExpirationSettings from "@/components/settings/AuditExpirationSettings";
import { defaultSettings } from "@/data/settingsData";
import { HiCheckCircle } from "react-icons/hi";

export default function SettingsPage() {
  const [settings, setSettings] = useState(defaultSettings);
  const [saveStatus, setSaveStatus] = useState(null);

  const handleAPICredentialsUpdate = (service, data) => {
    setSettings(prev => ({
      ...prev,
      apiCredentials: {
        ...prev.apiCredentials,
        [service]: {
          ...prev.apiCredentials[service],
          ...data,
          lastUpdated: new Date(),
          status: "connected"
        }
      }
    }));
    showSaveStatus();
  };

  const handleLocalizationUpdate = (newSettings) => {
    setSettings(prev => ({
      ...prev,
      localization: newSettings
    }));
    showSaveStatus();
  };

  const handleCreditResetUpdate = (newSettings) => {
    setSettings(prev => ({
      ...prev,
      creditReset: newSettings
    }));
    showSaveStatus();
  };

  const handleCacheUpdate = (newSettings) => {
    setSettings(prev => ({
      ...prev,
      cache: newSettings
    }));
    showSaveStatus();
  };

  const handleAuditExpirationUpdate = (newSettings) => {
    setSettings(prev => ({
      ...prev,
      auditExpiration: newSettings
    }));
    showSaveStatus();
  };

  const showSaveStatus = () => {
    setSaveStatus("saved");
    setTimeout(() => {
      setSaveStatus(null);
    }, 3000);
  };

  const handleSaveAll = () => {
    // TODO: Implement API call to save all settings
    console.log("Saving all settings:", settings);
    alert("All settings saved successfully! (Not implemented yet)");
    showSaveStatus();
  };

  return (
    <AdminLayout
      title="System Settings"
      subtitle="Manage API credentials, localization, and system configuration"
    >
      <div className="space-y-6">
        {/* Header with Save Button */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">System Settings & API Management</h2>
            <p className="text-sm text-gray-600 mt-1">
              Configure system-wide settings and manage API integrations
            </p>
          </div>
          <div className="flex items-center gap-3">
            {saveStatus === "saved" && (
              <div className="flex items-center gap-2 text-sm text-green-600">
                <HiCheckCircle className="w-5 h-5" />
                <span>Saved</span>
              </div>
            )}
            <button
              onClick={handleSaveAll}
              className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors"
            >
              Save All Settings
            </button>
          </div>
        </div>

        {/* API Credentials Section */}
        <APICredentialsSection
          credentials={settings.apiCredentials}
          onUpdate={handleAPICredentialsUpdate}
        />

        {/* Localization Settings */}
        <LocalizationSettings
          settings={settings.localization}
          onUpdate={handleLocalizationUpdate}
        />

        {/* Credit Reset Settings */}
        <CreditResetSettings
          settings={settings.creditReset}
          onUpdate={handleCreditResetUpdate}
        />

        {/* Two Column Layout for Cache and Audit Expiration */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Cache Settings */}
          <div>
            <CacheSettings
              settings={settings.cache}
              onUpdate={handleCacheUpdate}
            />
          </div>

          {/* Audit Expiration Settings */}
          <div>
            <AuditExpirationSettings
              settings={settings.auditExpiration}
              onUpdate={handleAuditExpirationUpdate}
            />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}

