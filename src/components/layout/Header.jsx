"use client";
import { GoBell } from "react-icons/go";
import { LuUserRound } from "react-icons/lu";
import { HiGlobe } from "react-icons/hi";
import { useState, useRef, useEffect } from "react";
import { useAuth, useLogout } from "@/hooks/useAuth";
import { useI18n, useTranslation } from "@/i18n/context";
import { localeNames } from "@/i18n/config";

/**
 * Header - Top header component for admin panel
 * Features:
 * - Transparent background
 * - Dynamic title and subtitle on left
 * - Notification and Profile icons on right
 */
export default function Header({ 
  notificationCount = 2, 
  onNotificationClick,
  title = "Dashboard",
  subtitle = "Welcome to admin panel"
}) {
  const { data: user, isLoading } = useAuth();
  const { mutate: logout } = useLogout();
  const { locale, changeLocale } = useI18n();
  const { t } = useTranslation();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isLanguageDropdownOpen, setIsLanguageDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);
  const languageDropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setIsDropdownOpen(false);
      }
    }

    if (isDropdownOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDropdownOpen]);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
    setIsLanguageDropdownOpen(false); // Close language dropdown if open
  };

  const toggleLanguageDropdown = () => {
    setIsLanguageDropdownOpen(!isLanguageDropdownOpen);
    setIsDropdownOpen(false); // Close profile dropdown if open
  };

  const handleLanguageChange = (newLocale) => {
    changeLocale(newLocale);
    setIsLanguageDropdownOpen(false);
  };

  const handleLogout = () => {
    logout();
    setIsDropdownOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-transparent backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 flex items-center justify-between">
          {/* Left side - Title and Welcome */}
          <div className="flex flex-col ">
            <h1 className="text-2xl font-bold text-gray-900 pt-2">{title}</h1>
            <p className="text-base text-gray-600">{subtitle}</p>
          </div>

          {/* Right side - Icons */}
          <div className="flex items-center gap-3">
          {/* Notification Icon */}
          {/*<button
            onClick={onNotificationClick}
            className="relative p-2 text-gray-700 bg-white/50 rounded-full hover:text-gray-900 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
            aria-label={`Notifications${notificationCount > 0 ? ` (${notificationCount} unread)` : ""}`}
          >
            <GoBell className="w-6 h-6 text-black" />
            {notificationCount > 0 && (
              <span className="absolute top-0 right-0 flex items-center justify-center w-5 h-5 text-xs font-semibold text-white bg-red-500 rounded-full transform translate-x-1/2 -translate-y-1/2">
                {notificationCount > 99 ? "99+" : notificationCount}
              </span>
            )}
          </button>*/}

          {/* Language Switcher */}
          <div className="relative" ref={languageDropdownRef}>
            <button
              onClick={toggleLanguageDropdown}
              className="p-2 text-gray-700 bg-white/50 rounded-full hover:text-gray-900 hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2"
              aria-label="Change language"
            >
              <HiGlobe className="w-6 h-6 text-black" />
            </button>

            {/* Language Dropdown */}
            {isLanguageDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-40 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                {Object.entries(localeNames).map(([code, name]) => (
                  <button
                    key={code}
                    onClick={() => handleLanguageChange(code)}
                    className={`w-full text-left px-4 py-2 text-sm transition-colors ${
                      locale === code
                        ? "bg-primary/10 text-primary font-medium"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    {name}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Profile Icon */}
          {isLoading ? (
            <div className="w-10 h-10 border-2 border-gray-300 border-t-primary rounded-full animate-spin"></div>
          ) : (
            <div className="relative" ref={dropdownRef}>
              <button
                onClick={toggleDropdown}
                className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 rounded-full p-1"
                aria-label="User menu"
              >
                {user?.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.name || "User"}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 bg-white/50 rounded-full flex items-center justify-center">
                    {user?.name || user?.email ? (
                      <span className="text-primary font-semibold text-sm">
                        {(user.name || user.email)?.charAt(0).toUpperCase()}
                      </span>
                    ) : (
                      <LuUserRound className="w-6 h-6 text-black" />
                    )}
                  </div>
                )}
              </button>

              {/* Dropdown Menu */}
              {isDropdownOpen && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                  {user && (
                    <div className="px-4 py-2 border-b border-gray-200">
                      <p className="text-sm font-semibold text-gray-900">
                        {user.name || "User"}
                      </p>
                      <p className="text-xs text-gray-500 truncate">
                        {user.email}
                      </p>
                    </div>
                  )}
                  <div className="py-1">
                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors"
                    >
                      {t("common.buttons.logout")}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
          </div>
        </div>
      </div>
    </header>
  );
}

