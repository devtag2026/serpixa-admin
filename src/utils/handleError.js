// src/utils/handleError.js
export function handleError(error) {
  if (!error) return "An unknown error occurred";

  // Axios error
  if (error.response) {
    const { data, status } = error.response;
    
    // Backend error message
    if (data?.message) {
      return data.message;
    }
    
    // Status code messages
    if (status === 401) {
      return "Unauthorized. Please log in again.";
    }
    if (status === 403) {
      return "You don't have permission to perform this action.";
    }
    if (status === 404) {
      return "Resource not found.";
    }
    if (status === 500) {
      return "Server error. Please try again later.";
    }
    
    return `Error ${status}: ${data?.error || "Something went wrong"}`;
  }

  // Network error
  if (error.request) {
    return "Network error. Please check your connection.";
  }

  // Other errors
  return error.message || "An unexpected error occurred";
}
