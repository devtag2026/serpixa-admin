import { useMutation } from "@tanstack/react-query";
import { AdminService } from "@/services/adminService";
import { handleResponse } from "@/utils/handleResponse";
import { handleError } from "@/utils/handleError";
import { toast } from "react-hot-toast";

/**
 * Hook to export report data (JSON or CSV)
 * @returns {Object} Mutation object with mutate function, isPending, isError, error
 */
export function useExportReport() {
  return useMutation({
    mutationFn: async ({ type, format = 'json', startDate, endDate }) => {
      const response = await AdminService.exportReport({
        type,
        format,
        startDate,
        endDate,
      });
      
      // Handle CSV blob response
      if (format === 'csv') {
        // Extract filename from Content-Disposition header or generate one
        const contentDisposition = response.headers['content-disposition'];
        let filename = `${type}-report-${Date.now()}.csv`;
        
        if (contentDisposition) {
          const filenameMatch = contentDisposition.match(/filename="?(.+)"?/);
          if (filenameMatch) {
            filename = filenameMatch[1];
          }
        }
        
        // Create blob URL and trigger download
        const blob = new Blob([response.data], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        window.URL.revokeObjectURL(url);
        
        return { success: true, filename };
      }
      
      // Handle JSON response - download as JSON file
      // Backend returns ApiResponse format: { statusCode, success, message, data }
      const { data } = handleResponse(response);
      const jsonString = JSON.stringify(data, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `${type}-report-${Date.now()}.json`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
      
      return { success: true, data };
    },
    onSuccess: (result) => {
      toast.success(`Report exported successfully!`);
    },
    onError: (error) => {
      const errorMessage = handleError(error);
      toast.error(errorMessage || "Export failed. Please try again.");
    },
  });
}

