import API from "./api";

const authService = {
  login: async (credentials) => {
    const response = await API.post("/auth/login", credentials);

    const token =
      response.data.accessToken ||
      response.data.access_token ||
      response.data.token;

    if (!token) {
      throw new Error("Login response did not contain an access token.");
    }

    localStorage.setItem("adminToken", token);

    if (response.data.admin) {
      localStorage.setItem(
        "adminUser",
        JSON.stringify(response.data.admin)
      );
    }

    return response.data;
  },

  logout: () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("adminUser");
  },

  getUser: () => {
    try {
      return JSON.parse(localStorage.getItem("adminUser") || "null");
    } catch {
      return null;
    }
  },

  isAuthenticated: () => Boolean(localStorage.getItem("adminToken"))
};

export default authService;