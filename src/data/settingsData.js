/**
 * Settings Dummy Data
 * Default system settings and API configuration
 */

export const defaultSettings = {
  apiCredentials: {
    dataForSEO: {
      enabled: true,
      apiKey: "••••••••••••••••••••••••••••••••",
      apiSecret: "••••••••••••••••••••••••••••••••",
      lastUpdated: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000), // 5 days ago
      status: "connected"
    },
    stripe: {
      enabled: true,
      publishableKey: "pk_live_••••••••••••••••••••••••",
      secretKey: "sk_live_••••••••••••••••••••••••",
      webhookSecret: "whsec_••••••••••••••••••••••••",
      lastUpdated: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000), // 2 days ago
      status: "connected"
    },
    sendGrid: {
      enabled: true,
      apiKey: "SG.•••••••••••••••••••••••••••••••",
      fromEmail: "noreply@serpixa.com",
      fromName: "Serpixa",
      lastUpdated: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000), // 10 days ago
      status: "connected"
    },
    claudeAI: {
      enabled: true,
      apiKey: "sk-ant-••••••••••••••••••••••••••••••••",
      model: "claude-3-opus-20240229",
      lastUpdated: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
      status: "connected"
    }
  },
  localization: {
    enabled: true,
    defaultLocale: "en",
    supportedLocales: ["en", "fr", "nl"],
    activeLocales: ["en", "fr", "nl"],
    autoDetect: true
  },
  creditReset: {
    enabled: true,
    resetSchedule: "monthly", // "monthly", "yearly", "never"
    resetDay: 1, // Day of month (1-31)
    resetTime: "00:00", // HH:mm format
    timezone: "UTC",
    notifyUsers: true,
    notifyDaysBefore: 3
  },
  cache: {
    enabled: true,
    defaultTTL: 3600, // seconds (1 hour)
    auditCacheTTL: 7200, // seconds (2 hours)
    serpCacheTTL: 1800, // seconds (30 minutes)
    userDataCacheTTL: 300, // seconds (5 minutes)
    maxCacheSize: 1024, // MB
    clearOnUpdate: true
  },
  auditExpiration: {
    enabled: true,
    defaultExpirationDays: 90, // days
    seoExpirationDays: 90,
    geoExpirationDays: 60,
    gbpExpirationDays: 60,
    autoDelete: false,
    archiveBeforeDelete: true,
    notifyBeforeExpiration: true,
    notifyDaysBefore: 7
  }
};

// Helper function to format date
export const formatDate = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
};

// Helper function to get status badge config
export const getStatusConfig = (status) => {
  const configs = {
    connected: {
      bg: "bg-green-50",
      text: "text-green-700",
      border: "border-green-200",
      label: "Connected"
    },
    disconnected: {
      bg: "bg-red-50",
      text: "text-red-700",
      border: "border-red-200",
      label: "Disconnected"
    },
    error: {
      bg: "bg-amber-50",
      text: "text-amber-700",
      border: "border-amber-200",
      label: "Error"
    }
  };
  return configs[status] || configs.disconnected;
};

