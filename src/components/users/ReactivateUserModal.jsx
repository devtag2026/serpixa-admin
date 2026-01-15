"use client";
import { HiX, HiCheckCircle } from "react-icons/hi";
import { useTranslation } from "@/i18n/context";

/**
 * ReactivateUserModal - Modal for reactivating a suspended user account
 */
export default function ReactivateUserModal({ 
  isOpen, 
  onClose, 
  user, 
  onConfirm, 
  isPending = false 
}) {
  const { t } = useTranslation();
  
  if (!isOpen || !user) return null;

  const handleConfirm = () => {
    onConfirm(user.id);
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-[80] flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Modal */}
        <div
          className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto scrollbar-hide"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-green-50 to-green-100/50">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                <HiCheckCircle className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{t("users.reactivateUser.title")}</h2>
                <p className="text-sm text-gray-600 mt-1">{user?.name || user?.email}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white/80 rounded-lg transition-colors"
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-4">
              <p className="text-sm text-gray-600">
                {t("users.reactivateUser.confirmMessage", { name: user?.name || user?.email })}
              </p>
            </div>

            {user?.suspendedAt && (
              <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm text-gray-600">{t("users.reactivateUser.suspendedAt")}</span>
                  <span className="text-sm font-medium text-gray-900">
                    {new Date(user.suspendedAt).toLocaleDateString()} {new Date(user.suspendedAt).toLocaleTimeString()}
                  </span>
                </div>
                {user?.suspensionReason && (
                  <div className="mt-3 pt-3 border-t border-gray-200">
                    <span className="text-sm text-gray-600 block mb-1">{t("users.reactivateUser.suspensionReason")}</span>
                    <span className="text-sm text-gray-900">{user.suspensionReason}</span>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50/50">
            <button
              type="button"
              onClick={onClose}
              disabled={isPending}
              className="px-6 py-2.5 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 rounded-lg transition-all disabled:opacity-50"
            >
              {t("users.reactivateUser.cancel")}
            </button>
            <button
              type="button"
              onClick={handleConfirm}
              disabled={isPending}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isPending ? (
                <>
                  <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {t("users.reactivateUser.reactivating")}
                </>
              ) : (
                t("users.reactivateUser.reactivateUser")
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

