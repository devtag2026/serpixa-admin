/**
 * Query keys for audit management hooks
 */
export const auditKeys = {
  all: ["audits"],
  lists: () => [...auditKeys.all, "list"],
  list: (filters) => [...auditKeys.lists(), { filters }],
};

