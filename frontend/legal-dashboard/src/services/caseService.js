import API from "./api";

const caseService = {
  getAll: async (params = {}) => {
    const response = await API.get("/cases", { params });
    return response.data;
  },

  getStatistics: async () => {
    const response = await API.get("/cases/statistics");
    return response.data;
  },

  getById: async (id) => {
    const response = await API.get(`/cases/${id}`);
    return response.data;
  },

  create: async (data) => {
    const response = await API.post("/cases", data);
    return response.data;
  },

  update: async (id, data) => {
    const response = await API.patch(`/cases/${id}`, data);
    return response.data;
  },

  remove: async (id) => {
    const response = await API.delete(`/cases/${id}`);
    return response.data;
  },

  addHearing: async (id, data) => {
    const response = await API.post(`/cases/${id}/hearings`, data);
    return response.data;
  },

  addPayment: async (id, data) => {
    const response = await API.post(`/cases/${id}/payments`, data);
    return response.data;
  }
};

export default caseService;