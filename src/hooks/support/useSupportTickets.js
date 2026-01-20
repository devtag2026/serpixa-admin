import { useQuery } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { handleResponse } from "@/utils/handleResponse";
import { supportKeys } from "./supportKeys";

/**
 * Hook to fetch support tickets list with pagination
 * @param {Object} filters - { page, limit, sort, order }
 * @returns {Object} Query object with data, pagination, isLoading, isError, error
 */
export function useSupportTickets(filters = {}) {
  const {
    page = 1,
    limit = 20,
    sort = "createdAt",
    order = "desc",
  } = filters;

  return useQuery({
    queryKey: supportKeys.list({ page, limit, sort, order }),
    queryFn: async () => {
      const response = await AdminService.getSupportTickets({
        page,
        limit,
        sort,
        order,
      });
      const { data } = handleResponse(response);
      return data;
    },
    staleTime: 30 * 1000,
    refetchOnWindowFocus: false,
  });
}
