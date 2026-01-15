/**
 * Query keys for audit management hooks
 */
export const auditKeys = {
  all: ["audits"],
  lists: () => [...auditKeys.all, "list"],
  list: (filters) => [...auditKeys.lists(), { filters }],
  stats: () => [...auditKeys.all, "stats"],
  details: () => [...auditKeys.all, "detail"],
  detail: (auditId, type) => [...auditKeys.details(), auditId, type],
};

