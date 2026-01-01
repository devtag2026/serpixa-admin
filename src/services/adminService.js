import api from "@/lib/api";

export const AdminService = {
  // Dashboard
  getDashboardStats: () => api.get("/admin/dashboard/stats"),
  getCreditTrend: (period) => api.get("/admin/dashboard/credit-trend", { params: { period } }),
  
  // Analytics
  getGlobalAnalytics: () => api.get("/admin/analytics"),
  
  // Users
  getAllUsers: (params) => api.get("/admin/users", { params }),
  getUserById: (userId) => api.get(`/admin/users/${userId}`),
  getUserActivityLogs: (userId, params) => api.get(`/admin/users/${userId}/activity`, { params }),
  updateUserCredits: (userId, credits) => api.patch(`/admin/users/${userId}/credits`, credits),
  suspendUser: (userId, reason) => api.post(`/admin/users/${userId}/suspend`, { reason }),
  reactivateUser: (userId) => api.post(`/admin/users/${userId}/reactivate`),
  // Audits
  getAllAudits: (params) => api.get("/admin/audits", { params }),
  
  // Subscriptions
  getAllSubscriptions: (params) => api.get("/admin/subscriptions", { params }),
  updateUserSubscription: (userId, data) => api.put(`/plans/users/${userId}/subscription`, data),
  cancelSubscription: (subscriptionId, immediate = false) => api.post(`/admin/subscriptions/${subscriptionId}/cancel`, { immediate }),
  processRefund: (subscriptionId, data) => api.post(`/admin/subscriptions/${subscriptionId}/refund`, data),
  changeSubscriptionPlan: (subscriptionId, newPlanId, immediate = true, resetUsage = false) => api.post(`/admin/subscriptions/${subscriptionId}/change-plan`, { newPlanId, immediate, resetUsage }),
  
  // Plans
  getAvailablePlans: (type = 'subscription') => api.get("/subscriptions/plans", { params: { type } }),
  
  // Export Reports
  exportReport: (params) => {
    const { type, format = 'json', startDate, endDate } = params;
    const queryParams = { type, format };
    if (startDate) queryParams.startDate = startDate;
    if (endDate) queryParams.endDate = endDate;
    
    // For CSV, we need to handle blob response
    if (format === 'csv') {
      return api.get('/admin/reports/export', {
        params: queryParams,
        responseType: 'blob', // Important for file downloads
      });
    }
    
    // For JSON, normal response
    return api.get('/admin/reports/export', { params: queryParams });
  },
};

