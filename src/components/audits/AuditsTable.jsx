"use client";
import { HiDotsVertical, HiEye, HiCheckCircle, HiXCircle, HiClock, HiExternalLink } from "react-icons/hi";
import { formatRelativeTime, formatDate } from "@/data/auditsData";

/**
 * AuditsTable - Main table component displaying audits
 */
export default function AuditsTable({ audits, onAuditClick, onActionClick }) {
  const getStatusBadge = (status) => {
    const configs = {
      completed: {
        bg: "bg-green-50",
        text: "text-green-700",
        border: "border-green-200",
        icon: HiCheckCircle,
        label: "Completed"
      },
      pending: {
        bg: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-200",
        icon: HiClock,
        label: "Pending"
      },
      failed: {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
        icon: HiXCircle,
        label: "Failed"
      }
    };

    const config = configs[status] || configs.pending;
    const Icon = config.icon;

    return (
      <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold border ${config.bg} ${config.text} ${config.border}`}>
        <Icon className="w-3 h-3" />
        {config.label}
      </span>
    );
  };

  const getTypeBadge = (type) => {
    const configs = {
      seo: { bg: "bg-blue-100", text: "text-blue-700", label: "SEO" },
      geo: { bg: "bg-green-100", text: "text-green-700", label: "GEO" },
      gbp: { bg: "bg-purple-100", text: "text-purple-700", label: "GBP" }
    };

    const config = configs[type] || configs.seo;

    return (
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getScoreDisplay = (audit) => {
    if (audit.status !== "completed") return "—";
    
    if (audit.type === "seo" || audit.type === "gbp") {
      return `${audit.score || audit.type === "gbp" ? audit.score : "N/A"}/100`;
    } else if (audit.type === "geo") {
      return `${audit.localVisibilityScore || "N/A"}/100`;
    }
    return "N/A";
  };

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Type
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                User
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Target
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Score
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Date
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {audits.map((audit) => (
              <tr
                key={audit.id}
                className="hover:bg-gray-50/50 transition-colors cursor-pointer"
                onClick={() => onAuditClick(audit)}
              >
                {/* Type */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {getTypeBadge(audit.type)}
                </td>

                {/* User */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{audit.userName}</div>
                    <div className="text-sm text-gray-500">{audit.userEmail}</div>
                  </div>
                </td>

                {/* Target */}
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900">
                    {audit.type === "seo" ? (
                      <div>
                        <div className="font-medium truncate max-w-xs">{audit.url}</div>
                        <div className="text-gray-500 text-xs mt-1">Keyword: {audit.keyword}</div>
                      </div>
                    ) : audit.type === "geo" ? (
                      <div>
                        <div className="font-medium">{audit.businessName}</div>
                        <div className="text-gray-500 text-xs mt-1">{audit.location}</div>
                        <div className="text-gray-500 text-xs">Keyword: {audit.keyword}</div>
                      </div>
                    ) : (
                      <div>
                        <div className="font-medium">{audit.businessName}</div>
                        <div className="text-gray-500 text-xs mt-1">{audit.location}</div>
                      </div>
                    )}
                  </div>
                </td>

                {/* Score */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-semibold text-gray-900">
                    {getScoreDisplay(audit)}
                  </div>
                </td>

                {/* Status */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onActionClick(audit, "status");
                    }}
                  >
                    {getStatusBadge(audit.status)}
                  </button>
                </td>

                {/* Date */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatRelativeTime(audit.createdAt)}
                </td>

                {/* Actions */}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onActionClick(audit, "menu");
                    }}
                    className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-lg hover:bg-gray-100"
                  >
                    <HiDotsVertical className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {audits.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">No audits found</p>
        </div>
      )}
    </div>
  );
}

