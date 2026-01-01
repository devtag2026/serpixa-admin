// Query keys for admin hooks
export const adminKeys = {
  all: ["admin"],
  dashboard: {
    stats: () => [...adminKeys.all, "dashboard", "stats"],
    creditTrend: (period) => [...adminKeys.all, "dashboard", "creditTrend", period],
  },
  analytics: {
    global: () => [...adminKeys.all, "analytics", "global"],
  },
  users: {
    all: (filters) => [...adminKeys.all, "users", "list", filters],
    detail: (id) => [...adminKeys.all, "users", "detail", id],
  },
  audits: {
    all: (filters) => [...adminKeys.all, "audits", "list", filters],
  },
  subscriptions: {
    all: (filters) => [...adminKeys.all, "subscriptions", "list", filters],
  },
};

