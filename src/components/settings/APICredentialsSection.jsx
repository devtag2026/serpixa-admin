"use client";
import { HiCheckCircle, HiXCircle, HiEye, HiEyeOff, HiRefresh } from "react-icons/hi";
import { useState } from "react";
import { formatDate, getStatusConfig } from "@/data/settingsData";

/**
 * APICredentialsSection - Section for managing API credentials
 */
export default function APICredentialsSection({ credentials, onUpdate }) {
  const [showKeys, setShowKeys] = useState({});
  const [editing, setEditing] = useState(null);
  const [formData, setFormData] = useState({});

  const toggleShowKey = (key) => {
    setShowKeys(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleEdit = (service) => {
    setEditing(service);
    setFormData({
      apiKey: credentials[service]?.apiKey || "",
      apiSecret: credentials[service]?.apiSecret || "",
      publishableKey: credentials[service]?.publishableKey || "",
      secretKey: credentials[service]?.secretKey || "",
      webhookSecret: credentials[service]?.webhookSecret || "",
      fromEmail: credentials[service]?.fromEmail || "",
      fromName: credentials[service]?.fromName || "",
      model: credentials[service]?.model || ""
    });
  };

  const handleSave = (service) => {
    if (onUpdate) {
      onUpdate(service, formData);
    }
    setEditing(null);
    setFormData({});
  };

  const handleCancel = () => {
    setEditing(null);
    setFormData({});
  };

  const handleTest = (service) => {
    // Test API connection
    console.log(`Testing ${service} connection...`);
    alert(`${service} connection test initiated. (Not implemented yet)`);
  };

  const renderCredentialField = (service, field, label, type = "text", placeholder = "") => {
    const isEditing = editing === service;
    const isPassword = type === "password";
    const showValue = showKeys[`${service}-${field}`];
    
    // When editing, use formData; when not editing, show masked value for passwords
    const displayValue = isEditing 
      ? (isPassword && !showValue ? "" : formData[field] || "")
      : (isPassword ? "••••••••••••••••" : credentials[service]?.[field] || "");

    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">{label}</label>
        <div className="relative">
          <input
            type={isPassword && (!isEditing || !showValue) ? "password" : "text"}
            value={displayValue}
            onChange={(e) => isEditing && setFormData(prev => ({ ...prev, [field]: e.target.value }))}
            disabled={!isEditing}
            placeholder={isEditing ? placeholder : ""}
            className="w-full pl-4 pr-10 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-white/80 disabled:bg-gray-50 disabled:cursor-not-allowed"
          />
          {isPassword && isEditing && (
            <button
              type="button"
              onClick={() => toggleShowKey(`${service}-${field}`)}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
            >
              {showValue ? <HiEyeOff className="w-5 h-5" /> : <HiEye className="w-5 h-5" />}
            </button>
          )}
        </div>
      </div>
    );
  };

  const renderServiceCard = (service, config) => {
    const statusConfig = getStatusConfig(config.status);
    const isEditing = editing === service;

    return (
      <div key={service} className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h3 className="text-lg font-semibold text-gray-900 capitalize">
              {service === "dataForSEO" ? "DataForSEO" : service === "claudeAI" ? "Claude AI" : service}
            </h3>
            <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${statusConfig.bg} ${statusConfig.text} ${statusConfig.border}`}>
              {config.status === "connected" ? <HiCheckCircle className="w-3 h-3" /> : <HiXCircle className="w-3 h-3" />}
              {statusConfig.label}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {!isEditing && (
              <>
                <button
                  onClick={() => handleTest(service)}
                  className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors flex items-center gap-2"
                >
                  <HiRefresh className="w-4 h-4" />
                  Test
                </button>
                <button
                  onClick={() => handleEdit(service)}
                  className="px-3 py-1.5 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors"
                >
                  Edit
                </button>
              </>
            )}
            {isEditing && (
              <>
                <button
                  onClick={handleCancel}
                  className="px-3 py-1.5 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleSave(service)}
                  className="px-3 py-1.5 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors"
                >
                  Save
                </button>
              </>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="space-y-4">
          {service === "dataForSEO" && (
            <>
              {renderCredentialField(service, "apiKey", "API Key", "password", "Enter DataForSEO API Key")}
              {renderCredentialField(service, "apiSecret", "API Secret", "password", "Enter DataForSEO API Secret")}
            </>
          )}

          {service === "stripe" && (
            <>
              {renderCredentialField(service, "publishableKey", "Publishable Key", "password", "pk_live_...")}
              {renderCredentialField(service, "secretKey", "Secret Key", "password", "sk_live_...")}
              {renderCredentialField(service, "webhookSecret", "Webhook Secret", "password", "whsec_...")}
            </>
          )}

          {service === "sendGrid" && (
            <>
              {renderCredentialField(service, "apiKey", "API Key", "password", "SG....")}
              {renderCredentialField(service, "fromEmail", "From Email", "text", "noreply@serpixa.com")}
              {renderCredentialField(service, "fromName", "From Name", "text", "Serpixa")}
            </>
          )}

          {service === "claudeAI" && (
            <>
              {renderCredentialField(service, "apiKey", "API Key", "password", "sk-ant-...")}
              {renderCredentialField(service, "model", "Model", "text", "claude-3-opus-20240229")}
            </>
          )}

          {/* Last Updated */}
          <div className="pt-4 border-t border-gray-200">
            <div className="text-xs text-gray-500">
              Last updated: {formatDate(config.lastUpdated)}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-4">
      <div className="mb-6">
        <h2 className="text-xl font-bold text-gray-900">API Credentials</h2>
        <p className="text-sm text-gray-600 mt-1">Manage API keys and credentials for third-party services</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {Object.entries(credentials).map(([service, config]) => 
          renderServiceCard(service, config)
        )}
      </div>
    </div>
  );
}

