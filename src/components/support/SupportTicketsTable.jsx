"use client";
import { useTranslation } from "@/i18n/context";

/**
 * SupportTicketsTable - Table of support requests from users
 * @param {Object[]} tickets - Array of { _id, subject, email, message, name, user_id?, createdAt }
 */
export default function SupportTicketsTable({ tickets }) {
  const { t } = useTranslation();

  const formatDate = (dateStr) => {
    if (!dateStr) return "—";
    try {
      return new Date(dateStr).toLocaleString(undefined, {
        dateStyle: "medium",
        timeStyle: "short",
      });
    } catch {
      return "—";
    }
  };

  const getFromLabel = (ticket) => {
    const name = ticket.name || ticket.user_id?.name;
    const email = ticket.email || ticket.user_id?.email;
    if (name && email) return `${name} (${email})`;
    if (name) return name;
    if (email) return email;
    return "—";
  };

  const truncate = (str, max = 80) => {
    if (!str || typeof str !== "string") return "—";
    return str.length <= max ? str : str.slice(0, max).trim() + "…";
  };

  return (
    <div className="bg-white/60 backdrop-blur-sm rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50/50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {t("supportTickets.table.subject")}
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {t("supportTickets.table.from")}
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider">
                {t("supportTickets.table.message")}
              </th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider whitespace-nowrap">
                {t("supportTickets.table.date")}
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {tickets.map((ticket) => (
              <tr
                key={ticket._id}
                className="hover:bg-gray-50/50 transition-colors"
              >
                <td className="px-6 py-4">
                  <div className="text-sm font-medium text-gray-900 max-w-xs truncate">
                    {ticket.subject || "—"}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-700 max-w-[220px] truncate" title={getFromLabel(ticket)}>
                    {getFromLabel(ticket)}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-600 max-w-md truncate" title={ticket.message}>
                    {truncate(ticket.message, 100)}
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {formatDate(ticket.createdAt)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {(!tickets || tickets.length === 0) && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-sm">{t("supportTickets.noData")}</p>
        </div>
      )}
    </div>
  );
}
