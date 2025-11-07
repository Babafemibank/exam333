const BASE_URL = "http://127.0.0.1:8000";

/**
 * Utility function to make authenticated API requests using fetch
 * @param {string} endpoint - API endpoint (e.g., "/contacts")
 * @param {object} options - Fetch options (method, body, etc.)
 * @returns {Promise} - Response data
 */
const fetchAPI = async (endpoint, options = {}) => {
  const token = localStorage.getItem("token");

  const headers = {
    "Content-Type": "application/json",
    ...options.headers,
  };

 
  if (token) {
    headers.Authorization =` Bearer ${token}`;
  }

  const config = {
    method: options.method || "GET",
    headers: headers,
  };


  if (options.body) {
    config.body = typeof options.body === 'string' 
      ? options.body 
      : JSON.stringify(options.body);
  }

try {
  const response = await fetch(`${BASE_URL}${endpoint}`, config);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    const errorMessage = errorData.detail || `HTTP error! status: ${response.status}`;
    throw new Error(errorMessage);
  }

  return await response.json();
}catch (error) {
    console.error("API Error:", error);
    throw error;
  }
};


export const api = {
  get: (endpoint, options = {}) => 
    fetchAPI(endpoint, { ...options, method: "GET" }),
  
  post: (endpoint, body, options = {}) => 
    fetchAPI(endpoint, { ...options, method: "POST", body }),
  
  put: (endpoint, body, options = {}) => 
    fetchAPI(endpoint, { ...options, method: "PUT", body }),
  
  delete: (endpoint, options = {}) => 
    fetchAPI(endpoint, { ...options, method: "DELETE" }),

  
  getStates: () => api.get("/states"),
 
};

export default fetchAPI;