"use client";
import { useState, useMemo } from "react";
import AdminLayout from "@/components/layout/AdminLayout";
import SupportTicketsTable from "@/components/support/SupportTicketsTable";
import { useSupportTickets } from "@/hooks/support/useSupportTickets";
import { HiExclamationCircle } from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

export default function SupportTicketsPage() {
  const { t } = useTranslation();
  const [currentPage, setCurrentPage] = useState(1);

  const { data, isLoading, isError, error } = useSupportTickets({
    page: currentPage,
    limit: 20,
    sort: "createdAt",
    order: "desc",
  });

  const { tickets = [], pagination } = useMemo(() => {
    if (!data) return { tickets: [], pagination: null };
    return {
      tickets: data.data || [],
      pagination: data.pagination || null,
    };
  }, [data]);

  const totalPages = pagination?.pages ?? 1;

  return (
    <AdminLayout
      title={t("supportTickets.title")}
      subtitle={t("supportTickets.subtitle")}
    >
      <div className="space-y-6">
        {/* Loading */}
        {isLoading && (
          <div className="bg-white/60 backdrop-blur-sm rounded-xl p-12 shadow-sm border border-gray-100 flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4" />
              <p className="text-gray-600">{t("supportTickets.loading")}</p>
            </div>
          </div>
        )}

        {/* Error */}
        {isError && !isLoading && (
          <div className="bg-red-50 border border-red-200 rounded-xl p-6">
            <div className="flex items-start gap-3">
              <HiExclamationCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-red-800 font-semibold mb-1">
                  {t("supportTickets.error")}
                </h3>
                <p className="text-red-600 text-sm">
                  {error?.response?.data?.message ||
                    error?.message ||
                    t("supportTickets.error")}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Table */}
        {!isLoading && !isError && (
          <div className="flex flex-col gap-4">
            <SupportTicketsTable tickets={tickets} />

            {/* Pagination */}
            {pagination && totalPages > 1 && (
              <div className="bg-white/60 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-gray-100 flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  {t("supportTickets.pagination.showing", {
                    start: (pagination.page - 1) * pagination.limit + 1,
                    end: Math.min(
                      pagination.page * pagination.limit,
                      pagination.total
                    ),
                    total: pagination.total,
                  })}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    disabled={pagination.page <= 1}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t("supportTickets.pagination.previous")}
                  </button>
                  <button
                    onClick={() =>
                      setCurrentPage((p) => Math.min(totalPages, p + 1))
                    }
                    disabled={pagination.page >= totalPages}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {t("supportTickets.pagination.next")}
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </AdminLayout>
  );
}
