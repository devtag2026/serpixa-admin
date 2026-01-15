import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { handleResponse } from "@/utils/handleResponse";
import { handleError } from "@/utils/handleError";
import { toast } from "react-hot-toast";

// Query key helpers for plans
export const planKeys = {
  all: ["plans"],
  lists: () => [...planKeys.all, "list"],
  list: (filters) => [...planKeys.lists(), { filters }],
  details: () => [...planKeys.all, "detail"],
  detail: (id) => [...planKeys.details(), id],
};

// Fetch all plans (optionally active only)
export function usePlans(activeOnly = false) {
  return useQuery({
    queryKey: planKeys.list({ activeOnly }),
    queryFn: async () => {
      const response = await AdminService.getAllPlans(activeOnly);
      const { data } = handleResponse(response);
      return data || [];
    },
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}

// Fetch a single plan by id
export function usePlan(planId) {
  return useQuery({
    queryKey: planKeys.detail(planId),
    queryFn: async () => {
      const response = await AdminService.getPlanById(planId);
      const { data } = handleResponse(response);
      return data;
    },
    enabled: !!planId,
  });
}

// Create a new plan
export function useCreatePlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (planData) => {
      const response = await AdminService.createPlan(planData);
      const { data, message } = handleResponse(response);
      return { data, message };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: planKeys.lists() });
      toast.success("Plan created successfully!");
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}

// Update an existing plan
export function useUpdatePlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ planId, planData }) => {
      const response = await AdminService.updatePlan(planId, planData);
      const { data, message } = handleResponse(response);
      return { data, message };
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: planKeys.lists() });
      queryClient.invalidateQueries({ queryKey: planKeys.detail(variables.planId) });
      toast.success("Plan updated successfully!");
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}

// Delete (deactivate) a plan
export function useDeletePlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (planId) => {
      const response = await AdminService.deletePlan(planId);
      const { data, message } = handleResponse(response);
      return { data, message };
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: planKeys.lists() });
      toast.success("Plan deactivated successfully!");
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage);
    },
  });
}

