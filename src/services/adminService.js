import api from "@/lib/api";

export const AdminService = {
  // Dashboard
  getDashboardStats: () => api.get("/admin/dashboard/stats"),
  getAIContentStats: () => api.get("/admin/dashboard/ai-content-stats"),
  getDashboardRecentActivity: (limit = 15) => api.get("/admin/dashboard/recent-activity", { params: { limit } }),
  getCreditTrend: (period) => api.get("/admin/dashboard/credit-trend", { params: { period } }),
  
  // Analytics
  getGlobalAnalytics: () => api.get("/admin/analytics"),
  
  // Users
  getAllUsers: (params) => api.get("/admin/users", { params }),
  getUserStats: () => api.get("/admin/users/stats"),
  getUserById: (userId) => api.get(`/admin/users/${userId}`),
  getUserActivityLogs: (userId, params) => api.get(`/admin/users/${userId}/activity`, { params }),
  updateUserCredits: (userId, credits) => api.patch(`/admin/users/${userId}/credits`, credits),
  suspendUser: (userId, reason) => api.post(`/admin/users/${userId}/suspend`, { reason }),
  reactivateUser: (userId) => api.post(`/admin/users/${userId}/reactivate`),
  // Audits
  getAuditStats: () => api.get("/admin/audits/stats"),
  getAllAudits: (params) => api.get("/admin/audits", { params }),
  getAuditById: (auditId, type) => api.get(`/admin/audits/${auditId}`, { params: { type } }),

  // Support Tickets
  getSupportTickets: (params) => api.get("/admin/support-tickets", { params }),
  
  // Subscriptions
  getSubscriptionStats: () => api.get("/admin/subscriptions/stats"),
  getAllSubscriptions: (params) => api.get("/admin/subscriptions", { params }),
  updateUserSubscription: (userId, data) => api.put(`/plans/users/${userId}/subscription`, data),
  cancelSubscription: (subscriptionId, immediate = false) => api.post(`/admin/subscriptions/${subscriptionId}/cancel`, { immediate }),
  processRefund: (subscriptionId, data) => api.post(`/admin/subscriptions/${subscriptionId}/refund`, data),
  changeSubscriptionPlan: (subscriptionId, newPlanId, immediate = true, resetUsage = false) => api.post(`/admin/subscriptions/${subscriptionId}/change-plan`, { newPlanId, immediate, resetUsage }),
  
  // Plans
  getAvailablePlans: (type = 'subscription') => api.get("/subscriptions/plans", { params: { type } }),
  getAllPlans: (activeOnly = false) => api.get("/plans", { params: { active: activeOnly } }),
  getPlanById: (planId) => api.get(`/plans/${planId}`),
  createPlan: (planData) => api.post("/plans", planData),
  updatePlan: (planId, planData) => api.put(`/plans/${planId}`, planData),
  deletePlan: (planId) => api.delete(`/plans/${planId}`),
  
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

