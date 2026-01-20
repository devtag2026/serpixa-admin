"use client";
import { createContext, useContext, useState, useEffect, useMemo } from "react";

// Lazy-load translation files - load all page files and merge them
const translationLoaders = {
  en: async () => {
    const [
      common,
      dashboard,
      login,
      users,
      audits,
      billing,
      reports,
      plans,
      settings,
      notifications,
      supportTickets
    ] = await Promise.all([
      import("./locales/en/common.json"),
      import("./locales/en/dashboard.json"),
      import("./locales/en/login.json"),
      import("./locales/en/users.json"),
      import("./locales/en/audits.json"),
      import("./locales/en/billing.json"),
      import("./locales/en/reports.json"),
      import("./locales/en/plans.json"),
      import("./locales/en/settings.json"),
      import("./locales/en/notifications.json"),
      import("./locales/en/supportTickets.json")
    ]);
    
    // Merge all translation files into one object
    return {
      common: common.default || common,
      dashboard: dashboard.default || dashboard,
      login: login.default || login,
      users: users.default || users,
      audits: audits.default || audits,
      billing: billing.default || billing,
      reports: reports.default || reports,
      plans: plans.default || plans,
      settings: settings.default || settings,
      notifications: notifications.default || notifications,
      supportTickets: supportTickets.default || supportTickets
    };
  },
  fr: async () => {
    const [
      common,
      dashboard,
      login,
      users,
      audits,
      billing,
      reports,
      plans,
      settings,
      notifications,
      supportTickets
    ] = await Promise.all([
      import("./locales/fr/common.json"),
      import("./locales/fr/dashboard.json"),
      import("./locales/fr/login.json"),
      import("./locales/fr/users.json"),
      import("./locales/fr/audits.json"),
      import("./locales/fr/billing.json"),
      import("./locales/fr/reports.json"),
      import("./locales/fr/plans.json"),
      import("./locales/fr/settings.json"),
      import("./locales/fr/notifications.json"),
      import("./locales/fr/supportTickets.json")
    ]);
    
    // Merge all translation files into one object
    return {
      common: common.default || common,
      dashboard: dashboard.default || dashboard,
      login: login.default || login,
      users: users.default || users,
      audits: audits.default || audits,
      billing: billing.default || billing,
      reports: reports.default || reports,
      plans: plans.default || plans,
      settings: settings.default || settings,
      notifications: notifications.default || notifications,
      supportTickets: supportTickets.default || supportTickets
    };
  }
};

// Cache for loaded translations
const translationsCache = {};

const I18nContext = createContext();

export function I18nProvider({ children, locale: initialLocale = "en" }) {
  // Initialize locale from localStorage if available (client-side only)
  const getInitialLocale = () => {
    if (typeof window !== "undefined") {
      const savedLocale = localStorage.getItem("locale");
      return savedLocale || initialLocale;
    }
    return initialLocale;
  };

  const initialLocaleValue = getInitialLocale();
  
  // Initialize translations from cache if available (prevents showing keys on first render)
  const [locale, setLocale] = useState(initialLocaleValue);
  const [translations, setTranslations] = useState(() => translationsCache[initialLocaleValue] || null);
  const [hasLoadedOnce, setHasLoadedOnce] = useState(!!translationsCache[initialLocaleValue]);
  const [isLoading, setIsLoading] = useState(!translationsCache[initialLocaleValue]);

  // Supported locales for preloading
  const supportedLocales = ['en', 'fr'];

  // Preload all languages in parallel on mount (prevents flash of keys on language switch)
  useEffect(() => {
    const preloadAllLanguages = async () => {
      const loadPromises = supportedLocales.map(async (lang) => {
        if (!translationsCache[lang]) {
          try {
            const loader = translationLoaders[lang];
            const loadedTranslations = await loader();
            translationsCache[lang] = loadedTranslations;
          } catch (error) {
            console.error(`Failed to preload ${lang}:`, error);
          }
        }
      });
      
      await Promise.all(loadPromises);
    };
    
    preloadAllLanguages();
  }, []); // Only run once on mount

  // Load translations for the current locale
  useEffect(() => {
    // Check cache FIRST - if cached, use immediately (synchronous, no loading state)
    if (translationsCache[locale]) {
      setTranslations(translationsCache[locale]);
      setIsLoading(false);
      if (!hasLoadedOnce) {
        setHasLoadedOnce(true);
      }
      return;
    }

    // Only set loading state on initial load (first time), not on language switches
    // Since all languages are preloaded, they should be in cache when switching
    if (!hasLoadedOnce) {
      setIsLoading(true);
    }
    
    const loadTranslations = async () => {
      try {
        const loader = translationLoaders[locale] || translationLoaders.en;
        const loadedTranslations = await loader();
        
        // Cache the translations
        translationsCache[locale] = loadedTranslations;
        setTranslations(loadedTranslations);
      } catch (error) {
        console.error(`Failed to load translations for locale: ${locale}`, error);
        // Fallback to English if available
        if (locale !== 'en' && translationsCache.en) {
          setTranslations(translationsCache.en);
        }
      } finally {
        setIsLoading(false);
        if (!hasLoadedOnce) {
          setHasLoadedOnce(true);
        }
      }
    };

    loadTranslations();
  }, [locale, hasLoadedOnce]);

  const changeLocale = (newLocale) => {
    // If new locale translations are in cache, set them immediately (no blocking)
    if (translationsCache[newLocale]) {
      setTranslations(translationsCache[newLocale]);
      setIsLoading(false);
    } else {
      // Only show loading if translations aren't cached (shouldn't happen after preload)
      setIsLoading(true);
    }
    
    setLocale(newLocale);
    if (typeof window !== "undefined") {
      localStorage.setItem("locale", newLocale);
    }
  };

  // Memoize context value to prevent unnecessary re-renders
  const contextValue = useMemo(
    () => ({ locale, translations, changeLocale, isLoading }),
    [locale, translations, isLoading]
  );

  return (
    <I18nContext.Provider value={contextValue}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return context;
}

// Helper function to get nested translation
export function useTranslation() {
  const { translations, isLoading } = useI18n();

  const t = (key, params = {}) => {
    // If translations are still loading or not available, return key silently
    // Don't log warnings during loading state
    if (isLoading || !translations || Object.keys(translations).length === 0) {
      return key;
    }

    const keys = key.split(".");
    let value = translations;

    for (const k of keys) {
      if (value && typeof value === "object" && k in value) {
        value = value[k];
      } else {
        // Only log warning if translations are fully loaded and have content
        // This prevents false warnings during the initial async load
        const hasTranslations = translations && 
                                typeof translations === "object" && 
                                Object.keys(translations).length > 0 &&
                                !isLoading;
        
        if (process.env.NODE_ENV === "development" && hasTranslations) {
          console.warn(`Translation missing for key: ${key}`);
        }
        return key; // Return key if translation not found
      }
    }

    // Replace params in string
    if (typeof value === "string" && Object.keys(params).length > 0) {
      return value.replace(/\{(\w+)\}/g, (match, paramKey) => {
        return params[paramKey] !== undefined ? params[paramKey] : match;
      });
    }

    return value || key;
  };

  return { t, isLoading };
}
