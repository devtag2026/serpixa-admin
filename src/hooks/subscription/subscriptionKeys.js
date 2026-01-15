export const subscriptionKeys = {
  all: ["subscriptions"],
  lists: () => [...subscriptionKeys.all, "list"],
  list: (filters) => [...subscriptionKeys.lists(), { filters }],
  details: () => [...subscriptionKeys.all, "detail"],
  detail: (id) => [...subscriptionKeys.details(), id],
  stats: () => [...subscriptionKeys.all, "stats"],
};

