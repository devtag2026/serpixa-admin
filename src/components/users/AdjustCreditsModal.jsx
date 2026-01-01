"use client";
import { HiX, HiTrendingUp, HiTrendingDown } from "react-icons/hi";
import { useState, useEffect } from "react";

/**
 * AdjustCreditsModal - Modal for adjusting user credits
 */
export default function AdjustCreditsModal({ user, isOpen, onClose, onSave, isPending = false }) {
  const [credits, setCredits] = useState({
    seo: user?.credits?.seo?.remaining || 0,
    geo: user?.credits?.geo?.remaining || 0,
    gbp: user?.credits?.gbp?.remaining || 0,
    ai: user?.credits?.ai?.remaining || 0
  });
  const [reason, setReason] = useState("");

  // Reset credits when user changes
  useEffect(() => {
    if (user) {
      setCredits({
        seo: user.credits?.seo?.remaining || 0,
        geo: user.credits?.geo?.remaining || 0,
        gbp: user.credits?.gbp?.remaining || 0,
        ai: user.credits?.ai?.remaining || 0
      });
      setReason("");
    }
  }, [user]);

  if (!isOpen || !user) return null;

  const handleSave = () => {
    onSave(user.id, credits, reason);
    onClose();
  };

  const handleCreditChange = (type, value) => {
    setCredits(prev => ({
      ...prev,
      [type]: Math.max(0, parseInt(value) || 0)
    }));
  };

  const creditTypes = [
    {
      key: "seo",
      label: "SEO",
      current: user.credits?.seo?.remaining || 0,
      total: user.credits?.seo?.total || 0
    },
    {
      key: "geo",
      label: "GEO",
      current: user.credits?.geo?.remaining || 0,
      total: user.credits?.geo?.total || 0
    },
    {
      key: "gbp",
      label: "GBP",
      current: user.credits?.gbp?.remaining || 0,
      total: user.credits?.gbp?.total || 0
    },
    {
      key: "ai",
      label: "AI",
      current: user.credits?.ai?.remaining || 0,
      total: user.credits?.ai?.total || 0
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
              <h2 className="text-2xl font-bold text-gray-900">Adjust Credits</h2>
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
                const newValue = credits[creditType.key];
                const change = getChangeIndicator(creditType.current, newValue);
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
                      max={creditType.total}
                      value={newValue}
                      onChange={(e) => handleCreditChange(creditType.key, e.target.value)}
                      className="w-full px-4 py-3 rounded-lg border-2 border-gray-200 bg-white focus:ring-2 focus:ring-primary focus:border-primary transition-all font-semibold text-gray-900"
                      placeholder="Enter amount"
                    />
                    <div className="mt-1.5 flex items-center justify-between text-xs">
                      <span className="text-gray-500">
                        Current: {creditType.current.toLocaleString()} / Max: {creditType.total.toLocaleString()}
                      </span>
                      {newValue > creditType.total && (
                        <span className="text-red-600 font-medium">Exceeds limit!</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Reason Section */}
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Reason for Adjustment <span className="text-gray-400 font-normal">(Optional)</span>
              </label>
              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Add a reason for this credit adjustment..."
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
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={isPending}
              className="px-6 py-2.5 text-sm font-semibold text-white bg-primary hover:bg-primary/90 rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isPending ? (
                <>
                  <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Saving...
                </>
              ) : (
                "Save Changes"
              )}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

