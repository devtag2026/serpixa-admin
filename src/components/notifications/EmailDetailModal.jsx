"use client";
import { HiX, HiCheckCircle, HiXCircle, HiMail, HiEye, HiCursorClick, HiClock, HiExternalLink } from "react-icons/hi";
import { useState, useEffect } from "react";
import { formatDate, formatRelativeTime } from "@/data/notificationsData";

/**
 * EmailDetailModal - Modal for viewing email log details
 */
export default function EmailDetailModal({ email, isOpen, onClose }) {
  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      const scrollY = window.scrollY;
      const html = document.documentElement;
      const body = document.body;
      
      html.style.overflow = 'hidden';
      body.style.position = 'fixed';
      body.style.top = `-${scrollY}px`;
      body.style.width = '100%';
      body.style.overflow = 'hidden';
      
      return () => {
        html.style.overflow = '';
        body.style.position = '';
        body.style.top = '';
        body.style.width = '';
        body.style.overflow = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [isOpen]);

  if (!isOpen || !email) return null;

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
      <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-sm font-semibold border ${config.bg} ${config.text} ${config.border}`}>
        <Icon className="w-4 h-4" />
        {config.label}
      </span>
    );
  };

  const getTypeBadge = (type) => {
    const configs = {
      welcome: { bg: "bg-blue-100", text: "text-blue-700", label: "Welcome Email" },
      renewal: { bg: "bg-amber-100", text: "text-amber-700", label: "Renewal Reminder" },
      low_credits: { bg: "bg-orange-100", text: "text-orange-700", label: "Low Credits Warning" },
      audit_completed: { bg: "bg-purple-100", text: "text-purple-700", label: "Audit Completed" }
    };

    const config = configs[type] || configs.welcome;

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/50 z-[70] transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        onClick={onClose}
        style={{ 
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          width: '100%',
          height: '100%'
        }}
      >
        {/* Modal Container */}
        <div className="flex items-center justify-center p-4 w-full h-full">
          {/* Modal */}
          <div
            className={`bg-white rounded-xl shadow-2xl w-full max-w-4xl h-[90vh] overflow-hidden transform transition-all duration-300 ${
              isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">Email Details</h2>
                  <p className="text-sm text-gray-500 mt-1">{email.typeLabel}</p>
                </div>
                <button
                  onClick={onClose}
                  className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <HiX className="w-6 h-6" />
                </button>
              </div>

              {/* Status and Type */}
              <div className="px-6 py-4 border-b border-gray-200 bg-gray-50/50">
                <div className="flex items-center gap-3">
                  {getStatusBadge(email.status)}
                  {getTypeBadge(email.type)}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto scrollbar-hide p-6 min-h-0" style={{ height: 0 }}>
                <div className="space-y-6">
                  {/* Email Information */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Email Information</h3>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Recipient</span>
                        <span className="text-sm font-medium text-gray-900">{email.recipientName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Email Address</span>
                        <span className="text-sm font-medium text-gray-900">{email.recipient}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Subject</span>
                        <span className="text-sm font-medium text-gray-900">{email.subject}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Provider</span>
                        <span className="text-sm font-medium text-gray-900 capitalize">{email.provider}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Template ID</span>
                        <span className="text-sm font-mono text-gray-900">{email.templateId}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-600">Message ID</span>
                        <span className="text-sm font-mono text-gray-900">{email.messageId}</span>
                      </div>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Email Timeline</h3>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-4">
                      <div className="flex items-start gap-3">
                        <HiMail className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div className="flex-1">
                          <div className="text-sm font-medium text-gray-900">Sent</div>
                          <div className="text-xs text-gray-500">{formatDate(email.sentAt)}</div>
                          <div className="text-xs text-gray-500 mt-1">{formatRelativeTime(email.sentAt)}</div>
                        </div>
                      </div>
                      
                      {email.deliveredAt ? (
                        <div className="flex items-start gap-3">
                          <HiCheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">Delivered</div>
                            <div className="text-xs text-gray-500">{formatDate(email.deliveredAt)}</div>
                            <div className="text-xs text-gray-500 mt-1">
                              {Math.round((email.deliveredAt - email.sentAt) / 1000)}s after sent
                            </div>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-start gap-3">
                          <HiXCircle className="w-5 h-5 text-red-600 mt-0.5" />
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">Not Delivered</div>
                            {email.errorMessage && (
                              <div className="text-xs text-red-600 mt-1">{email.errorMessage}</div>
                            )}
                          </div>
                        </div>
                      )}

                      {email.openedAt && (
                        <div className="flex items-start gap-3">
                          <HiEye className="w-5 h-5 text-purple-600 mt-0.5" />
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">Opened</div>
                            <div className="text-xs text-gray-500">{formatDate(email.openedAt)}</div>
                            <div className="text-xs text-gray-500 mt-1">{formatRelativeTime(email.openedAt)}</div>
                          </div>
                        </div>
                      )}

                      {email.clickedAt && (
                        <div className="flex items-start gap-3">
                          <HiCursorClick className="w-5 h-5 text-amber-600 mt-0.5" />
                          <div className="flex-1">
                            <div className="text-sm font-medium text-gray-900">Clicked</div>
                            <div className="text-xs text-gray-500">{formatDate(email.clickedAt)}</div>
                            <div className="text-xs text-gray-500 mt-1">{formatRelativeTime(email.clickedAt)}</div>
                            {email.openedAt && (
                              <div className="text-xs text-gray-500 mt-1">
                                {Math.round((email.clickedAt - email.openedAt) / 60000)}m after opened
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Metadata */}
                  {email.metadata && (
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Additional Information</h3>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        {Object.entries(email.metadata).map(([key, value]) => (
                          <div key={key} className="flex justify-between">
                            <span className="text-sm text-gray-600 capitalize">
                              {key.replace(/([A-Z])/g, ' $1').trim()}
                            </span>
                            <span className="text-sm font-medium text-gray-900">
                              {value instanceof Date ? formatDate(value) : String(value)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

