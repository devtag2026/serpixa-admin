/**
 * Query keys for user management hooks
 */
export const userKeys = {
  all: ["users"],
  lists: () => [...userKeys.all, "list"],
  list: (filters) => [...userKeys.lists(), { filters }],
  details: () => [...userKeys.all, "detail"],
  detail: (id) => [...userKeys.details(), id],
  activities: () => [...userKeys.all, "activity"],
  activity: (userId, filters) => [...userKeys.activities(), userId, { filters }],
  stats: () => [...userKeys.all, "stats"],
};

