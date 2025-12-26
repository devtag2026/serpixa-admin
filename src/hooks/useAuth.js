import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { AuthService } from "@/services/authService";
import { handleError } from "@/utils/handleError";
import { handleResponse } from "@/utils/handleResponse";
import { toast } from "react-hot-toast";

// Query keys
export const authKeys = {
  all: ["auth"],
  profile: () => [...authKeys.all, "profile"],
};

/**
 * Query hook to check authentication status
 * Uses the /auth/profile endpoint which requires authentication
 * If it succeeds → user is authenticated
 * If it fails with 401 → user is not authenticated
 */
export function useAuth() {
  return useQuery({
    queryKey: authKeys.profile(),
    queryFn: async () => {
      const response = await AuthService.getProfile();
      const { data } = handleResponse(response);
      return data.user;
    },
    retry: (failureCount, error) => {
      // Don't retry on 401 (unauthorized) - user is simply not logged in
      if (error?.response?.status === 401) {
        return false;
      }
      return failureCount < 1;
    },
    staleTime: 5 * 60 * 1000, // Consider data fresh for 5 minutes
    refetchOnWindowFocus: false, // Don't refetch on window focus to avoid unnecessary checks
    refetchOnMount: false, // Don't refetch on mount if data exists in cache
    refetchOnReconnect: false, // Don't refetch on reconnect
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: AuthService.login,
    onSuccess: (response) => {
      const { message, data } = handleResponse(response);
      
      // Store accessToken in localStorage if provided (for API interceptor)
      if (data?.accessToken && typeof window !== "undefined") {
        localStorage.setItem("token", data.accessToken);
      }
      
      toast.success(message || "Login successful!");
      // Invalidate and refetch auth query to get user profile
      queryClient.invalidateQueries({ queryKey: authKeys.all });
      // Redirect to dashboard
      router.push("/dashboard");
    },
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Login failed.");
      console.error("Login failed:", message);
    },
  });
}

export function useLogout() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: AuthService.logout,
    onSuccess: () => {
      // Clear token from localStorage
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
      }
      // Clear all auth-related queries
      queryClient.removeQueries({ queryKey: authKeys.all });
      toast.success("Logged out successfully");
      router.push("/login");
    },
    onError: (error) => {
      const message = handleError(error);
      toast.error(message || "Logout failed.");
      // Even if logout fails on server, clear local state
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
      }
      queryClient.removeQueries({ queryKey: authKeys.all });
      router.push("/login");
    },
  });
}
