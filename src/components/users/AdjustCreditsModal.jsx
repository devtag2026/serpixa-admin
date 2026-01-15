"use client";
import { HiX, HiTrendingUp, HiTrendingDown } from "react-icons/hi";
import { useState, useEffect } from "react";
import { useTranslation } from "@/i18n/context";

/**
 * AdjustCreditsModal - Modal for adjusting user credits
 */
export default function AdjustCreditsModal({ user, isOpen, onClose, onSave, isPending = false }) {
  const { t } = useTranslation();
  const [credits, setCredits] = useState({
    seo: "",
    geo: "",
    gbp: "",
    ai: ""
  });
  const [reason, setReason] = useState("");

  // Reset credits when user changes
  useEffect(() => {
    if (user) {
      const currentSeo = user.credits?.seo?.total || 0;
      const currentGeo = user.credits?.geo?.total || 0;
      const currentGbp = user.credits?.gbp?.total || 0;
      const currentAi = user.credits?.ai?.total || 0;
      
      setCredits({
        seo: currentSeo > 0 ? currentSeo.toString() : "",
        geo: currentGeo > 0 ? currentGeo.toString() : "",
        gbp: currentGbp > 0 ? currentGbp.toString() : "",
        ai: currentAi > 0 ? currentAi.toString() : ""
      });
      setReason("");
    }
  }, [user]);

  if (!isOpen || !user) return null;

  const handleSave = () => {
    // Convert string values to numbers (default to 0 if empty)
    const numericCredits = {
      seo: parseInt(credits.seo) || 0,
      geo: parseInt(credits.geo) || 0,
      gbp: parseInt(credits.gbp) || 0,
      ai: parseInt(credits.ai) || 0
    };
    onSave(user.id, numericCredits, reason);
    onClose();
  };

  const handleCreditChange = (type, value) => {
    // Allow empty string or valid numbers
    if (value === "" || (!isNaN(value) && value >= 0)) {
      setCredits(prev => ({
        ...prev,
        [type]: value
      }));
    }
  };

  const creditTypes = [
    {
      key: "seo",
      label: t("users.adjustCredits.seoCredits"),
      current: user.credits?.seo?.total || 0  // Changed from 'total' to 'current' for consistency
    },
    {
      key: "geo",
      label: t("users.adjustCredits.geoCredits"),
      current: user.credits?.geo?.total || 0  // Changed from 'total' to 'current'
    },
    {
      key: "gbp",
      label: t("users.adjustCredits.gbpCredits"),
      current: user.credits?.gbp?.total || 0  // Changed from 'total' to 'current'
    },
    {
      key: "ai",
      label: t("users.adjustCredits.aiCredits"),
      current: user.credits?.ai?.total || 0   // Changed from 'total' to 'current'
    }
  ];

  const getChangeIndicator = (current, newValue) => {
    const diff = newValue - current;
    if (diff > 0) {
      return { icon: HiTrendingUp, color: "text-green-600", text: `+${diff}` };
    } else if (diff < 0) {
      return { icon: HiTrendingDown, color: "text-red-600", text: `${diff}` };
    }
    return null;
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
          className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto scrollbar-hide"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-primary/5 to-primary/10">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{t("users.adjustCredits.title")}</h2>
              <p className="text-sm text-gray-600 mt-1">{user.name}</p>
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
            {/* Credits Grid - 2 columns */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              {creditTypes.map((creditType) => {
                const newValueStr = credits[creditType.key] || "";
                const newValueNum = parseInt(newValueStr) || 0;
                const currentValue = creditType.current || 0;
                const change = getChangeIndicator(currentValue, newValueNum);
                const ChangeIcon = change?.icon;

                return (
                  <div key={creditType.key}>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-sm font-semibold text-gray-700 uppercase">
                        {creditType.label} Credits
                      </label>
                      {change && (
                        <div className={`flex items-center gap-1 ${change.color}`}>
                          <ChangeIcon className="w-4 h-4" />
                          <span className="text-sm font-semibold">{change.text}</span>
                        </div>
                      )}
                    </div>
                    <input
                      type="number"
                      min="0"
                      value={newValueStr}
                      onChange={(e) => handleCreditChange(creditType.key, e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 bg-white focus:ring-2 focus:ring-primary focus:border-primary transition-all font-semibold text-gray-900"
                      placeholder="0"
                    />
                    <div className="mt-1.5 flex items-center justify-between text-xs">
                      <span className="text-gray-500">
                       {t("users.adjustCredits.current", { value: currentValue.toLocaleString() })}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Reason Section */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                {t("users.adjustCredits.reasonLabel")} <span className="text-gray-400 font-normal">{t("users.adjustCredits.reasonOptional")}</span>
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={t("users.adjustCredits.reasonPlaceholder")}
                rows={3}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-none bg-white transition-all"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200 bg-gray-50/50">
            <button
              onClick={onClose}
              className="px-6 py-2.5 text-sm font-semibold text-gray-700 bg-white border-2 border-gray-200 hover:bg-gray-50 hover:border-gray-300 rounded-lg transition-all"
            >
              {t("users.adjustCredits.cancel")}
            </button>
            <button
              onClick={handleSave}
              disabled={isPending}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary/90 rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isPending ? (
                <>
                  <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  {t("users.adjustCredits.saving")}
                </>
              ) : (
                t("users.adjustCredits.saveChanges")
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

