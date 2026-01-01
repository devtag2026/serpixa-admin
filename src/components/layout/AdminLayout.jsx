"use client";
import { useState } from "react";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Sidebar from "./Sidebar";
import Header from "./Header";
import { HiMenu } from "react-icons/hi";

/**
 * AdminLayout - Layout wrapper for admin pages
 * Includes:
 * - ProtectedRoute wrapper for authentication
 * - Sidebar navigation (responsive: hamburger on mobile, always visible on desktop)
 * - Mobile menu state management
 * - Content area with proper spacing
 * - Dynamic header with title and subtitle
 */
export default function AdminLayout({ 
  children,
  title = "Dashboard",
  subtitle = "Welcome to admin panel"
}) {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  const closeMobileSidebar = () => {
    setIsMobileSidebarOpen(false);
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen flex">
      {/* Mobile Backdrop Overlay */}
      {isMobileSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300"
          onClick={closeMobileSidebar}
        />
      )}

      {/* Sidebar */}
      <Sidebar 
        isMobileOpen={isMobileSidebarOpen}
        onMobileClose={closeMobileSidebar}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:ml-0">
        {/* Mobile Top Bar with Hamburger */}
        <div className="lg:hidden bg-white/80 backdrop-blur-sm border-b border-gray-200 px-4 py-3 flex items-center z-30 sticky top-0">
          <button
            onClick={toggleMobileSidebar}
            className="p-2 text-gray-700 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
            aria-label="Open menu"
          >
            <HiMenu className="w-6 h-6" />
          </button>
          <span className="ml-3 text-lg font-semibold text-gray-900">
            Serpixa Admin
          </span>
        </div>

        {/* Desktop Header */}
        <div className="hidden lg:block">
          <Header 
            notificationCount={0}
            title={title}
            subtitle={subtitle}
          />
        </div>

        {/* Content area */}
        <main className="flex-1 overflow-y-auto ">
          <div className="max-w-7xl mx-auto px-4 py-2 sm:px-6 lg:px-8 lg:py-6">
            {children}
          </div>
        </main>
      </div>
      </div>
    </ProtectedRoute>
  );
}

