"use client";
import { HiX, HiCheckCircle, HiXCircle, HiClock, HiExternalLink } from "react-icons/hi";
import { useEffect } from "react";
import { formatDate } from "@/data/auditsData";
import { useAudit } from "@/hooks/audit/useAudits";

/**
 * AuditDetailModal - Modal for viewing audit details with summary
 */
export default function AuditDetailModal({ audit, isOpen, onClose }) {
  // Fetch full audit details when modal opens
  const { data: fullAudit, isLoading: isLoadingAudit, isError: isErrorAudit } = useAudit(
    audit?.id,
    audit?.type,
    { enabled: isOpen && !!audit?.id && !!audit?.type }
  );

  // Use full audit data if available, otherwise fall back to basic audit from list
  const displayAudit = fullAudit || audit;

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

  if (!isOpen || !audit) return null;

  // Show loading state while fetching full audit details
  if (isLoadingAudit && !fullAudit) {
    return (
      <>
        <div
          className={`fixed inset-0 bg-black/50 z-[70] transition-opacity ${
            isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={onClose}
        >
          <div className="flex items-center justify-center p-4 w-full h-full">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[95vh] overflow-hidden flex items-center justify-center">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary mb-4"></div>
                <p className="text-gray-600">Loading audit details...</p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  // Show error state if fetch failed
  if (isErrorAudit && !fullAudit) {
    return (
      <>
        <div
          className={`fixed inset-0 bg-black/50 z-[70] transition-opacity ${
            isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={onClose}
        >
          <div className="flex items-center justify-center p-4 w-full h-full">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[95vh] overflow-hidden flex items-center justify-center">
              <div className="text-center p-6">
                <HiXCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
                <p className="text-gray-900 font-semibold mb-2">Failed to load audit details</p>
                <p className="text-gray-600 text-sm mb-4">Please try again later.</p>
                <button
                  onClick={onClose}
                  className="px-4 py-2 text-sm font-medium text-white bg-primary hover:bg-primary/90 rounded-lg transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  const getStatusBadge = (status) => {
    const configs = {
      completed: {
        bg: "bg-green-50",
        text: "text-green-700",
        border: "border-green-200",
        icon: HiCheckCircle,
        label: "Completed"
      },
      pending: {
        bg: "bg-amber-50",
        text: "text-amber-700",
        border: "border-amber-200",
        icon: HiClock,
        label: "Pending"
      },
      failed: {
        bg: "bg-red-50",
        text: "text-red-700",
        border: "border-red-200",
        icon: HiXCircle,
        label: "Failed"
      }
    };

    const config = configs[status] || configs.pending;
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
      seo: { bg: "bg-blue-100", text: "text-blue-700", label: "SEO Audit" },
      geo: { bg: "bg-green-100", text: "text-green-700", label: "GEO Audit" },
      gbp: { bg: "bg-purple-100", text: "text-purple-700", label: "GBP Audit" }
    };

    const config = configs[type] || configs.seo;

    return (
      <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getPriorityBadge = (priority) => {
    const configs = {
      critical: { bg: "bg-red-100", text: "text-red-700", label: "Critical" },
      high: { bg: "bg-orange-100", text: "text-orange-700", label: "High" },
      medium: { bg: "bg-yellow-100", text: "text-yellow-700", label: "Medium" },
      low: { bg: "bg-blue-100", text: "text-blue-700", label: "Low" }
    };

    const config = configs[priority] || configs.medium;

    return (
      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${config.bg} ${config.text}`}>
        {config.label}
      </span>
    );
  };

  const getScore = () => {
    if (displayAudit.status !== "completed") return "N/A";
    if (displayAudit.type === "seo" || displayAudit.type === "gbp") {
      return displayAudit.score || "N/A";
    } else if (displayAudit.type === "geo") {
      return displayAudit.localVisibilityScore || "N/A";
    }
    return "N/A";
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
            className={`bg-white rounded-xl shadow-2xl w-full max-w-5xl h-[95vh] overflow-hidden transform transition-all duration-300 ${
              isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="h-full flex flex-col">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <div>
                  <h2 className="text-xl font-bold text-gray-900">{displayAudit.typeLabel}</h2>
                  <p className="text-sm text-gray-500 mt-1">{displayAudit.userName} • {displayAudit.userEmail}</p>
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
                  {getStatusBadge(displayAudit.status)}
                  {getTypeBadge(displayAudit.type)}
                  {displayAudit.status === "completed" && (
                    <span className="text-sm font-semibold text-gray-900">
                      Score: {getScore()}/100
                    </span>
                  )}
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 overflow-y-auto scrollbar-hide p-6 min-h-0" style={{ height: 0 }}>
                <div className="space-y-6">
                  <div className="space-y-6">
                    {/* Audit Information */}
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-4">Audit Information</h3>
                      <div className="bg-gray-50 rounded-lg p-4 space-y-3">
                        {displayAudit.type === "seo" && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">URL</span>
                              <a href={displayAudit.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                                {displayAudit.url}
                                <HiExternalLink className="w-3 h-3" />
                              </a>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Keyword</span>
                              <span className="text-sm font-medium text-gray-900">{displayAudit.keyword}</span>
                            </div>
                          </>
                        )}
                        {displayAudit.type === "geo" && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Business Name</span>
                              <span className="text-sm font-medium text-gray-900">{displayAudit.businessName}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Location</span>
                              <span className="text-sm font-medium text-gray-900">{displayAudit.location}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Keyword</span>
                              <span className="text-sm font-medium text-gray-900">{displayAudit.keyword}</span>
                            </div>
                          </>
                        )}
                        {displayAudit.type === "gbp" && (
                          <>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Business Name</span>
                              <span className="text-sm font-medium text-gray-900">{displayAudit.businessName}</span>
                            </div>
                            {displayAudit.location && (
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Location</span>
                                <span className="text-sm font-medium text-gray-900">{displayAudit.location}</span>
                              </div>
                            )}
                            {displayAudit.gbpLink && (
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">GBP Link</span>
                                <a href={displayAudit.gbpLink} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                                  View Profile
                                  <HiExternalLink className="w-3 h-3" />
                                </a>
                              </div>
                            )}
                          </>
                        )}
                        <div className="flex justify-between pt-3 border-t border-gray-200">
                          <span className="text-sm text-gray-600">Created At</span>
                          <span className="text-sm font-medium text-gray-900">{formatDate(displayAudit.createdAt)}</span>
                        </div>
                        {displayAudit.completedAt && (
                          <div className="flex justify-between">
                            <span className="text-sm text-gray-600">Completed At</span>
                            <span className="text-sm font-medium text-gray-900">{formatDate(displayAudit.completedAt)}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Recommendations */}
                    {displayAudit.recommendations && displayAudit.recommendations.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Recommendations</h3>
                        <div className="space-y-3">
                          {displayAudit.recommendations.map((rec, index) => (
                            <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                              <div className="flex items-start justify-between mb-2">
                                <div className="flex items-center gap-2">
                                  {getPriorityBadge(rec.priority)}
                                  <span className="text-sm font-medium text-gray-900">{rec.category}</span>
                                </div>
                              </div>
                              <div className="mt-2 space-y-1">
                                <div className="text-sm text-gray-700">
                                  <span className="font-medium">Issue:</span> {rec.issue}
                                </div>
                                <div className="text-sm text-gray-700">
                                  <span className="font-medium">Action:</span> {rec.action}
                                </div>
                                <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                                  <span>Impact: <span className="font-medium capitalize">{rec.impact}</span></span>
                                  <span>Effort: <span className="font-medium capitalize">{rec.effort}</span></span>
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Competitors (for SEO and GEO) */}
                    {displayAudit.competitors && displayAudit.competitors.length > 0 && (
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">
                          {displayAudit.type === "seo" ? "SERP Competitors" : "Local Competitors"}
                        </h3>
                        <div className="space-y-3">
                          {displayAudit.competitors.map((competitor, index) => (
                            <div key={index} className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                              {displayAudit.type === "seo" ? (
                                <div>
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                      <span className="text-sm font-semibold text-gray-900">#{competitor.position}</span>
                                      <a href={competitor.url} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-primary hover:underline flex items-center gap-1">
                                        {competitor.title}
                                        <HiExternalLink className="w-3 h-3" />
                                      </a>
                                    </div>
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1">
                                    {competitor.domain} • {competitor.description || "No description"}
                                  </div>
                                </div>
                              ) : (
                                <div>
                                  <div className="flex items-center justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                      <span className="text-sm font-semibold text-gray-900">#{competitor.position}</span>
                                      <span className="text-sm font-medium text-gray-900">{competitor.name}</span>
                                    </div>
                                    {competitor.rating && (
                                      <div className="flex items-center gap-1">
                                        <span className="text-sm font-semibold text-gray-900">{competitor.rating}</span>
                                        <span className="text-xs text-gray-500">({competitor.reviews} reviews)</span>
                                      </div>
                                    )}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-1">{competitor.address}</div>
                                </div>
                              )}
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
      </div>
    </>
  );
}

