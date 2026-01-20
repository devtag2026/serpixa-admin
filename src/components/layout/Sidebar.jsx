"use client";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import {
  HiHome,
  HiUsers,
  HiDocumentSearch,
  HiCreditCard,
  HiDocumentReport,
  HiBell,
  HiCog,
  HiChevronLeft,
  HiChevronRight,
  HiX,
  HiClipboardList,
  HiChatAlt,
} from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

/**
 * Admin Sidebar Component
 * Navigation sidebar for admin panel with collapsible functionality
 */
export default function Sidebar({ isMobileOpen = false, onMobileClose }) {
  const pathname = usePathname();
  const { t } = useTranslation();
  
  // Collapsible sidebar state
  const [isCollapsed, setIsCollapsed] = useState(false);
  
  // Tooltip state - track which menu item is being hovered
  const [hoveredItem, setHoveredItem] = useState(null);
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [tooltipLabel, setTooltipLabel] = useState("");
  
  // Refs for menu items
  const itemRefs = useRef({});
  
  // Tooltip delay timer
  const [tooltipTimer, setTooltipTimer] = useState(null);
  
  // Computed: sidebar is expanded only if not collapsed (no auto-expand on hover)
  const isExpanded = !isCollapsed;

  // Admin menu items - labels are translated
  const menuItems = [
    {
      key: "dashboard",
      icon: HiHome,
      label: t("common.navigation.dashboard"),
      href: "/",
    },
    {
      key: "users",
      icon: HiUsers,
      label: t("common.navigation.users"),
      href: "/users",
    },
    {
      key: "audits",
      icon: HiDocumentSearch,
      label: t("common.navigation.audits"),
      href: "/audits",
    },
    {
      key: "billing",
      icon: HiCreditCard,
      label: t("common.navigation.billing"),
      href: "/billing",
    },
    {
      key: "plans",
      icon: HiClipboardList,
      label: t("common.navigation.plans"),
      href: "/plans",
    },
    {
      key: "reports",
      icon: HiDocumentReport,
      label: t("common.navigation.reports"),
      href: "/reports",
    },
    {
      key: "supportTickets",
      icon: HiChatAlt,
      label: t("common.navigation.supportTickets"),
      href: "/support-tickets",
    },
    // {
    //   key: "notifications",
    //   icon: HiBell,
    //   label: t("common.navigation.notifications"),
    //   href: "/notifications",
    // },
    // {
    //   key: "settings",
    //   icon: HiCog,
    //   label: t("common.navigation.settings"),
    //   href: "/settings",
    // },
  ];

  // Load collapsed state from localStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem("adminSidebarCollapsed");
    if (saved !== null) {
      setIsCollapsed(saved === "true");
    }
  }, []);

  // Prevent body scroll when mobile sidebar is open
  useEffect(() => {
    if (isMobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileOpen]);

  // Cleanup tooltip timer on unmount
  useEffect(() => {
    return () => {
      if (tooltipTimer) {
        clearTimeout(tooltipTimer);
      }
    };
  }, [tooltipTimer]);

  // Toggle collapse state and save to localStorage
  const toggleCollapse = () => {
    const newState = !isCollapsed;
    setIsCollapsed(newState);
    localStorage.setItem("adminSidebarCollapsed", newState.toString());
  };

  // Handle menu item hover (for tooltip)
  const handleItemMouseEnter = (itemKey, itemLabel) => {
    if (isCollapsed) {
      // Clear any existing timer
      if (tooltipTimer) {
        clearTimeout(tooltipTimer);
      }
      
      // Set timer to show tooltip after delay
      const timer = setTimeout(() => {
        const itemElement = itemRefs.current[itemKey];
        if (itemElement) {
          const rect = itemElement.getBoundingClientRect();
          // Calculate position: right of the icon, vertically centered
          setTooltipPosition({
            top: rect.top + rect.height / 2,
            left: rect.right + 8, // 8px margin (ml-2)
          });
          setTooltipLabel(itemLabel);
          setHoveredItem(itemKey);
          setShowTooltip(true);
        }
      }, 300); // 300ms delay
      
      setTooltipTimer(timer);
    }
  };

  // Handle menu item mouse leave (hide tooltip)
  const handleItemMouseLeave = () => {
    if (tooltipTimer) {
      clearTimeout(tooltipTimer);
      setTooltipTimer(null);
    }
    setShowTooltip(false);
    setHoveredItem(null);
  };

  return (
    <>
      {/* Mobile Sidebar - Overlay */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white/70 backdrop-blur-md border-r border-white/20 shadow-xl
 flex flex-col transform transition-transform duration-300 ease-in-out lg:hidden ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Mobile Header with Close Button */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <Link 
            href="/" 
            className="flex items-center space-x-2 hover:opacity-80 transition-opacity cursor-pointer"
          >
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center flex-shrink-0">
              <svg
                className="w-5 h-5 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13 10V3L4 14h7v7l9-11h-7z"
                />
              </svg>
            </div>
            <span className="text-xl font-semibold text-gray-900 whitespace-nowrap">
              Serpixa Admin
            </span>
          </Link>
          <button
            onClick={onMobileClose}
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Close menu"
          >
            <HiX className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {/* Navigation Menu */}
          <nav className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.href;
              
              return (
                <Link
                  key={item.key}
                  href={item.href}
                  onClick={onMobileClose}
                  className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                    isActive
                      ? "bg-primary text-white shadow-md"
                      : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="font-medium">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>

      {/* Desktop Sidebar - Always Visible */}
      <div className="hidden lg:block relative py-2 pl-3">
        <aside
          className={`${
            isExpanded ? "w-64" : "w-16"
          } bg-white/70 backdrop-blur-md border-r border-white/20 shadow-xl
 rounded-xl  h-[calc(100vh-1rem)] sticky top-2 flex flex-col transition-all duration-300 ease-in-out`}
        >
          <div className={`flex-1 overflow-y-auto overflow-x-hidden ${isExpanded ? "p-4" : "p-2"}`}>
            {/* Logo/Brand */}
            <Link 
              href="/" 
              className={`flex items-center ${isExpanded ? "space-x-2 px-4" : "justify-center px-0"} mb-8 hover:opacity-80 transition-opacity cursor-pointer`}
            >
              <div className="w-8 h-8 bg-primary rounded flex items-center justify-center flex-shrink-0">
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>
              {isExpanded && (
                <span className="text-xl font-semibold text-gray-900 whitespace-nowrap">
                  Serpixa Admin
                </span>
              )}
            </Link>

            {/* Navigation Menu */}
            <nav className="space-y-1">
              {menuItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;
                
                return (
                  <div
                    key={item.key}
                    ref={(el) => (itemRefs.current[item.key] = el)}
                    className="relative"
                    onMouseEnter={() => handleItemMouseEnter(item.key, item.label)}
                    onMouseLeave={handleItemMouseLeave}
                  >
                    <Link
                      href={item.href}
                      className={`flex items-center ${
                        isExpanded ? "space-x-3 px-4" : "justify-center px-0"
                      } py-3 rounded-lg transition-all duration-200 ${
                        isActive
                          ? "bg-primary/90 text-white shadow-md"
                          : "text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                      }`}
                    >
                      <Icon className="w-5 h-5 flex-shrink-0" />
                      {isExpanded && (
                        <span className="font-medium whitespace-nowrap">{item.label}</span>
                      )}
                    </Link>
                  </div>
                );
              })}
            </nav>
          </div>
        </aside>
        
        {/* Tooltip - Rendered outside overflow container with fixed positioning */}
        {showTooltip && isCollapsed && (
          <div
            className="fixed z-[9999] pointer-events-none"
            style={{
              top: `${tooltipPosition.top}px`,
              left: `${tooltipPosition.left}px`,
              transform: 'translateY(-50%)',
            }}
          >
            <div className="bg-black text-white text-sm font-medium px-3 py-2 rounded-lg shadow-lg whitespace-nowrap relative">
              {tooltipLabel}
              {/* Arrow pointing to icon */}
              <div className="absolute right-full top-1/2 -translate-y-1/2">
                <div className="border-4 border-transparent border-r-black"></div>
              </div>
            </div>
          </div>
        )}
      
        {/* Desktop Toggle Button - Positioned on the edge */}
        <button
          onClick={toggleCollapse}
          className="fixed top-4 w-6 h-6 bg-white border border-gray-300 rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-all duration-300 text-gray-600 hover:text-gray-900 z-60"
          style={{
            left: isExpanded ? 'calc(256px + 0.5rem - 12px)' : 'calc(64px + 0.5rem - 12px)'
          }}
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          title={isCollapsed ? "Expand navigation" : "Collapse navigation"}
        >
          {isCollapsed ? (
            <HiChevronRight className="w-4 h-4" />
          ) : (
            <HiChevronLeft className="w-4 h-4" />
          )}
        </button>
      </div>
    </>
  );
}

