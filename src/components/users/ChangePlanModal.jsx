"use client";
import { HiX, HiCheck } from "react-icons/hi";
import { useState } from "react";

/**
 * ChangePlanModal - Modal for changing user plan
 */
export default function ChangePlanModal({ user, isOpen, onClose, onSave }) {
  const [selectedPlan, setSelectedPlan] = useState(user?.planId || "basic");

  if (!isOpen || !user) return null;

  const plans = [
    {
      id: "basic",
      name: "Basic",
      price: "$29/month",
      features: ["100 SEO credits", "50 GEO credits", "30 GBP credits", "20 AI credits"]
    },
    {
      id: "pro",
      name: "Pro",
      price: "$99/month",
      features: ["1,000 SEO credits", "500 GEO credits", "300 GBP credits", "200 AI credits"]
    },
    {
      id: "enterprise",
      name: "Enterprise",
      price: "$299/month",
      features: ["5,000 SEO credits", "2,500 GEO credits", "1,500 GBP credits", "1,000 AI credits"]
    }
  ];

  const handleSave = () => {
    onSave(user.id, selectedPlan);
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
          className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto scrollbar-hide"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Change Plan</h2>
              <p className="text-sm text-gray-500 mt-1">{user.name}</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <HiX className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6">
            <div className="mb-4">
              <p className="text-sm text-gray-600">Current Plan: <span className="font-semibold text-gray-900">{user.plan}</span></p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {plans.map((plan) => (
                <button
                  key={plan.id}
                  onClick={() => setSelectedPlan(plan.id)}
                  className={`p-4 border-2 rounded-lg text-left transition-all ${
                    selectedPlan === plan.id
                      ? "border-primary bg-primary/5"
                      : "border-gray-200 hover:border-gray-300"
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-gray-900">{plan.name}</h3>
                    {selectedPlan === plan.id && (
                      <HiCheck className="w-5 h-5 text-primary" />
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mb-3">{plan.price}</p>
                  <ul className="space-y-1">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="text-xs text-gray-600 flex items-center gap-1">
                        <HiCheck className="w-3 h-3 text-green-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-end gap-3 p-6 border-t border-gray-200">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={selectedPlan === user.planId}
              className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Change Plan
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

