"use client";
import { 
  HiUsers, 
  HiDocumentSearch, 
  HiCreditCard, 
  HiCog,
  HiExternalLink,
  HiClipboardList,
  HiDocumentReport
} from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

/**
 * QuickActions - Modern vertical quick admin action panel
 */
export default function QuickActions() {
  const { t } = useTranslation();
  
  const actions = [
    { label: t("dashboard.quickActions.viewAllUsers"), icon: HiUsers, href: "/users", gradient: "from-blue-400 to-blue-600" },
    { label: t("dashboard.quickActions.viewAllAudits"), icon: HiDocumentSearch, href: "/audits", gradient: "from-green-400 to-green-600" },
    { label: t("dashboard.quickActions.adjustUserCredits"), icon: HiCreditCard, href: "/users/credits", gradient: "from-purple-400 to-purple-600" },
    { label: t("dashboard.quickActions.viewPlans"), icon: HiClipboardList, href: "/plans", gradient: "from-orange-400 to-orange-600" },
    { label: t("dashboard.quickActions.viewReports"), icon: HiDocumentReport, href: "/reports", gradient: "from-indigo-400 to-indigo-600" },
    // { label: "Open Stripe Dashboard", icon: HiExternalLink, href: "https://dashboard.stripe.com", external: true, gradient: "from-indigo-400 to-indigo-600" },
    // { label: "System Settings", icon: HiCog, href: "/settings", gradient: "from-gray-400 to-gray-600" },
  ];

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl p-6 shadow-sm border border-gray-100">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">{t("dashboard.quickActions.title")}</h3>
      
      <div className="space-y-3">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <a
              key={index}
              href={action.href}
              target={action.external ? "_blank" : undefined}
              rel={action.external ? "noopener noreferrer" : undefined}
              className="flex items-center gap-3 p-2 rounded-lg bg-white/50 hover:bg-white transition-colors group"
            >
              <div className={`w-10 h-10 flex items-center justify-center rounded-lg text-white bg-gradient-to-br ${action.gradient} shadow-md group-hover:scale-110 transition-transform duration-300`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-sm font-medium text-gray-700 group-hover:text-gray-900">
                {action.label}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
