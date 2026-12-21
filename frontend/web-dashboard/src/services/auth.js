// ==========================================
// AUTHENTICATION SESSION
// ==========================================

export const isAuthenticated = () => {
  return Boolean(localStorage.getItem("adminToken"));
};

// Get logged-in admin details
export const getAdminUser = () => {
  try {
    return JSON.parse(localStorage.getItem("adminUser") || "{}");
  } catch {
    return {};
  }
};

// Save admin session after successful login
export const saveAdminSession = (data) => {
  const token =
    data?.accessToken ||
    data?.access_token ||
    data?.token;

  if (!token) {
    throw new Error("Login response did not contain an access token");
  }

  localStorage.setItem("adminToken", token);

  const user = data?.admin || data?.user || {};

  localStorage.setItem("adminUser", JSON.stringify(user));
};

// Logout admin
export const logoutAdmin = () => {
  localStorage.removeItem("adminToken");
  localStorage.removeItem("adminUser");

  window.location.href = "/login";
};