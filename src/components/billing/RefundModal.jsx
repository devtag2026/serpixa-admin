"use client";
import { HiX, HiExclamationCircle } from "react-icons/hi";
import { useState } from "react";
import { formatCurrency } from "@/data/billingData";

/**
 * RefundModal - Modal for processing refunds
 */
export default function RefundModal({ subscription, isOpen, onClose, onProcessRefund, isPending = false }) {
  const [refundAmount, setRefundAmount] = useState("");
  const [refundReason, setRefundReason] = useState("");
  const [refundType, setRefundType] = useState("full"); // "full" or "partial"
  const [errors, setErrors] = useState({});

  if (!isOpen || !subscription) return null;

  const maxRefundAmount = subscription.lastPaymentAmount || subscription.price;
  const fullRefundAmount = maxRefundAmount;

  const validateReason = (value) => {
    if (!value || value.trim().length === 0) {
      return "Refund reason is required";
    }
    if (value.trim().length < 5) {
      return "Reason must be at least 5 characters";
    }
    return null;
  };

  const validateAmount = (value) => {
    const amount = parseFloat(value);
    if (isNaN(amount) || amount <= 0) {
      return "Amount must be a positive number";
    }
    if (amount > maxRefundAmount) {
      return `Amount cannot exceed ${formatCurrency(maxRefundAmount, subscription.currency)}`;
    }
    return null;
  };

  const handleProcess = (e) => {
    e.preventDefault();

    // Validate reason
    const reasonError = validateReason(refundReason);
    if (reasonError) {
      setErrors({ reason: reasonError });
      return;
    }

    // Validate amount for partial refund
    if (refundType === "partial") {
      const amountError = validateAmount(refundAmount);
      if (amountError) {
        setErrors({ amount: amountError });
        return;
      }
    }

    // Clear errors
    setErrors({});

    // Call parent handler (full refund: amount = undefined)
    const amount = refundType === "full" ? undefined : parseFloat(refundAmount);
    onProcessRefund(subscription.id, amount, refundReason.trim());
  };

  const handleClose = () => {
    // Reset form on close
    setRefundAmount("");
    setRefundReason("");
    setRefundType("full");
    setErrors({});
    onClose();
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
          className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto scrollbar-hide"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Process Refund</h2>
              <p className="text-sm text-gray-500 mt-1">{subscription.userName}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <form onSubmit={handleProcess}>
          <div className="p-6 space-y-4">
            {/* Warning */}
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <HiExclamationCircle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-amber-900">Refund Warning</p>
                  <p className="text-xs text-amber-700 mt-1">
                    This action will process a refund through Stripe. The refund will be issued to the customer's original payment method.
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Info */}
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">Last Payment Amount</span>
                <span className="text-lg font-bold text-gray-900">
                  {formatCurrency(maxRefundAmount, subscription.currency)}
                </span>
              </div>
              <div className="flex justify-between items-center text-xs text-gray-500">
                <span>Payment Date</span>
                <span>{subscription.lastPaymentDate ? new Date(subscription.lastPaymentDate).toLocaleDateString() : "N/A"}</span>
              </div>
            </div>

            {/* Refund Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Refund Type</label>
              <div className="flex gap-3">
                <button
                  onClick={() => setRefundType("full")}
                  className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                    refundType === "full"
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="text-sm font-semibold">Full Refund</div>
                  <div className="text-xs text-gray-500 mt-1">
                    {formatCurrency(fullRefundAmount, subscription.currency)}
                  </div>
                </button>
                <button
                  onClick={() => setRefundType("partial")}
                  className={`flex-1 px-4 py-3 rounded-lg border-2 transition-all ${
                    refundType === "partial"
                      ? "border-primary bg-primary/5 text-primary"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="text-sm font-semibold">Partial Refund</div>
                  <div className="text-xs text-gray-500 mt-1">Custom amount</div>
                </button>
              </div>
            </div>

            {/* Partial Refund Amount */}
            {refundType === "partial" && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Refund Amount <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                    {subscription.currency === "USD" ? "$" : subscription.currency}
                  </span>
                  <input
                    type="number"
                    min="0"
                    max={maxRefundAmount}
                    step="0.01"
                    value={refundAmount}
                    onChange={(e) => {
                      setRefundAmount(e.target.value);
                      if (errors.amount) {
                        setErrors({ ...errors, amount: null });
                      }
                    }}
                    placeholder="0.00"
                    disabled={isPending}
                    className={`w-full pl-8 pr-4 py-2 border-2 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary ${
                      errors.amount ? "border-red-300" : "border-gray-200"
                    }`}
                  />
                </div>
                {errors.amount && (
                  <p className="mt-1 text-sm text-red-600">{errors.amount}</p>
                )}
                <p className="text-xs text-gray-500 mt-1">
                  Maximum: {formatCurrency(maxRefundAmount, subscription.currency)}
                </p>
              </div>
            )}

            {/* Reason */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Refund <span className="text-red-500">*</span>
              </label>
              <textarea
                value={refundReason}
                onChange={(e) => {
                  setRefundReason(e.target.value);
                  if (errors.reason) {
                    setErrors({ ...errors, reason: null });
                  }
                }}
                placeholder="Enter reason for refund (minimum 5 characters)..."
                rows={3}
                disabled={isPending}
                className={`w-full px-4 py-3 border-2 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary resize-none ${
                  errors.reason ? "border-red-300" : "border-gray-200"
                }`}
                required
              />
              {errors.reason && (
                <p className="mt-1 text-sm text-red-600">{errors.reason}</p>
              )}
              <p className="text-xs text-gray-500 mt-1">
                Minimum 5 characters required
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
              Cancel
            </button>
            <button
              type="submit"
              disabled={
                isPending ||
                !refundReason ||
                refundReason.trim().length < 5 ||
                (refundType === "partial" && (!refundAmount || parseFloat(refundAmount) <= 0 || parseFloat(refundAmount) > maxRefundAmount))
              }
              className="px-6 py-2.5 text-sm font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isPending ? (
                <>
                  <div className="inline-block animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Processing...
                </>
              ) : (
                "Process Refund"
              )}
            </button>
          </div>
          </form>
        </div>
      </div>
    </>
  );
}

