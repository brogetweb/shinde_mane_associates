
// import axios from "axios";

// const api = axios.create({
//   baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
//   headers: {
//     "Content-Type": "application/json",
//   },
// });

// // Attach token if available
// api.interceptors.request.use((config) => {
//   const token = localStorage.getItem("token");

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// // Get content by type
// export const getContent = async (type) => {
//   const response = await api.get(
//     `/website-content/admin?type=${encodeURIComponent(type)}`
//   );

//   return response.data;
// };

// // Create content
// export const createContent = async (data) => {
//   const response = await api.post("/website-content", data);
//   return response.data;
// };

// // Update content
// export const updateContent = async (id, data) => {
//   const response = await api.patch(`/website-content/${id}`, data);
//   return response.data;
// };

// // Delete content
// export const deleteContent = async (id) => {
//   const response = await api.delete(`/website-content/${id}`);
//   return response.data;
// };

// // Get dashboard statistics
// export const getDashboardStats = async () => {
//   const response = await api.get("/website-content/admin");
  
//   const content = Array.isArray(response.data)
//     ? response.data
//     : [];

//   const published = content.filter((item) => item.published);
//   const drafts = content.filter((item) => !item.published);

//   const sections = [...new Set(content.map((item) => item.type))];

//   return {
//     total: content.length,
//     published: published.length,
//     drafts: drafts.length,
//     sections,
//   };
// };

// export default api;

import axios from "axios";

// ==========================================
// AXIOS CONFIGURATION
// ==========================================

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// ==========================================
// AUTHENTICATION INTERCEPTOR
// ==========================================

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("adminToken");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// ==========================================
// AUTHENTICATION APIs
// ==========================================

// Admin Login
export const loginAdmin = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

// Admin Change Password
export const changeAdminPassword = async (data) => {
  const response = await api.post("/auth/change-password", data);
  return response.data;
};


// Reset Password
export const resetAdminPassword = async (data) => {
  const response = await api.post("/auth/reset-password", data);
  return response.data;
};

// Admin Logout
export const logoutAdmin = () => {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminUser");
  window.location.href = "/login";
};

// Check Authentication
export const isAuthenticated = () => {
  return Boolean(localStorage.getItem("adminToken"));
};

// ==========================================
// WEBSITE CONTENT APIs
// ==========================================

// Get content by section/type
export const getContent = async (type) => {
  const response = await api.get(
    `/website-content/admin?type=${encodeURIComponent(type)}`
  );

  return response.data;
};

// Get all content
export const getAllContent = async () => {
  const response = await api.get("/website-content/admin");
  return response.data;
};

// Get content by ID
export const getContentById = async (id) => {
  const response = await api.get(`/website-content/admin/${id}`);
  return response.data;
};

// Create new content
export const createContent = async (data) => {
  const response = await api.post("/website-content", data);
  return response.data;
};

// Update existing content
export const updateContent = async (id, data) => {
  const response = await api.patch(`/website-content/${id}`, data);
  return response.data;
};

// Delete content
export const deleteContent = async (id) => {
  const response = await api.delete(`/website-content/${id}`);
  return response.data;
};

// ==========================================
// DASHBOARD STATISTICS
// ==========================================

export const getDashboardStats = async () => {
  const response = await api.get("/website-content/admin");

  const content = Array.isArray(response.data)
    ? response.data
    : response.data?.data || [];

  const published = content.filter((item) => item.published);
  const drafts = content.filter((item) => !item.published);

  const sections = [...new Set(content.map((item) => item.type))];

  return {
    total: content.length,
    published: published.length,
    drafts: drafts.length,
    sections,
  };
};

// ==========================================
// IMAGE UPLOAD
// ==========================================

export const uploadContentImage = async (file, folder = "team") => {
  const formData = new FormData();

  formData.append("file", file);

  const response = await api.post(
    `/uploads?folder=${encodeURIComponent(folder)}`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return response.data.url;
};

// ==========================================
// WEBSITE TRAFFIC
// ==========================================

export const getWebsiteVisitStats = async (period = "7days") => {
  const response = await api.get(
    `/website-visits/stats?period=${encodeURIComponent(period)}`
  );

  return response.data;
};

// ==========================================
// ENQUIRIES
// ==========================================

export const getEnquiryStats = async () => {
  const response = await api.get("/enquiries/stats");
  return response.data;
};

export const getAllEnquiries = async () => {
  const response = await api.get("/enquiries");
  return response.data;
};

export const updateEnquiryStatus = async (id, status) => {
  const response = await api.patch(
    `/enquiries/${id}/status`,
    { status }
  );

  return response.data;
};

export const deleteEnquiry = async (id) => {
  const response = await api.delete(`/enquiries/${id}`);
  return response.data;
};

// ==========================================
// DEFAULT EXPORT
// ==========================================

export default api;