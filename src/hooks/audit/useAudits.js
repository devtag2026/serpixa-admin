import { useQuery } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { handleResponse } from "@/utils/handleResponse";
import { auditKeys } from "./auditKeys";

/**
 * Hook to fetch audit statistics
 * @returns {Object} Query object with audit stats data, isLoading, isError, error
 */
export function useAuditStats() {
  return useQuery({
    queryKey: auditKeys.stats(),
    queryFn: async () => {
      const response = await AdminService.getAuditStats();
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 60 * 1000, // Consider data fresh for 1 minute
    refetchOnWindowFocus: false,
  });
}

/**
 * Hook to fetch a single audit by ID
 * @param {string} auditId - The audit ID
 * @param {string} type - The audit type ('seo', 'geo', or 'gbp')
 * @param {Object} options - Query options (enabled, etc.)
 * @returns {Object} Query object with audit data, isLoading, isError, error
 */
export function useAudit(auditId, type, options = {}) {
  return useQuery({
    queryKey: auditKeys.detail(auditId, type),
    queryFn: async () => {
      const response = await AdminService.getAuditById(auditId, type);
      const { data } = handleResponse(response);
      return transformAudit(data.audit, type);
    },
    enabled: !!auditId && !!type && (options.enabled !== false),
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    ...options,
  });
}

/**
 * Hook to fetch audits list with pagination and filters
 * @param {Object} filters - Filter options (page, limit, type, search, userId, sort, order)
 * @returns {Object} Query object with audits data, pagination, isLoading, isError, error
 */
export function useAudits(filters = {}) {
  const {
    page = 1,
    limit = 20,
    type = "all",
    search = "",
    userId = null,
    sort = "createdAt",
    order = "desc",
  } = filters;

  return useQuery({
    queryKey: auditKeys.list({ page, limit, type, search, userId, sort, order }),
    queryFn: async () => {
      const params = {
        page,
        limit,
        type,
        search,
        sort,
        order,
      };
      
      if (userId) {
        params.userId = userId;
      }

      const response = await AdminService.getAllAudits(params);
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 30 * 1000, // Consider data fresh for 30 seconds
    refetchOnWindowFocus: false,
  });
}

/**
 * Transform audits data from backend format to frontend format
 * @param {Object} backendData - Backend audits data (can be single type or all types)
 * @param {string} type - Audit type ('seo', 'geo', 'gbp', or 'all')
 * @returns {Object} Transformed audits list with pagination
 */
export function transformAuditsList(backendData, type = "all") {
  if (!backendData) {
    return {
      audits: [],
      pagination: {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
      },
    };
  }

  // Backend now returns unified format: { data: [...], pagination: {...} }
  // for both specific types and 'all' type
  if (backendData.data && backendData.pagination) {
    const { data: audits, pagination } = backendData;
    
    if (!audits || !Array.isArray(audits)) {
      return {
        audits: [],
        pagination: {
          page: pagination?.page || 1,
          limit: pagination?.limit || 20,
          total: pagination?.total || 0,
          totalPages: pagination?.pages || 0,
        },
      };
    }

    // Transform audits - use the type field from backend if available, otherwise use the filter type
    const transformedAudits = audits.map((audit) => {
      const auditType = audit.type || type;
      return transformAudit(audit, auditType);
    });
    
    return {
      audits: transformedAudits,
      pagination: {
        page: pagination.page || 1,
        limit: pagination.limit || 20,
        total: pagination.total || 0,
        totalPages: pagination.pages || 0,
      },
    };
  }

  // Legacy support: If backend still returns old format { seo: {...}, geo: {...}, gbp: {...} }
  // This should not happen with the new backend, but keeping for backward compatibility
  if (type === "all" && backendData.seo !== undefined) {
    const allAudits = [];
    
    // Combine all audit types
    if (backendData.seo?.data) {
      backendData.seo.data.forEach((audit) => {
        allAudits.push(transformAudit(audit, "seo"));
      });
    }
    if (backendData.geo?.data) {
      backendData.geo.data.forEach((audit) => {
        allAudits.push(transformAudit(audit, "geo"));
      });
    }
    if (backendData.gbp?.data) {
      backendData.gbp.data.forEach((audit) => {
        allAudits.push(transformAudit(audit, "gbp"));
      });
    }

    // Sort by createdAt (most recent first)
    allAudits.sort((a, b) => {
      const dateA = new Date(a.createdAt);
      const dateB = new Date(b.createdAt);
      return dateB - dateA;
    });

    // Calculate combined pagination
    const totalSeo = backendData.seo?.pagination?.total || 0;
    const totalGeo = backendData.geo?.pagination?.total || 0;
    const totalGbp = backendData.gbp?.pagination?.total || 0;
    const total = totalSeo + totalGeo + totalGbp;
    const limit = backendData.seo?.pagination?.limit || 20;
    const totalPages = Math.ceil(total / limit);

    return {
      audits: allAudits,
      pagination: {
        page: 1,
        limit,
        total,
        totalPages,
      },
    };
  }

  return {
    audits: [],
    pagination: {
      page: 1,
      limit: 20,
      total: 0,
      totalPages: 0,
    },
  };
}

/**
 * Transform single audit from backend format to frontend format
 * @param {Object} backendAudit - Backend audit object
 * @param {string} auditType - Type of audit ('seo', 'geo', 'gbp')
 * @returns {Object} Transformed audit object
 */
function transformAudit(backendAudit, auditType) {
  const user = backendAudit.user || {};
  const typeFromBackend = backendAudit.type || auditType;
  
  const baseAudit = {
    id: backendAudit._id || backendAudit.id,
    type: typeFromBackend,
    status: backendAudit.status || "completed",
    createdAt: backendAudit.createdAt ? new Date(backendAudit.createdAt) : new Date(),
    updatedAt: backendAudit.updatedAt ? new Date(backendAudit.updatedAt) : null,
    completedAt: backendAudit.status === "completed" && backendAudit.updatedAt 
      ? new Date(backendAudit.updatedAt) 
      : null,
    userId: user._id || user.id || null,
    userName: user.name || "Unknown User",
    userEmail: user.email || "",
    errorMessage: backendAudit.error_message || null,
    // Type label for display
    typeLabel: typeFromBackend === "seo" ? "SEO Audit" 
      : typeFromBackend === "geo" ? "GEO Audit" 
      : typeFromBackend === "gbp" ? "GBP Audit" 
      : "Audit",
  };

  // Type-specific fields
  if (typeFromBackend === "seo") {
    return {
      ...baseAudit,
      url: backendAudit.url || "",
      keyword: backendAudit.keyword || "",
      score: backendAudit.score || 0,
      locale: backendAudit.locale || "en",
      businessName: null,
      location: null,
      localVisibilityScore: null,
      gbpLink: null,
      // Rich fields
      recommendations: backendAudit.recommendations || [],
      competitors: backendAudit.competitors || [],
      checks: backendAudit.checks || {},
      serpInfo: backendAudit.serpInfo || null,
      reportUrl: null, // Not stored in model, would need separate endpoint if available
    };
  } else if (typeFromBackend === "geo") {
    return {
      ...baseAudit,
      url: null,
      keyword: backendAudit.keyword || "",
      score: backendAudit.localVisibilityScore || 0,
      locale: backendAudit.locale || "en",
      businessName: backendAudit.businessName || "",
      location: backendAudit.location || "",
      localVisibilityScore: backendAudit.localVisibilityScore || 0,
      gbpLink: null,
      // Rich fields
      recommendations: backendAudit.recommendations || [],
      competitors: backendAudit.competitors || [],
      businessInfo: backendAudit.businessInfo || {},
      napIssues: backendAudit.napIssues || {},
      citationIssues: backendAudit.citationIssues || {},
      reportUrl: null, // Not stored in model, would need separate endpoint if available
    };
  } else if (typeFromBackend === "gbp") {
    return {
      ...baseAudit,
      url: null,
      keyword: null,
      score: backendAudit.score || 0,
      locale: backendAudit.locale || "en",
      businessName: backendAudit.businessName || "",
      location: backendAudit.businessInfo?.address || null,
      localVisibilityScore: null,
      gbpLink: backendAudit.gbpLink || null,
      placeId: backendAudit.placeId || null,
      // Rich fields
      recommendations: backendAudit.recommendations || [],
      competitors: null, // GBP doesn't have competitors
      businessInfo: backendAudit.businessInfo || {},
      checklist: backendAudit.checklist || [],
      reportUrl: null, // Not stored in model, would need separate endpoint if available
    };
  }

  return baseAudit;
}

// Export transformAudit for use in other components if needed
export { transformAudit };

