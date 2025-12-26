"use client";
import { HiDotsVertical, HiCheckCircle, HiXCircle, HiMail, HiEye, HiCursorClick } from "react-icons/hi";
import { formatRelativeTime, formatDate } from "@/data/notificationsData";

/**
 * NotificationsTable - Main table component displaying email logs
 */
export default function NotificationsTable({ emails, onEmailClick, onActionClick }) {
  const getStatusBadge = (status) => {
    const configs = {
      sent: {
        bg: "bg-green-50",
        text: "text-green-700",
        border: "border-green-200",
        icon: HiCheckCircle,
        label: "Sent"
      },
      failed: {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
        icon: HiXCircle,
        label: "Failed"
      }
    };

    const config = configs[status] || configs.sent;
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
      welcome: { bg: "bg-blue-100", text: "text-blue-700", label: "Welcome" },
      renewal: { bg: "bg-amber-100", text: "text-amber-700", label: "Renewal" },
      low_credits: { bg: "bg-orange-100", text: "text-orange-700", label: "Low Credits" },
      audit_completed: { bg: "bg-purple-100", text: "text-purple-700", label: "Audit Completed" }
    };

    const config = configs[type] || configs.welcome;

    return (
      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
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
                Recipient
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Subject
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Engagement
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Sent At
              </th>
              <th className="px-6 py-3 text-right text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {emails.map((email) => (
              <tr
                key={email.id}
                className="hover:bg-gray-50/50 transition-colors cursor-pointer"
                onClick={() => onEmailClick(email)}
              >
                {/* Type */}
                <td className="px-6 py-4 whitespace-nowrap">
                  {getTypeBadge(email.type)}
                </td>

                {/* Recipient */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div>
                    <div className="text-sm font-medium text-gray-900">{email.recipientName}</div>
                    <div className="text-sm text-gray-500">{email.recipient}</div>
                  </div>
                </td>

                {/* Subject */}
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 max-w-xs truncate">
                    {email.subject}
                  </div>
                </td>

                {/* Status */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onActionClick(email, "status");
                    }}
                  >
                    {getStatusBadge(email.status)}
                  </button>
                </td>

                {/* Engagement */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center gap-3">
                    {email.openedAt ? (
                      <div className="flex items-center gap-1 text-green-600" title={`Opened ${formatRelativeTime(email.openedAt)}`}>
                        <HiEye className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-gray-300" title="Not opened">
                        <HiEye className="w-4 h-4" />
                      </div>
                    )}
                    {email.clickedAt ? (
                      <div className="flex items-center gap-1 text-blue-600" title={`Clicked ${formatRelativeTime(email.clickedAt)}`}>
                        <HiCursorClick className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-gray-300" title="Not clicked">
                        <HiCursorClick className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                </td>

                {/* Sent At */}
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatRelativeTime(email.sentAt)}
                </td>

                {/* Actions */}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onActionClick(email, "menu");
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

      {emails.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">No emails found</p>
        </div>
      )}
    </div>
  );
}

