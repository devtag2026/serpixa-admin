/**
 * Query keys for support tickets hooks
 */
export const supportKeys = {
  all: ["supportTickets"],
  lists: () => [...supportKeys.all, "list"],
  list: (filters) => [...supportKeys.lists(), filters],
};
