import { useQuery } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { handleResponse } from "@/utils/handleResponse";
import { auditKeys } from "./auditKeys";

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

  // If type is specific (not 'all'), backend returns single paginated result
  if (type !== "all" && backendData.data && backendData.pagination) {
    const { data: audits, pagination } = backendData;
    
    if (!audits || !Array.isArray(audits)) {
      return {
        audits: [],
        pagination: pagination || {
          page: 1,
          limit: 20,
          total: 0,
          totalPages: 0,
        },
      };
    }

    const transformedAudits = audits.map((audit) => transformAudit(audit, type));
    
    return {
      audits: transformedAudits,
      pagination: pagination || {
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0,
      },
    };
  }

  // If type is 'all', backend returns { seo: {...}, geo: {...}, gbp: {...} }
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

    // Calculate combined pagination (approximate)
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
  
  const baseAudit = {
    id: backendAudit._id || backendAudit.id,
    type: auditType,
    status: backendAudit.status || "completed",
    createdAt: backendAudit.createdAt ? new Date(backendAudit.createdAt) : new Date(),
    userId: user._id || user.id || null,
    userName: user.name || "Unknown User",
    userEmail: user.email || "",
  };

  // Type-specific fields
  if (auditType === "seo") {
    return {
      ...baseAudit,
      url: backendAudit.url || "",
      keyword: backendAudit.keyword || "",
      score: backendAudit.score || 0,
      businessName: null,
      location: null,
      localVisibilityScore: null,
    };
  } else if (auditType === "geo") {
    return {
      ...baseAudit,
      url: null,
      keyword: backendAudit.keyword || "",
      score: backendAudit.localVisibilityScore || 0,
      businessName: backendAudit.businessName || "",
      location: backendAudit.location || "",
      localVisibilityScore: backendAudit.localVisibilityScore || 0,
    };
  } else if (auditType === "gbp") {
    return {
      ...baseAudit,
      url: null,
      keyword: null,
      score: backendAudit.score || 0,
      businessName: backendAudit.businessName || "",
      location: null,
      localVisibilityScore: null,
    };
  }

  return baseAudit;
}

