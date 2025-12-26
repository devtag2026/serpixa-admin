// src/utils/handleResponse.js
export function handleResponse(response) {
  if (!response || !response.data) {
    throw new Error("Invalid response format");
  }

  const { data } = response;
  
  // Handle ApiResponse format from backend
  if (data.success !== undefined) {
    return {
      success: data.success,
      message: data.message || "",
      data: data.data || null,
    };
  }

  // Handle direct data
  return {
    success: true,
    message: "",
    data: data,
  };
}
