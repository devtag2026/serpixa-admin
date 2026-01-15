"use client";
import { useState } from "react";
import { HiX, HiExclamationCircle } from "react-icons/hi";
import { useTranslation } from "@/i18n/context";


export default function SuspendUserModal({ 
  isOpen, 
  onClose, 
  user, 
  onConfirm, 
  isPending = false 
}) {
  const { t } = useTranslation();
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState({});

  if (!isOpen) return null;

  const validateReason = (value) => {
    if (!value || value.trim().length === 0) {
      return t("users.suspendUser.reasonRequiredError");
    }
    if (value.trim().length < 5) {
      return t("users.suspendUser.reasonMinLengthError");
    }
    if (value.trim().length > 500) {
      return t("users.suspendUser.reasonMaxLengthError");
    }
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const error = validateReason(reason);
    
    if (error) {
      setErrors({ reason: error });
      return;
    }

    onConfirm(user.id, reason.trim());
    setReason("");
    setErrors({});
  };

  const handleClose = () => {
    setReason("");
    setErrors({});
    onClose();
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-[80] flex items-center justify-center p-4"
        onClick={handleClose}
      >
        {/* Modal */}
        <div
          className="bg-white rounded-xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto scrollbar-hide"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-red-50 to-red-100/50">
            <div className="flex items-center gap-4">
              <div className="flex-shrink-0 flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                <HiExclamationCircle className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">{t("users.suspendUser.title")}</h2>
                <p className="text-sm text-gray-600 mt-1">{user?.name || user?.email}</p>
              </div>
            </div>
            <button
              onClick={handleClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-white/80 rounded-lg transition-colors"
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <form onSubmit={handleSubmit}>
            <div className="p-6">
              <div className="mb-4">
                <p className="text-sm text-gray-600">
                  {t("users.suspendUser.confirmMessage", { name: user?.name || user?.email })}
                </p>
              </div>

              <div>
                <label htmlFor="reason" className="block text-sm font-semibold text-gray-700 mb-2">
                  {t("users.suspendUser.reasonLabel")} <span className="text-red-500">{t("users.suspendUser.reasonRequired")}</span>
                </label>
                <textarea
                  id="reason"
                  rows={4}
                  value={reason}
                  onChange={(e) => {
                    setReason(e.target.value);
                    if (errors.reason) {
                      setErrors({ ...errors, reason: null });
                    }
                  }}
                  className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-none bg-white transition-all ${
                    errors.reason ? "border-red-300" : "border-gray-200"
                  }`}
                  placeholder={t("users.suspendUser.reasonPlaceholder")}
                  disabled={isPending}
                />
                {errors.reason && (
                  <p className="mt-1 text-sm text-red-600">{errors.reason}</p>
                )}
                <p className="mt-1 text-xs text-gray-500">
                  {t("users.suspendUser.charactersCount", { count: reason.length })}
                </p>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50/50">
              <button
                type="button"
                onClick={handleClose}
                disabled={isPending}
                className="px-6 py-2.5 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 rounded-lg transition-all disabled:opacity-50"
              >
                {t("users.suspendUser.cancel")}
              </button>
              <button
                type="submit"
                disabled={isPending}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isPending ? (
                  <>
                    <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    {t("users.suspendUser.suspending")}
                  </>
                ) : (
                  t("users.suspendUser.suspendUser")
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  );
}