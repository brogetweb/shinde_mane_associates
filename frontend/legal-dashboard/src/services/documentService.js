import API from "./api";

const documentService = {
  getAll: async (params = {}) => {
    const response = await API.get("/documents", { params });
    return response.data;
  },

  upload: async (file, metadata = {}) => {
    const formData = new FormData();

    formData.append("file", file);

    Object.entries(metadata).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        formData.append(key, value);
      }
    });

    const response = await API.post("/documents/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    });

    return response.data;
  },

  download: async (id, fileName = "document") => {
    const response = await API.get(`/documents/${id}/download`, {
      responseType: "blob"
    });

    const url = window.URL.createObjectURL(response.data);
    const link = document.createElement("a");

    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.URL.revokeObjectURL(url);
  },

  remove: async (id) => {
    const response = await API.delete(`/documents/${id}`);
    return response.data;
  }
};

export default documentService;